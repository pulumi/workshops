#!/usr/bin/env bash
# Workshop step 9: prove the review stack and its function are gone.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$here/lib.sh"

left="$(review_stacks)"
if [ -n "$left" ]; then
  echo "Review stack still listed: $left" >&2
  exit 1
fi
echo "No review stack is listed."
aws lambda list-functions --region us-east-1 --query "Functions[?starts_with(FunctionName, 'status-')].FunctionName" --output text
echo "Only the production function (status-production) should appear above."
