#!/usr/bin/env bash
# Shared settings for the step 8 and 9 scripts. Source it; do not run it.
#   REPO_DIR   local clone of your workshop repository (the one new-repo.sh created)
#   REPO       <github-owner>/<repo>
#   PULUMI_ORG your Pulumi organization
: "${REPO_DIR:?set REPO_DIR to your local clone}"
: "${REPO:?set REPO to <github-owner>/<repo>}"
: "${PULUMI_ORG:?set PULUMI_ORG to your Pulumi organization}"
BRANCH="${BRANCH:-change-response}"
APP_DIR="$REPO_DIR/app"

# The names of review stacks are not documented, so find them: any stack of the app project
# that is not one of the stacks the workshop creates itself.
review_stacks() {
  (cd "$APP_DIR" && pulumi stack ls --json) |
    jq -r '.[].name | select(. != "dev" and . != "production" and . != "pr" and (startswith("it-") | not))'
}

stack_url() { # stack_url <stack name>
  (cd "$APP_DIR" && pulumi stack output url --stack "$1")
}
