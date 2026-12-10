#!/usr/bin/env bash
set -euo pipefail

scratch_files=$(git ls-files -- .scratch)
if [[ -n "$scratch_files" ]]; then
  printf 'Use GitHub Issues to track work. Remove these tracked .scratch paths:\n%s\n' "$scratch_files" >&2
  exit 1
fi

module=$(go list -m)
lab_package="$module/internal/evaluationlab"
dependencies=$(go list -deps ./netlify/functions/...)
while IFS= read -r dependency; do
  if [[ "$dependency" == "$lab_package" || "$dependency" == "$lab_package"/* ]]; then
    printf 'Deployed Go functions depend on the Evaluation Lab package %s\n' "$dependency" >&2
    exit 1
  fi
done <<< "$dependencies"
