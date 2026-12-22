#!/usr/bin/env bash
# Workshop step 9, second half: merge a second pull request and watch production update by push-to-deploy.
# Usage: ./merge-next.sh <pull-request-number>
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$here/lib.sh"
pr="${1:?usage: ./merge-next.sh <pull-request-number>}"

gh pr merge "$pr" --repo "$REPO" --squash --delete-branch
echo "Merged. Pulumi Deployments is updating production. Then: curl \"\$(cd $APP_DIR && pulumi stack output url --stack production)\""
