#!/bin/sh
set -eu

: "${SOURCE_DIR:?SOURCE_DIR is required}"
: "${GITHUB_WORKSPACE:?GITHUB_WORKSPACE is required}"
ROOT_DIR="$(CDPATH= cd -- "$SOURCE_DIR" && pwd)"
VMODULES="$(CDPATH= cd -- "$GITHUB_WORKSPACE" && pwd)"
. "$ROOT_DIR/desktop/scripts/locked-v-sources.sh"
stage_locked_v_sources

# These directories are also consumed by the platform-specific packagers.
for name in vjsx vmarkdown vduckdb vclickhouse mongo; do
  test -f "$VMODULES/$name/v.mod"
done
