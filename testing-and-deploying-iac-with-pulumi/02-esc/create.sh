#!/usr/bin/env bash
# Workshop step 2: let Pulumi ESC mint short-lived AWS credentials through OIDC. No access keys are created.
# Usage: ./create.sh <pulumi-org>
# Needs: aws CLI signed in to the workshop account (IAM rights), pulumi CLI logged in to Pulumi Cloud.
set -euo pipefail
org="${1:?usage: ./create.sh <pulumi-org>}"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
role="pulumi-workshop-esc"

account="$(aws sts get-caller-identity --query Account --output text)"
provider="arn:aws:iam::${account}:oidc-provider/api.pulumi.com/oidc"

if aws iam get-open-id-connect-provider --open-id-connect-provider-arn "$provider" >/dev/null 2>&1; then
  # An account has one provider per URL. Add this org as another allowed audience.
  aws iam add-client-id-to-open-id-connect-provider --open-id-connect-provider-arn "$provider" --client-id "aws:${org}"
else
  aws iam create-open-id-connect-provider --url https://api.pulumi.com/oidc --client-id-list "aws:${org}"
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
sed -e "s/ACCOUNT_ID/${account}/g" -e "s/PULUMI_ORG/${org}/g" "$here/trust-policy.json" >"$tmp/trust.json"
sed -e "s/ACCOUNT_ID/${account}/g" "$here/aws-oidc.yaml" >"$tmp/aws-oidc.yaml"

aws iam create-role --role-name "$role" --assume-role-policy-document "file://$tmp/trust.json" >/dev/null
aws iam put-role-policy --role-name "$role" --policy-name workshop --policy-document "file://$here/permissions-policy.json"

pulumi env init "${org}/workshop/aws-oidc"
pulumi env edit --file "$tmp/aws-oidc.yaml" "${org}/workshop/aws-oidc"

echo "Done. Check: pulumi env run ${org}/workshop/aws-oidc -- aws sts get-caller-identity"
