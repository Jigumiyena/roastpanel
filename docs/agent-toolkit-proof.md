# AWS Agent Toolkit — `aws-amplify` skill install & deployment proof (RoastPanel)

Last updated: 2026-12-24 14:30 KST · Repository commit before this document: `df58246324ef829c084aa232f6258dfc198aab01`

> §6 was added on 2026-12-24 (real `aws amplifygen3` read-only run in AWS CloudShell). §2–§5 keep their 2026-12-23 wording as the record of that day; the live v0.3 + Bedrock state is in `README.md`.

The AWS **Amplify Your Ideas** Competition requires:

> "Agent Toolkit: Proof that the Amplify skill was installed in the AWS Agent Toolkit, and used to build your app." — Builder Center, Requirements 1
>
> "• Install the AWS Agent Toolkit with the AWS Amplify skill and use it to build the application;" — Terms and Conditions, Submission Requirements

This document records **only what was actually executed and observed**. It is written to be read together with
the honest-scope box in §3.

---

## 1. Installed skill (verified)

| Item | Value |
| --- | --- |
| AWS CLI | `aws-cli/2.44.6` Python/3.14.10 Linux/6.12.123-guest-1.2 exe/x86_64.debian.13 (`/workspace/work/tools/bin/aws`) |
| Install command | `aws agent-toolkit add-skill --skill-name aws-amplify` |
| Install date | 2026-12-22 14:23 KST |
| Install output | `Installed aws-amplify (v3) to Kiro — ~/.kiro/skills.` |
| Re-run output | `aws-amplify is already installed (v3) at /workspace/.kiro/skills/aws-amplify.` |
| Install path | `/workspace/.kiro/skills/aws-amplify/` (Kiro — `~/.kiro/skills`) |
| Version | **v3** (`.aws-skill-metadata` → `{"version": "v3"}`; `SKILL.md` front matter → `version: 3`) |
| Files | **100 files** — `SKILL.md` (11,652 B, 126 lines) + 98 `references/*.md` + `.aws-skill-metadata` |
| `SKILL.md` sha256 | `14ff3d0279a0b3cd783ef6f13881cd97fbfe05a9ff7fe2bf0679a6974cfff551` |

### 1.1 `aws agent-toolkit list-installed-skills` — actual output

Captured 2026-12-22 14:23 KST and re-run unchanged on 2026-12-23 23:22 KST:

```json
{
    "skills": [
        {
            "agent": "Kiro",
            "name": "aws-amplify",
            "path": "/workspace/.kiro/skills/aws-amplify/SKILL.md"
        }
    ]
}
```

Install transcript (first run, before any AI coding agent config directory existed):

```text
$ aws agent-toolkit add-skill --skill-name aws-amplify
aws: [ERROR]: An error occurred (ParamValidation): No supported AI coding agents found.

$ mkdir -p ~/.kiro
$ aws agent-toolkit add-skill --skill-name aws-amplify
  Installed aws-amplify (v3) to Kiro — ~/.kiro/skills.

$ find ~/.kiro/skills/aws-amplify -type f | wc -l
100
$ sha256sum ~/.kiro/skills/aws-amplify/SKILL.md
14ff3d0279a0b3cd783ef6f13881cd97fbfe05a9ff7fe2bf0679a6974cfff551  /workspace/.kiro/skills/aws-amplify/SKILL.md
```

---

## 2. Deployment that is live today

| Item | Value |
| --- | --- |
| Live URL | **https://roastpanel.amplify.app** — `HTTP/2 200`, CloudFront, `content-length: 17461` (matches `index.html`), checked 2026-12-23 23:22 KST |
| Platform | AWS Amplify Gen 3, app `roastpanel` |
| Region | `ap-southeast-2` (Sydney) — the region assigned to this AWS project |
| AWS account | `255330795292` |
| Plan | Amplify **Basic** ($0; overages disabled — "apps will stop when you use 100% of your plan's usage") |
| Environment | `production` |
| Active deployment | **`af4h0j6389`** — Succeeded · Active |
| Deployment ARN | `arn:aws:amplifygen3:ap-southeast-2:255330795292:app/roastpanel/environment/production/deployment/af4h0j6389` |
| Deployment phases | Source: **Zip upload** Succeeded · Build: Skipped · Deploy: 1 s Succeeded (started 2026-12-23 21:41:01 KST, ended 21:41:03 KST) |
| Execution role (auto-created by the console) | `arn:aws:iam::255330795292:role/AmplifyGen3Execution-roastpanel-production-fced` |
| Uploaded ZIP | `work/roastpanel-v0.2-dist.zip` — 101,420 B, 6 files: `index.html` 17,461 B · `styles.css` 36,235 B · `copy.js` 158,681 B · `personas.js` 46,204 B · `engine.js` 52,078 B · `app.js` 39,681 B |
| What the app is | v0.2 — a static site; a deterministic rule engine runs 100 % in the browser with zero network calls ("Simulated AI Panel (pre-launch critique)"). Amazon Bedrock is **not** wired into this build. |

### 2.1 How it was deployed — stated plainly

**The live deployment was created in the AWS Management Console: Amplify Gen 3 → Create app → `.zip` upload (no Git) → app name `roastpanel` → environment `production`.**

It was **not** created by `aws amplifygen3 create` / `aws amplifygen3 deploy`. The reasons, with the actual CLI output:

```text
$ aws sts get-caller-identity
An error occurred (NoCredentials): Unable to locate credentials. You can configure credentials by running "aws login".

$ aws amplifygen3 create --name roastpanel
AWS credentials not found. Configure credentials and try again.
Nothing was created: no app, no IAM roles and no amplify.jsonc.
```

- The workspace has the AWS CLI v2.44.6 and both `aws agent-toolkit` and `aws amplifygen3` commands, but **no AWS CLI credentials**; the only authenticated AWS path was the browser console session.
- `aws login --remote --region ap-southeast-2` was attempted on 2026-12-22 and did not complete in the remote browser.
- No Kiro IDE agent session was started. The skill lives in Kiro's skills directory (`~/.kiro/skills/aws-amplify/`) because Kiro is the agent `aws agent-toolkit add-skill` detected.
- **How the skill has been consulted so far:** on 2026-12-23 (this documentation pass, 23:22–23:24 KST) the installed skill files were read directly and the re-deploy plan in §5 is built from them — `SKILL.md`, `references/getting-started.md` (credentials check, plain-HTML deploy path), `references/deployment-deploy.md` (`deploy`, `-e production`), `references/core-app.md` (`amplify.jsonc`), `references/integration-aws.md` (§ Amazon Bedrock). The app code itself (commit `999e53a`) was written before this pass; no commit in this repository has yet been made *because of* a skill reference.

---

## 3. Honest scope — what this proves and what it does not

| Official requirement | Status (2026-12-23) | Evidence |
| --- | --- | --- |
| "the Amplify skill was installed in the AWS Agent Toolkit" | ✅ **Done** | §1 — `aws agent-toolkit add-skill --skill-name aws-amplify` (v3), `aws agent-toolkit list-installed-skills` output, 100 files, `SKILL.md` sha256 |
| "…and used to build your app" | ⚠️ **Partial** | The skill is installed, listed, and was read for the Amplify Gen 3 deploy plan (§5). The live deployment itself is a **console ZIP upload**, not a CLI run from the skill's `aws amplifygen3` path, because no AWS CLI credentials exist in this environment. No skill-driven CLI deploy log exists yet. |
| App live on AWS Amplify, free tier, public URL | ✅ **Done** | §2 — https://roastpanel.amplify.app, deployment `af4h0j6389`, Amplify Basic ($0) |

**What still has to be added before submission (do not skip):** one real `aws amplifygen3` run from the skill
path, after AWS CLI credentials are available in `ap-southeast-2` and after the user approves a production deploy
(§5). Paste that terminal output into §6 of this file with its timestamp. Until then, video and article narration
must not claim that the app was deployed with `aws amplifygen3`.

**2026-12-24 update:** the read-only CloudShell `aws amplifygen3` run is now recorded in §6 (`app list`, `app get`,
`deployment list`). It proves the CLI works in this account and reads back the live app, both environments and the
deployment history. The deployments themselves were still created in the console (ZIP upload), so narration should
say the app is deployed on AWS Amplify and its state was verified with the `aws amplifygen3` CLI — not that it was
deployed with `aws amplifygen3`.

---

## 4. Amazon Bedrock (Nova Micro) — status: quota request pending

| Item | Value |
| --- | --- |
| Model / profile | Amazon Nova Micro · `apac.amazon.nova-micro-v1:0` (APAC system-defined cross-region inference profile; routes include Sydney, Tokyo, Mumbai, Seoul, Singapore, Osaka) |
| Profile ARN | `arn:aws:bedrock:ap-southeast-2:255330795292:inference-profile/apac.amazon.nova-micro-v1:0` |
| Playground test call (1 attempt, 2026-12-23) | `ThrottlingException — Too many tokens per day, please wait before trying again.` (no output tokens) |
| Root cause | Bedrock → Quotas: Nova Micro · Amazon · Geo cross-region — **TPM 0 / RPM 0** (On-demand: TPM 0 / RPM 0, "Not supported") |
| Quota requested | **400,000 TPM** (console minimum; quota code `L-DC7FF66C` — "Cross-region model inference tokens per minute for Amazon Nova Micro") |
| Service Quotas request ID | **`a764c20e055741dcb6d25226b1403171T6RakxRO`** |
| Request status | **대기 중 (Pending)** · request date 2026-12-23 · applied value still 0 · no AWS Support case · **no fee, plan upgrade or payment agreement** |
| Amplify console → Integrations → Connect | Shows **"APAC Nova Micro — Amazon · Cross-region profile"** as a first-party integration option — **not connected** |
| Cost so far | Bedrock: $0 (the one playground attempt was throttled before any tokens). Amplify: Basic plan, $0. |

So the live app is the v0.2 deterministic in-browser rule engine only. Bedrock is the planned next layer.

---

## 5. Re-deploy plan — the Agent Toolkit path (after TPM approval + CLI credentials)

**Status: not executed yet.** It needs (A) AWS CLI credentials for account `255330795292` in `ap-southeast-2`
(`aws login`, or an IAM identity with Amplify permissions) and (B) the user's explicit go-ahead for a production
deploy — the skill's Critical Rule 3: *"Wait for the user's own yes before `deploy -e production`"*. If the TPM
request is still pending, steps 1–2 can be run without Bedrock; step 3 waits for the approval.

### Step 1 — Verify credentials and the existing app

```bash
aws sts get-caller-identity
aws amplifygen3 app list --region ap-southeast-2      # expected: roastpanel
aws amplifygen3 app get --app roastpanel --region ap-southeast-2
```

`aws amplifygen3` checks credentials itself: with none it fails with `AWS credentials not found. Configure
credentials and try again.` (`references/getting-started.md` → Step 1). A failed deploy prints
`Deployment ID: <id>` — keep it (`references/deployment-deploy.md`).

### Step 2 — Deploy the static v0.2 from the repo with the CLI

This repository is a plain HTML site (`index.html` at the root, no `package.json`). The skill's guidance for that
case (`references/getting-started.md` → "A plain HTML site"):

> put the files the site serves in a folder of their own (`public/`) and run `aws amplifygen3 deploy --prebuilt public`
> ("Only that folder is published, not the rest of the project.")

Two equivalent options:

```bash
# Option A — prebuilt folder (no amplify.jsonc needed)
mkdir -p public && cp index.html styles.css copy.js personas.js engine.js app.js public/
aws amplifygen3 deploy --prebuilt public -e production

# Option B — amplify.jsonc deploy block (the shape the skill notes for a static site) + plain deploy
# amplify.jsonc: { "name": "roastpanel",
#                  "deploy": { "install": "true", "build": "true", "output_directory": "public" } }
aws amplifygen3 deploy -e production
```

Expected output: `Visit:` (the live URL) and `Monitor:` (the console URL) — take the URL from CLI output, never
from a template (`SKILL.md` Critical Rule 5). The target is the project's own console-created app `roastpanel`,
and a production deploy **replaces the live site**, so it is done only after the user's yes.

### Step 3 — After the TPM request is approved: connect Bedrock (first-party integration)

```bash
aws amplifygen3 integration connect bedrock --name my_ai --app roastpanel --env production \
  --arn arn:aws:bedrock:ap-southeast-2:255330795292:inference-profile/apac.amazon.nova-micro-v1:0
```

From `references/integration-aws.md` § Amazon Bedrock: connecting a system-defined inference-profile ARN sets
`BEDROCK_REGION` and `BEDROCK_MODEL_ID` (use the inference-profile id `apac.amazon.nova-micro-v1:0`, not the bare
model id), and grants `bedrock:InvokeModel` only for that profile. Integrations are server-side only — the Browser
rule engine stays as fallback. The skill also warns that every deployment URL is public and anyone with the link
can call model routes billed to the account, so the planned app-layer daily cap (400/day) and AWS Budgets ($1/$5)
alerts stay part of the design.

This step needs a server route that the static v0.2 build does not have yet (the planned Astro SSR `/api/roast`
layer) — it is a separate milestone, not part of the current repository.

### Step 4 — Record the real evidence

Append to §6 of this file: date/time, the commands run, the deployment ID, the `Visit:` and `Monitor:` URLs, and
`aws amplifygen3 deployment list --env production`. Only then is the "used to build your app" proof complete.

---

## 6. `aws amplifygen3` CLI log — AWS CloudShell, read-only (2026-12-24)

**Run:** 2026-12-24 14:24–14:25 KST (05:24 UTC) · AWS CloudShell in the AWS Management Console (`https://…ap-southeast-2.console.aws.amazon.com/cloudshell/home/?region=ap-southeast-2`), terminal tab `ap-southeast-2` (Sydney).
**Credentials:** CloudShell's own temporary session (`assumed-role/AccountFullAccessRole`) — **no IAM access key was created** and no credential value (access key, secret, session token) was recorded.
**Scope:** read-only (`--help`, `app list`, `app get`, `deployment list`). The `preview` deployment `qeotdy55fo` and `production` deployment `jiqflz0q7o` were created in the Amplify Gen 3 console by ZIP upload (see §2 / README), **not** by `aws amplifygen3 deploy`.

Screenshot (workspace, not committed): `downloads/roastpanel_cloudshell_cli_proof_2026-12-24.png`

```text
~ $ date -u
Thu Dec 24 05:24:19 AM UTC 2026
~ $ aws --version
aws-cli/2.44.4 Python/3.14.10 Linux/6.1.193-244.421.amzn2023.x86_64 exec-env/CloudShell exe/x86_64.amzn.2023
~ $ aws sts get-caller-identity --query Account --output text
255330795292
~ $ aws amplifygen3 app list
NAME             UPDATED AT
roastpanel       2026-12-23 12:40 UTC
seoul-plancheck  2026-12-22 05:30 UTC
~ $ aws amplifygen3 app get -a roastpanel
App overview
  App name: roastpanel
  ARN:      arn:aws:amplifygen3:ap-southeast-2:255330795292:app/roastpanel
  CreatedAt: 2026-12-23 12:40 UTC
  UpdatedAt: 2026-12-23 12:40 UTC

Security
  Firewall: Secured by default

Environments
  NAME        TYPE        URL
  preview     PREVIEW     https://preview-4tbc--roastpanel.amplify.app
  production  PRODUCTION  https://roastpanel.amplify.app
~ $ aws amplifygen3 deployment list -a roastpanel
DEPLOYMENT ID       ENVIRONMENT  STATUS     CREATED AT           URL
qeotdy55fo (ACTIVE) preview      SUCCEEDED  2026-12-24 05:17 UTC  https://qeotdy55fo--roastpanel.amplify.app
jiqflz0q7o (ACTIVE) production   SUCCEEDED  2026-12-24 05:13 UTC  https://jiqflz0q7o--roastpanel.amplify.app
wrwy7nm2sq          production   SUCCEEDED  2026-12-24 04:16 UTC  https://wrwy7nm2sq--roastpanel.amplify.app
z5rv01vzcy          preview      SUCCEEDED  2026-12-24 04:04 UTC  https://z5rv01vzcy--roastpanel.amplify.app
rf1drvspum          preview      SUCCEEDED  2026-12-24 03:58 UTC  https://rf1drvspum--roastpanel.amplify.app
af4h0j6389          production   SUCCEEDED  2026-12-23 12:40 UTC  https://af4h0j6389--roastpanel.amplify.app
```

`aws sts get-caller-identity` (full call, session suffix masked — the CloudShell role session id is not a credential):

```json
{
  "UserId":  "AROA…:<session suffix masked>",
  "Account": "255330795292",
  "Arn":     "arn:aws:sts::255330795292:assumed-role/AccountFullAccessRole/<session suffix masked>"
}
```

`aws amplifygen3 --help` (pager output, excerpt) — the CLI is present in CloudShell and lists its command groups:

```text
AMPLIFYGEN3()
NAME
  amplifygen3 -
DESCRIPTION
  Build, deploy, and manage web apps on Amplify.
  To get started, run aws amplifygen3 create in your app directory. It
  creates the app and its IAM roles, and writes an amplify.jsonc file
  with the app settings. Then run aws amplifygen3 deploy to deploy the
  app, by default the app gets deployed to the preview environment.
AVAILABLE COMMANDS
  o access-control - Manage app access control and identity-provider config.
  o app - Manage the cloud app itself (get, list, edit, delete).
  o backend - Work with a cloud environment's backend (keys, seed).
  o branch - Inspect and delete an environment's backend branches.
  o cache - Purge or revalidate the app CDN cache.
  o create - Create the cloud app and its amplify.jsonc (cloud, needs credentials).
  o db - Query, inspect and connect to a cloud backend database.
  o deploy - Deploy the app frontend and/or backend to the cloud.
  o deployment - Inspect and control cloud deployments.
  o domain - Manage custom domains for the app.
  o env - Manage app environments.
  o integration - Manage backend integrations (S3, DSQL, Bedrock, custom).
  o local - Run and manage the app on a local dev stack, offline, no credentials (init, run, migrations).
  o logs - Fetch cloud app and deployment logs.
  o logs-config - Manage logs configuration.
  o migration - List applied vs. pending cloud backend migrations.
  o network - Manage private network connectivity for the backend.
  o rollback - Roll back a cloud deployment to a previous version.
  o telemetry - Turn anonymous usage data collection on or off.
  o templates - Scaffold and validate auth email templates (local files, no credentials).
  o var - Manage environment variables for the app.
```

**What this run establishes (and what it does not):**

| Established | Not established |
| --- | --- |
| The Agent Toolkit's `aws amplifygen3` CLI is available in the AWS account's CloudShell and authenticates against `ap-southeast-2` | That the app was deployed *by* `aws amplifygen3 deploy` — both current deployments were console ZIP uploads |
| It reads back the live app (`roastpanel`), both environments (`production`, `preview`), and the deployment history including `qeotdy55fo` (preview, ACTIVE) and `jiqflz0q7o` (production, ACTIVE) | Any write action (`deploy`, `env`, `var`, `integration`) — none was run |

---

## 7. Workspace evidence (not committed)

These files live in the user's workspace (`downloads/`), not in this repository:

- `downloads/aws_agent_toolkit_proof_2026-12-22.txt` — install transcript, 2026-12-22 14:23 KST
- `downloads/roastpanel_aws_spike_record_2026-12-23.md` — Tokyo block, Sydney read-only checks, quota findings
- `downloads/roastpanel_sydney_amplify_bedrock_tpm_record_2026-12-23.md` — deployment `af4h0j6389`, live checks, quota request
- Screenshots: `roastpanel_amplify_live_2026-12-23.png`, `roastpanel_amplify_live_top3_2026-12-23.png`,
  `roastpanel_amplify_live_ko_chungcheong_2026-12-23.png`, `roastpanel_amplify_console_2026-12-23.png`,
  `roastpanel_amplify_deployment_details_2026-12-23.png`, `roastpanel_amplify_plan_basic_2026-12-23.png`,
  `roastpanel_bedrock_apac_nova_micro_profile_2026-12-23.png`, `roastpanel_bedrock_nova_micro_throttling_2026-12-23.png`,
  `roastpanel_bedrock_nova_micro_zero_quota_2026-12-23.png`, `roastpanel_bedrock_tpm_request_2026-12-23.png`
