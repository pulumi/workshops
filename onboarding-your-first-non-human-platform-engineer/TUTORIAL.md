# Tutorial: build it, rehearse it, run it

For the presenter. Engin runs every demo. Lizzie introduces Entire and goes deeper into it, on four slides. [README.md](README.md) explains how the parts fit together.

- [Set up from zero](#set-up-from-zero): once
- [The day before](#the-day-before)
- [One hour before](#one-hour-before)
- [On stage](#on-stage)
- [Reset after a rehearsal](#reset-after-a-rehearsal)
- [Teardown](#teardown)

## Set up from zero

About two hours. Skip this if the demo already runs.

You need admin rights in a Pulumi Cloud organization with custom roles, an AWS role that trusts Pulumi Cloud through [OIDC](https://www.pulumi.com/docs/esc/integrations/dynamic-login-credentials/aws-login/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops), a Linear workspace, an Entire account, Node.js, Docker with buildx, and the Pulumi and [Entire](https://docs.entire.com/quickstart) CLIs.

```bash
export PULUMI_ORG=XXXX        # your Pulumi organization
export ENTIRE_PROJECT=XXXX    # 3 to 32 lowercase letters, numbers and hyphens
export WORKSHOP=$PWD          # this folder
export DEMO=~/demo/acme-commerce-infra
pulumi org set-default $PULUMI_ORG
entire login
```

### 1. The shop

Put the ARN of your AWS role into a copy of `esc/deploy.yaml`. Then create the environment and deploy. `Pulumi.dev.yaml` is read-only, so a human deploys the first time with the other config file:

```bash
pulumi env init $PULUMI_ORG/acme-commerce/deploy --file <your copy>
npm ci
pulumi stack init $PULUMI_ORG/dev
pulumi up --stack dev --config-file Pulumi.dev.deploy.yaml
curl "$(pulumi stack output url --stack dev)/products"
```

### 2. The demo repository

```bash
entire project create $ENTIRE_PROJECT --owner <your Entire organization>
entire repo create acme-commerce-infra --project $ENTIRE_PROJECT
entire repo view /et/$ENTIRE_PROJECT/acme-commerce-infra --json   # the repo ID and the region
entire repo clone /et/$ENTIRE_PROJECT/acme-commerce-infra $DEMO
```

Three values are fixed in the code. Replace them in this folder before you copy it:

- The repo ID and the API URL in `agent/entire/entire.sh` and `delivery/remember.sh`
- The organization `ediri` in `agent/entire/entire.sh`
- The repository `pulumi-ws/acme-commerce-infra` in `delivery/index.ts` and `agent/Pulumi.dev.yaml`

Then fill the repository. Leave out this folder's `README.md`, `TUTORIAL.md` and `.gitignore`: they give the demo away, and the last one would drop the lessons.

```bash
mkdir -p $DEMO/tools $DEMO/delivery $DEMO/.entire
cp index.ts package.json package-lock.json tsconfig.json Pulumi.yaml Pulumi.dev.yaml Pulumi.dev.deploy.yaml $DEMO/
cp agent/entire/* $DEMO/tools/
cp delivery/{Pulumi.yaml,index.ts,package.json,package-lock.json,tsconfig.json,remember.sh} $DEMO/delivery/
sed '/^## Only in the workshop folder/,$d' AGENTS.md > $DEMO/AGENTS.md
printf 'node_modules/\nbin/\n*.log\n' > $DEMO/.gitignore
echo '{"enabled": true, "checkpoints": {"primary": {"type": "git-refs"}}}' > $DEMO/.entire/settings.json
chmod 755 $DEMO/tools/* $DEMO/delivery/remember.sh
cd $DEMO && git add -A && git commit -m "acme-commerce-infra" && git push -u origin HEAD:main
```

### 3. Connect Pulumi and Entire

1. In Pulumi Cloud, open **Settings > Version control**, select **Add account > Entire**, and install the plugin on your project ([docs](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops)).
2. Create the service principal `acme-commerce-deployer`, with write access to `acme-commerce-infra/dev` and open access to `acme-commerce/deploy`.
3. Open the stack `dev`, then **Settings > Deploy**:

| Setting | Value |
| --- | --- |
| Repository, branch | `<project>/acme-commerce-infra`, `main` |
| Run as | `acme-commerce-deployer` |
| Run previews for trails | On |
| Use this stack as a template for trail stacks | On |
| Run updates for pushed commits | On |
| Path filter | `index.ts`, `Pulumi*.yaml`, `package*.json`, `tsconfig.json` |
| Pre-run command | See below |

```bash
for f in Pulumi.dev.yaml Pulumi.pr-*.yaml; do if [ -f "$f" ]; then cp Pulumi.dev.deploy.yaml "$f"; fi; done
```

The pre-run command gives the deploy credentials to Pulumi Deployments only. If the page has no field for the path filter, set `vcs.paths` through the API. Without the filter, every lesson starts a deployment and a review stack.

### 4. The memory logins

Two service accounts: the agent reads, the pipeline writes. The secrets go straight into Pulumi ESC. They expire after the number of days you set, so pick a date after the workshop.

```bash
add_login() {   # <service account> <role> <ESC environment>
  entire service-account create $ENTIRE_PROJECT $1
  entire service-account grant $ENTIRE_PROJECT/$1 --repo acme-commerce-infra --role $2
  pulumi env init $PULUMI_ORG/$3
  entire service-account secret create $ENTIRE_PROJECT/$1 --expires-in-days 14 | tr -d '\n' |
    pulumi env set $PULUMI_ORG/$3 environmentVariables.ENTIRE_TOKEN --secret --string --file -
}
add_login acme-platform-engineer reader onboarding-agent/entire
add_login memory-writer writer acme-commerce/memory-writer
```

### 5. The remember pipeline

Register it from the demo repository, then commit the `Pulumi.main.yaml` it writes:

```bash
cd $DEMO/delivery && npm ci
pulumi stack init $PULUMI_ORG/main
pulumi delivery register --yes
git add Pulumi.main.yaml && git commit -m "Register the remember pipeline" && git push
```

Pulumi Cloud creates the service principal "Delivery acme-remember main". Give it the writer's login:

```bash
cd $WORKSHOP/delivery/access
pulumi stack init $PULUMI_ORG/dev
pulumi config set pipelineLogin service-principal:<its ID>
pulumi up
```

### 6. Linear

1. Create a team only for the demo, with the key ACME.
2. Create ACME-1, "Alert us when the shop returns 5xx errors". The text is on slide 20.
3. Create ACME-2, "Rename the ledger key to id. Should be a quick tidy-up."
4. In Pulumi Cloud, add the [Linear integration](https://www.pulumi.com/docs/ai/agents/integrations/linear/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) with a personal API key that can only see this team. The agent's comments appear under the name of the key's owner.

### 7. The agent

```bash
cd $WORKSHOP/agent && npm ci
pulumi stack init $PULUMI_ORG/dev
pulumi up
```

It creates 8 resources. Open **Agents** in Pulumi Cloud: "Acme Platform Engineer" is there.

### 8. Review agents and branch protection

1. In the Entire project, open **Agents > Manage Agents** and turn on **Code review**.
2. From now on, `main` changes only through trails:

```bash
entire repo protection add /et/$ENTIRE_PROJECT/acme-commerce-infra main --server-side-merge-only
```

## The day before

1. **Turn on the gates.** In Entire, open the repository, then **Settings > Gates**:
   - **Approvals** (the Entire docs call it Human Review): **Enabled** on, **Minimum approvals** 1, **Count author approvals** off, **Reset approvals on push** on.
   - **Pulumi**: on, with no required checks listed.
   - **Findings**: off.
   - Limit who may bypass a gate to yourself. You can't approve a trail you opened yourself, so for resets you merge with `entire trail merge <number> --force`.
2. **Check the dates.** `entire service-account secret list $ENTIRE_PROJECT/memory-writer` shows when the secret expires. Do the same for `acme-platform-engineer`.
3. **Rehearse once from start to end**, as in [On stage](#on-stage). Time the `pulumi up` that hires the agent: it has not been timed from zero.
4. **Keep the task that recalls the lesson.** After the pipeline has saved the lesson, type "Take ACME-2." once more. The agent finds the lesson and stops. Bookmark this task for slide 37.
5. **[Reset](#reset-after-a-rehearsal).**
6. **Prepare the finished trail for ACME-1.** Type "Take ACME-1." and wait until all three Pulumi checks are green, about eight minutes. Delete the agent's comment on ACME-1, or the live run may decide that the work is done.
7. **Prepare the red trail.** A human pushes the rename:

   ```bash
   cd $DEMO && git checkout main && git pull
   entire trail create --title "Tidy up: rename the ledger key" --checkout &&
   perl -pi -e 's/hashKey: "orderId"/hashKey: "id"/; s/name: "orderId"/name: "id"/' index.ts &&
   git commit -am "Rename the ledger key to id" && git push origin HEAD
   git checkout main
   ```

   The `dev` preview check fails after two to three minutes, and the gate blocks the merge. **Never merge this trail.**

Each open trail with a code change keeps a copy of the shop running in AWS. That costs money until you close it.

## One hour before

1. Check that the finished trail is green and the red trail is blocked.
2. Check that ACME-1 and ACME-2 have no comments and are in **Todo**.
3. Remove the agent, so you can hire it live. Skip this if the rehearsal was too slow, and show the existing agent instead:

   ```bash
   cd $WORKSHOP/agent && pulumi destroy
   ```

   Until you hire it again, `pulumi preview` with `Pulumi.dev.yaml` fails, because its read-only environment is gone.
4. Start the slides: `cd $WORKSHOP/slides && npm ci && npm run dev`. The presenter view is at `/presenter`.
5. Open these tabs, in this order:
   1. A terminal in `agent/`
   2. Pulumi Cloud, **Agents**
   3. Linear, ACME-1 and ACME-2
   4. The finished trail for ACME-1
   5. The stack `acme-commerce-infra/dev`
   6. The red trail
   7. The pipeline `acme-remember`
   8. The task that recalled the lesson

## On stage

| Slide | Do | Expect | If it fails |
| --- | --- | --- | --- |
| 15, hire the agent | `pulumi up` in `agent/`. Open the agent and its role | 8 created | Show `pulumi preview` and the code |
| 20, "Take ACME-1." | Open the agent, type "Take ACME-1.", go to the next slide | It starts within a minute | Use the finished trail |
| 21, the agent takes the ticket | Follow the task, then open the new trail and the ticket | Done after three to four minutes. Preview: 1 create | Use the finished trail |
| 23, review the trail | The **finished** trail: session, findings, checks, review stack | Three green checks | Open the deployment in Pulumi Cloud |
| 28, ship it | **Approve**, then **Merge** the finished trail. Then type "Take ACME-2." | An update of `dev` starts | Show an earlier update |
| 31, "Take ACME-2." | The agent's answer, then the red trail | The agent pushed no code change. The red trail can't be merged | The red trail is enough |
| 32, the agent remembers | Read the agent's lesson trail aloud. **Approve**, then **Merge** | The pipeline takes about two minutes | Show an earlier run |
| 32, last step | The task from the day before | The agent recalled the lesson | Say it |

The agent words things differently every time. If a task asks for an approval, use its button. Do not type a new message: that blocks the task.

After the session, close the live ACME-1 trail and the red trail.

### If someone asks

- **Does Linear start the agent?** No. A person gives it the ticket in Pulumi Cloud.
- **Can the agent reach the deploy credentials?** Not directly: its role can't open them. But trail previews run the code on a branch with those credentials, and the agent can push a branch. For real production, give trail previews read-only credentials and run review stacks in a separate AWS account.
- **Can it merge its own trail?** Its access to the repository would allow it. The Approvals gate stops it.
- **Why doesn't it write memories itself?** One wrong lesson would steer every later task. So a lesson gets the same review as code.
- **Does it work with GitHub?** Entire can [mirror a GitHub repository](https://docs.entire.com/guides/repositories/github-app-access). We did not test this setup with one.
- **Which other ways to deploy are there?** Tag deploys and Pulumi Delivery, see the [integration docs](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops).

## Reset after a rehearsal

What earlier runs leave behind changes what the agent does: it reads old comments, lessons and branches.

1. **Linear:** delete the agent's comments on ACME-1 and ACME-2, and set both to **Todo**.
2. **The lesson file:** remove it through a trail. With the Approvals gate on, merge your own trail with `--force`.

   ```bash
   cd $DEMO && git checkout main && git pull
   entire trail create --title "Reset the demo" --checkout &&
   git rm lessons/*.md && git commit -m "Reset the demo" && git push origin HEAD
   entire trail merge --force --delete-branch
   git checkout main && git pull
   ```

3. **The memory:** find the lesson, retract it, and check that it is gone.

   ```bash
   entire brain memories sync
   entire brain recall "ledger hash key"          # shows fact:<id>
   entire brain memories retract fact:<id>
   entire brain memories sync
   entire brain recall "ledger hash key"          # no memories
   ```

4. **The alarm:** if you merged an ACME-1 trail, remove the alarm from `index.ts` through a trail. Otherwise the agent finds it already done.
5. **Trails and branches:** close the old trails and delete their branches with `git push origin --delete <branch>`. Keep the finished trail and the red one.

Entire can't delete single trails. For a list that starts at trail 1, set up a new Entire project (steps 2 to 5 and 7 to 8).

## Teardown

Close all trails first, and wait until their review stacks are gone. Then remove the rest. The ledger is protected, so unprotect it before the destroy:

```bash
cd $WORKSHOP/agent && pulumi destroy
cd $WORKSHOP/delivery/access && pulumi destroy
cd $WORKSHOP
pulumi state unprotect --stack dev 'urn:pulumi:dev::acme-commerce-infra::aws:dynamodb/table:Table::ledger'
pulumi destroy --stack dev --config-file Pulumi.dev.deploy.yaml
```

Delete the pipeline stack `acme-remember/main`, the ESC environments `onboarding-agent/entire`, `acme-commerce/memory-writer` and `acme-commerce/deploy`, and the two Entire service accounts. Then remove the Entire integration in Pulumi Cloud.
