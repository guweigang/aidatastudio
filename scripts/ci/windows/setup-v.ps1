$ErrorActionPreference = "Stop"

$toolchainPath = Join-Path $env:GITHUB_WORKSPACE "scripts\ci\v-toolchain.env"
if (!(Test-Path $toolchainPath -PathType Leaf)) {
  throw "V toolchain config not found at $toolchainPath"
}
$toolchain = @{}
foreach ($line in Get-Content $toolchainPath) {
  $trimmed = $line.Trim()
  if (!$trimmed -or $trimmed.StartsWith("#")) { continue }
  $separatorIndex = $trimmed.IndexOf("=")
  if ($separatorIndex -le 0) {
    throw "invalid V toolchain config line: $line"
  }
  $key = $trimmed.Substring(0, $separatorIndex).Trim()
  $value = $trimmed.Substring($separatorIndex + 1).Trim().Trim('"')
  if (!$key -or !$value) {
    throw "invalid V toolchain config line: $line"
  }
  $toolchain[$key] = $value
}
foreach ($required in @("V_REPO", "V_COMMIT", "V_BOOTSTRAP_FLAGS", "VC_REPO", "VC_COMMIT")) {
  if (!$toolchain[$required]) {
    throw "missing $required in $toolchainPath"
  }
}
$vRepo = $toolchain["V_REPO"]
$vCommit = $toolchain["V_COMMIT"]

$installRoot = Join-Path $env:RUNNER_TEMP "vlang"
if (Test-Path $installRoot) {
  Remove-Item -Recurse -Force $installRoot
}
git init $installRoot
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git -C $installRoot remote add origin $vRepo
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git -C $installRoot fetch --depth 1 origin $vCommit
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git -C $installRoot checkout --detach FETCH_HEAD
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
$actualCommit = (git -C $installRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if ($actualCommit -ne $vCommit) {
  throw "unexpected V commit: $actualCommit; expected $vCommit"
}
$vcCommit = $toolchain["VC_COMMIT"]
$bootstrapRoot = Join-Path $installRoot "vc"
git init $bootstrapRoot
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git -C $bootstrapRoot fetch --depth 1 $toolchain["VC_REPO"] $vcCommit
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git -C $bootstrapRoot checkout --detach FETCH_HEAD
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
$actualVcCommit = (git -C $bootstrapRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if ($actualVcCommit -ne $vcCommit) {
  throw "unexpected vc commit: $actualVcCommit; expected $vcCommit"
}
Write-Host "V bootstrap vc commit: $actualVcCommit"
$makev = Join-Path $installRoot "makev.bat"
$makevContent = Get-Content -Raw $makev
if ($makevContent -notmatch "-lbcrypt") {
  $makevContent = $makevContent -replace "-ladvapi32 -lws2_32", "-ladvapi32 -lbcrypt -lws2_32"
  Set-Content -NoNewline -Path $makev -Value $makevContent
}
Push-Location $installRoot
try {
  # Fetch TCC separately so the bootstrap can use vc in local mode.
  cmd /c makev.bat latest_tcc
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  cmd /c makev.bat -msvc --local
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  # makev.bat does not accept compiler flags for its bootstrap stages.
  $bootstrapFlags = $toolchain["V_BOOTSTRAP_FLAGS"] -split "\s+"
  & (Join-Path $installRoot "v.exe") -cc msvc -nocache @bootstrapFlags -o v-ci.exe cmd/v
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  Move-Item -Force "v-ci.exe" "v.exe"
} finally {
  Pop-Location
}
$sqliteSource = Join-Path $installRoot "thirdparty\sqlite\sqlite3.cpp"
if (!(Test-Path $sqliteSource)) {
  Push-Location $installRoot
  & (Join-Path $installRoot "v.exe") run "vlib\db\sqlite\install_thirdparty_sqlite.vsh"
  $sqliteInstallExitCode = $LASTEXITCODE
  Pop-Location
  if ($sqliteInstallExitCode -ne 0) { exit $sqliteInstallExitCode }
  $sqliteCSource = Join-Path $installRoot "thirdparty\sqlite\sqlite3.c"
  if (Test-Path $sqliteCSource) {
    Copy-Item -Force $sqliteCSource $sqliteSource
  } elseif (!(Test-Path $sqliteSource)) {
    throw "V thirdparty sqlite source not found at $sqliteSource"
  }
}
Add-Content -Path $env:GITHUB_PATH -Value $installRoot
& (Join-Path $installRoot "v.exe") version
$verifiedCommit = (git -C $installRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if ($verifiedCommit -ne $vCommit) {
  throw "V checkout changed during build: $verifiedCommit; expected $vCommit"
}
$verifiedVcCommit = (git -C $bootstrapRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if ($verifiedVcCommit -ne $vcCommit) {
  throw "vc checkout changed during build: $verifiedVcCommit; expected $vcCommit"
}
Write-Host "V commit: $verifiedCommit"
git -C $installRoot log -1 --oneline
