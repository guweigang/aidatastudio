#!/bin/sh
set -eu
if [ "${CANDIDATE_ONLY:-false}" = true ]; then
  unset VTABLE_RELEASE_EVAL_PROVIDER_API_KEY VTABLE_TEST_MYSQL_PASSWORD VTABLE_TEST_POSTGRES_PASSWORD
  unset TAURI_SIGNING_PRIVATE_KEY TAURI_SIGNING_PRIVATE_KEY_PASSWORD
  set -- candidate
elif [ "${MANUAL_VALIDATION_092:-false}" = true ]; then
  unset VTABLE_RELEASE_EVAL_PROVIDER_API_KEY VTABLE_TEST_MYSQL_PASSWORD VTABLE_TEST_POSTGRES_PASSWORD
  printf '%s\n' 'Using operator-provided manual validation for 0.9.2.'
  set -- candidate
else
  set -- release
fi
case "${RELEASE_MODE:-unsigned}" in
  unsigned) set -- "$@" --sign adhoc ;;
  signed) set -- "$@" --sign distribution ;;
  signed-skip-stapling) set -- "$@" --sign distribution --skip-stapling ;;
  *) echo "unsupported release mode: $RELEASE_MODE" >&2; exit 1 ;;
esac
case "${TARGET_MODE:-host}" in
  host|apple-silicon|intel) ;;
  universal) set -- "$@" --target universal ;;
  *) echo "unsupported target mode: $TARGET_MODE" >&2; exit 1 ;;
esac
exec sh "$(dirname -- "$0")/run-source-workflow.sh" "$@"
