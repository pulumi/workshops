#!/usr/bin/env bash
# Workshop step 8: change what the function returns and open a pull request.
# Pulumi Deployments then creates a review stack for it. (Presenters can prepare this branch ahead of time.)
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$here/lib.sh"

cd "$REPO_DIR"
git switch -c "$BRANCH"
sed -i.bak 's/status: "ok"/status: "ok", change: "from-the-pull-request"/' app/handler/index.mjs
rm -f app/handler/index.mjs.bak
git add app/handler/index.mjs
git commit -m "Change the function response"
git push -u origin "$BRANCH"
gh pr create --repo "$REPO" --base main --head "$BRANCH" \
  --title "Change the function response" --body "Workshop step 8: this pull request gets a review stack."
