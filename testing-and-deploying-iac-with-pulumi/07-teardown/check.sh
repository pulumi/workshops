#!/usr/bin/env bash
# Lists what could still be left behind. Every section should print nothing.
# Usage: ./check.sh <pulumi-org> <repo-dir>
set -uo pipefail
org="${1:?usage: ./check.sh <pulumi-org> <repo-dir>}"
repo_dir="${2:?usage: ./check.sh <pulumi-org> <repo-dir>}"

echo "== Pulumi stacks of status-app and status-platform"
(cd "$repo_dir/app" && pulumi stack ls --json | jq -r '.[].name')
(cd "$repo_dir/platform" && pulumi stack ls --json | jq -r '.[].name')
echo "== Lambda functions named status-*"
aws lambda list-functions --region us-east-1 --query "Functions[?starts_with(FunctionName, 'status-')].FunctionName" --output text
echo "== Log groups under /aws/lambda/status-"
aws logs describe-log-groups --region us-east-1 --log-group-name-prefix /aws/lambda/status- --query 'logGroups[].logGroupName' --output text
echo "== IAM roles named status-*"
aws iam list-roles --query "Roles[?starts_with(RoleName, 'status-')].RoleName" --output text
echo "== The ESC role"
aws iam get-role --role-name pulumi-workshop-esc --query 'Role.RoleName' --output text 2>/dev/null
echo "== ESC environments in project workshop"
pulumi env ls --organization "$org" 2>/dev/null | grep '^workshop/'
echo "== Done. Also archive the GitHub repository, and delete the IAM OIDC provider if you created it for this workshop."
