#!/usr/bin/env bash
# Removes everything the workshop created, in the order that works.
# Usage: ./teardown.sh <pulumi-org> <repo-dir>
# <repo-dir> is your local clone of the workshop repository. The ESC environment and the cloud
# credentials are needed until the stacks are gone, so they go last.
set -euo pipefail
org="${1:?usage: ./teardown.sh <pulumi-org> <repo-dir>}"
repo_dir="${2:?usage: ./teardown.sh <pulumi-org> <repo-dir>}"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
esc_env="${org}/workshop/aws-oidc"

cd "$repo_dir/app"
# Any it-* or review stack that is still around (a failed run can leave them).
for stack in $(pulumi stack ls --json | jq -r '.[].name'); do
  case "$stack" in
    pr) pulumi stack rm --yes --force "$stack" ;;
    *) pulumi env run "$esc_env" -- pulumi destroy --yes --stack "$stack"; pulumi stack rm --yes "$stack" ;;
  esac
done

cd "$repo_dir/platform"
pulumi destroy --yes --stack platform
pulumi stack rm --yes platform

"$here/../02-esc/delete.sh" "$org"
echo "Done. Run ./check.sh to confirm nothing is left."
