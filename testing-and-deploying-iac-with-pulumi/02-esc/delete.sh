#!/usr/bin/env bash
# Removes what create.sh made: the ESC environment, the role and its policy.
# It leaves the OIDC provider alone because other environments in the account may use it;
# delete it by hand with `aws iam delete-open-id-connect-provider` if the workshop created it.
# Usage: ./delete.sh <pulumi-org>
set -euo pipefail
org="${1:?usage: ./delete.sh <pulumi-org>}"
role="pulumi-workshop-esc"

pulumi env rm --yes "${org}/workshop/aws-oidc"
aws iam delete-role-policy --role-name "$role" --policy-name workshop
aws iam delete-role --role-name "$role"
