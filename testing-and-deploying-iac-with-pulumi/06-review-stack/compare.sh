#!/usr/bin/env bash
# Workshop step 8: call the review stack and production, and show that only the review stack has the change.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$here/lib.sh"

review="$(review_stacks | head -n 1)"
if [ -z "$review" ]; then
  echo "No review stack yet. Wait for the Pulumi Deployments update on the pull request to finish." >&2
  exit 1
fi
echo "Review stack: $review"
echo "review:     $(curl -fsS "$(stack_url "$review")")"
echo "production: $(curl -fsS "$(stack_url production)")"
