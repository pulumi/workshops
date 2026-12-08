#!/usr/bin/env bash
# Connects a Pulumi Agent's sandbox to Entire. Run it from the repository root.
#   tools/entire.sh start          install the Entire CLI and load the shared memory
#   tools/entire.sh recall "..."   look up past decisions
#   tools/entire.sh attach         add this task's session to the last, unpushed commit
set -euo pipefail
export PATH="$HOME/.local/bin:$PWD/tools:$PATH"

case "${1:-}" in
start)
    [ "$(git rev-parse --is-shallow-repository)" = false ] || git fetch -q --unshallow
    command -v entire >/dev/null || curl -fsSL https://entire.com/install.sh | bash >/dev/null
    entire enable --agent pulumi --local --absolute-git-hook-path --telemetry=false >/dev/null
    entire brain version >/dev/null 2>&1 || entire plugin install brain --no-deps --yes >/dev/null
    # Memory needs its own Entire account. This one can read memories, not write them or push code.
    pulumi env run "${NEO_WORKER_ORG:-ediri}/onboarding-agent/entire" -- \
        entire brain connect --repo-id 01M96AF16C75AZPW03DCHMFST8 --api-url https://aws-eu-central-1.api.entire.io
    ;;
recall) entire brain recall "$2" ;;
attach) entire session attach "$NEO_WORKER_TASK_ID" --agent pulumi --force ;;
*) sed -n '2,5p' "$0"; exit 1 ;;
esac
