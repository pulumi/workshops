#!/usr/bin/env bash
# Saves every lesson in lessons/ to Entire's shared memory. Run by the "remember" pipeline.
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"
curl -fsSL https://entire.com/install.sh | bash >/dev/null
entire plugin install brain --no-deps --yes >/dev/null
target=(--repo-id 01M96AF16C75AZPW03DCHMFST8 --api-url https://aws-eu-central-1.api.entire.io)
entire brain connect "${target[@]}"
# The commit shows when a lesson was approved. It also makes the text unique: Entire
# never shows a retracted memory again, even if the same text is saved later.
commit="commit $(git rev-parse --short=10 HEAD)"
for file in lessons/*.md; do
    [ -f "$file" ] || continue
    lesson="$(cat "$file")"
    if entire brain recall "$lesson" | grep -F "$lesson (commit " >/dev/null; then continue; fi
    entire brain remember "$lesson ($commit)" --path project.lessons.infrastructure
    entire brain memories sync
    entire brain recall "$lesson" | grep -F "$commit" || { echo "not recalled: $file" >&2; exit 1; }
done
