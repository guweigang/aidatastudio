#!/bin/sh

set -eu

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname "$0")" && pwd)"
# shellcheck disable=SC1091
. "$SCRIPT_DIR/v-toolchain.env"

: "${RUNNER_TEMP:?RUNNER_TEMP is required}"
: "${GITHUB_PATH:?GITHUB_PATH is required}"
: "${V_REPO:?V_REPO is required}"
: "${V_COMMIT:?V_COMMIT is required}"
: "${V_BOOTSTRAP_FLAGS:?V_BOOTSTRAP_FLAGS is required}"
: "${VC_REPO:?VC_REPO is required}"
: "${VC_COMMIT:?VC_COMMIT is required}"

install_root="${RUNNER_TEMP}/v"

git init "$install_root"
git -C "$install_root" remote add origin "$V_REPO"
git -C "$install_root" fetch --depth 1 origin "$V_COMMIT"
git -C "$install_root" checkout --detach FETCH_HEAD
actual_commit="$(git -C "$install_root" rev-parse HEAD)"
if [ "$actual_commit" != "$V_COMMIT" ]; then
  echo "unexpected V commit: $actual_commit; expected $V_COMMIT" >&2
  exit 1
fi

bootstrap_root="$install_root/vc"
git init "$bootstrap_root"
git -C "$bootstrap_root" fetch --depth 1 "$VC_REPO" "$VC_COMMIT"
git -C "$bootstrap_root" checkout --detach FETCH_HEAD
actual_vc_commit="$(git -C "$bootstrap_root" rev-parse HEAD)"
if [ "$actual_vc_commit" != "$VC_COMMIT" ]; then
  echo "unexpected vc commit: $actual_vc_commit; expected $VC_COMMIT" >&2
  exit 1
fi
printf 'V bootstrap vc commit: %s\n' "$actual_vc_commit"

case "$(uname -s)" in
  Linux) set -- CC=cc ;;
  Darwin) set -- ;;
  *)
    echo "unsupported platform for install-v.sh: $(uname -s)" >&2
    exit 1
    ;;
esac

# Intel's FastC requires libtcc for bootstrap. Fetch the native bundle directly
# because V's branch discovery falls back to an empty bundle on network errors.
if [ "$(uname -s)" = Darwin ] && [ "$(uname -m)" = x86_64 ]; then
    tcc_root="$install_root/thirdparty/tcc"
    tcc_commit=566b6dfdb843763533e2134423f75139b4285a03
    git init "$tcc_root"
    git -C "$tcc_root" fetch --depth 1 https://github.com/vlang/tccbin "$tcc_commit"
    git -C "$tcc_root" checkout --detach FETCH_HEAD
    test "$(git -C "$tcc_root" rev-parse HEAD)" = "$tcc_commit"
    test -s "$tcc_root/include/libtcc.h"
    test -s "$tcc_root/lib/libtcc.a"
    "$tcc_root/tcc.exe" --version
    make -C "$install_root" "$@" latest_legacy
else
    make -C "$install_root" "$@" latest_tcc latest_legacy
fi
# Local mode prevents a vc or TinyCC pull.
make -C "$install_root" "$@" local=1

# Compile the shipped tool with the pinned V driver. The older vc bootstrap
# driver accepts these flags but does not emit the same allocator setup.
(
  cd "$install_root"
  # The shared config is a space-separated list of compiler flags.
  # shellcheck disable=SC2086
  ./v -cc clang -nocache $V_BOOTSTRAP_FLAGS -o v-ci cmd/v
  mv v-ci v
)

verified_commit="$(git -C "$install_root" rev-parse HEAD)"
if [ "$verified_commit" != "$V_COMMIT" ]; then
  echo "V checkout changed during build: $verified_commit; expected $V_COMMIT" >&2
  exit 1
fi

verified_vc_commit="$(git -C "$bootstrap_root" rev-parse HEAD)"
if [ "$verified_vc_commit" != "$VC_COMMIT" ]; then
  echo "vc checkout changed during build: $verified_vc_commit; expected $VC_COMMIT" >&2
  exit 1
fi
"$install_root/v" version
printf 'V commit: %s\n' "$verified_commit"
printf '%s\n' "$install_root" >> "$GITHUB_PATH"
