#!/usr/bin/env bash
# Workshop step 6 setup: build the participant's own repository from the numbered folders.
# Usage: ./new-repo.sh <github-owner>/<repo> <target-dir>
# The numbered workshop folders map to the paths the workflow and Deployments expect:
#   01-app -> app, 03-policy -> policy, 05-platform -> platform, 04-workflow/pr.yml -> .github/workflows/pr.yml
set -euo pipefail
repo="${1:?usage: ./new-repo.sh <github-owner>/<repo> <target-dir>}"
target="${2:?usage: ./new-repo.sh <github-owner>/<repo> <target-dir>}"
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

mkdir -p "$target/.github/workflows"
copy() { # copy <src> <dest>, without installed or built files
  mkdir -p "$2"
  (cd "$1" && tar cf - --exclude=node_modules --exclude=bin --exclude='Pulumi.it-*.yaml' .) | (cd "$2" && tar xf -)
}
copy "$root/01-app" "$target/app"
copy "$root/03-policy" "$target/policy"
copy "$root/05-platform" "$target/platform"
cp "$root/04-workflow/pr.yml" "$target/.github/workflows/pr.yml"
printf 'node_modules/\nbin/\n' >"$target/.gitignore"

cd "$target"
git init -q -b main
git add .
git commit -q -m "Initial commit: status app, policy pack, platform project, pull request workflow"
gh repo create "$repo" --private --source . --push
echo "Created $repo. Next: install the Pulumi GitHub App on it, then set the repository variable PULUMI_ORG."
