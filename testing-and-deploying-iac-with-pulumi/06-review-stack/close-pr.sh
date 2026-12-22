#!/usr/bin/env bash
# Workshop step 9: close the pull request without merging. Pulumi Deployments destroys the review stack.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$here/lib.sh"

gh pr close "$BRANCH" --repo "$REPO" --delete-branch
echo "Closed. Run ./check-gone.sh in a minute or two."
