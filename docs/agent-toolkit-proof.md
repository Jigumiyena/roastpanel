# AWS Agent Toolkit — `aws-amplify` skill install & deployment proof (RoastPanel)

Last updated: 2026-12-26 KST · Base commit: `bee7b8503f0ce18d14df8f14ea36594bd833d35d` · This update changes documentation only (`README.md`, `docs/agent-toolkit-proof.md`, `docs/submission-checklist.md`) — no app code, no redeploy.

> **Current status (2026-12-26 KST)**
> - **Installed:** `aws-amplify` skill v3 via the AWS Agent Toolkit on 2026-12-22 14:23 KST (§1).
> - **Used to build:** the skill's reference documents were read on 2026-12-23 23:22–23:24 KST (Amplify Gen 3 deployment plan, §5) and again on 2026-12-24 just before the Astro 5 SSR + Amazon Bedrock server was written. The specific guidance applied is traced to implementation files and commits in **§3.1** (server build: commit `a612175`, 2026-12-24 11:38 KST; the commit serving production today: `df58246`).
> - **Deployed:** both deployments (`production`, `preview`) were made in the AWS Amplify Gen 3 console by ZIP upload. The Agent Toolkit's `aws amplifygen3` CLI was then run **read-only** in AWS CloudShell to read back the live app and deployment history (**§6**). No `aws amplifygen3 deploy` was run, and this document does not claim one.
> - **§2, §4 and §5 are the record as written on 2026-12-23** (then: v0.2 static build, Bedrock quota request pending, re-deploy plan not yet run). For the state that is live today see **§8** and `README.md`.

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

**Status as of 2026-12-26** (submitted 2026-12-24 16:12 KST; deadline 2027-01-16 16:59 KST).

| Official requirement | Status (2026-12-26) | Evidence |
| --- | --- | --- |
| "the Amplify skill was installed in the AWS Agent Toolkit" | ✅ **Done** | §1 — `aws agent-toolkit add-skill --skill-name aws-amplify` (v3), `aws agent-toolkit list-installed-skills` output, 100 files, `SKILL.md` sha256 |
| "…and used to build your app" | ✅ **Documented — see §3.1** | The skill's reference documents were read on 2026-12-23 23:22–23:24 KST (deployment plan, §5) and on 2026-12-24 right before the Astro 5 SSR + Bedrock server was written; the specific guidance applied is traced row by row to implementation files and commits in **§3.1** (server build commit `a612175`, 2026-12-24 11:38 KST; `df58246` is the commit serving production today). Honest boundary: both deployments were **console ZIP uploads**, not `aws amplifygen3 deploy`; the CLI was run read-only in CloudShell (§6). The skill was installed on 2026-12-22 14:23 KST, and the original v0.2 static build (commit `999e53a`, 2026-12-23 21:22 KST) was written before the first reading of the skill files — the skill guidance shaped the Amplify Gen 3 deployment plan and the v0.3 server + Bedrock layer. |
| App live on AWS Amplify, free tier, public URL | ✅ **Done** | §2 / §8 — https://roastpanel.amplify.app, Amplify Gen 3 app `roastpanel`, `ap-southeast-2`, Amplify Basic ($0); active production deployment `jiqflz0q7o`, preview `qeotdy55fo`; `GET /api/health` → HTTP 200, `bedrock: "ready"`, `dailyCap: 400` (checked 2026-12-26) |

**What this does not claim** (kept deliberately):

- **No CLI deployment.** Neither deployment was created by `aws amplifygen3 deploy`; no such log exists in §6,
  and no narration may say so. §6 is a read-only CLI run (`app list`, `app get`, `deployment list`) made in
  CloudShell.
- **No CLI-deploy requirement found in the Terms.** The Terms and Conditions (Last Updated December 9, 2026; read
  2026-12-26) say: "Install the AWS Agent Toolkit with the AWS Amplify skill and use it to build the application".
  They do not name a deploy command or require the deployment to be made through the CLI.
- **Why the deploy was made in the console:** this environment had the AWS CLI with `aws agent-toolkit` and
  `aws amplifygen3`, but no AWS CLI credentials (`aws amplifygen3 create` → `AWS credentials not found`), so the
  only authenticated path was the browser console (2026-12-23; §2.1).

**History note — the 2026-12-23 wording, now closed:** on 2026-12-23 this section said "What still has to be added
before submission (do not skip): one real `aws amplifygen3` run from the skill path". That gap was closed on
2026-12-24 without a CLI deploy: the read-only CloudShell run was recorded in §6 (`app list`, `app get`,
`deployment list`), and the submission was made on 2026-12-24 16:12 KST. Video and article narration say the app is
deployed on AWS Amplify and its state was verified with the `aws amplifygen3` CLI — not that it was deployed with
`aws amplifygen3`.

### 3.1 Skill guidance actually applied → implementation decision → file / commit

Each row below is guidance from the installed `aws-amplify` v3 skill files (quoted), the decision taken in
RoastPanel because of it, and where that decision lives in the repository. Every row is in the live build or in
this repository; nothing here is planned work.

| Skill reference (quoted guidance) | Implementation decision in RoastPanel | Evidence (file · commit) |
| --- | --- | --- |
| `SKILL.md` → "Gen 3 or Gen 2: Decide First": `amplify.jsonc` = Gen 3; Critical Rule 1 "Verify credentials first (cloud only): `aws amplifygen3 app list`"; Critical Rule 3 "Wait for the user's own yes before `deploy -e production`" | Configured the app as Amplify Gen 3 with `amplify.jsonc`; checked credentials with `aws amplifygen3 app list` in CloudShell before reading the app; deployed `preview` first, and `production` only after the user's explicit go-ahead (2026-12-24 13:13 KST) | `amplify.jsonc` · `a612175` (current `df58246`) · §6 CloudShell log · deployment history in §6 |
| `references/getting-started.md` → "Framework Adapters": "Astro 5+ \| `@aws-amplifygen3/adapter-astro` \| `npm install @aws-amplifygen3/adapter-astro`, then `adapter: amplify()` (`import amplify from '@aws-amplifygen3/adapter-astro'`) in `astro.config` \| `.amplify`" | Astro 5.18.2 SSR with `@aws-amplifygen3/adapter-astro@1.0.2`: `output: 'server'`, `adapter: amplify()` in `astro.config.mjs`; `amplify.jsonc` sets `deploy.install` `npm ci`, `deploy.build` `npm run build`, `deploy.output_directory` `.amplify`; `/.amplify/` added to `.gitignore` (same reference: "add `/.amplify/` to `.gitignore`") | `astro.config.mjs`, `amplify.jsonc`, `package.json`, `.gitignore` · `a612175` |
| `references/core-app.md` → `amplify.jsonc` shape (`{ "name", "deploy": { "install", "build", "output_directory" } }`); "every command that acts on an app … takes `--app` (short: `-a`), never a bare name" | `amplify.jsonc` has `"name": "roastpanel"` plus the deploy block; every documented command addresses the app as `--app roastpanel` | `amplify.jsonc` · `a612175`; README deploy block · `df58246` |
| `references/integration-aws.md` § Amazon Bedrock → Quick start: `--arn` "pins one model and scopes access to it (prefer it when the app calls one model)"; "Set `AI_MODEL_ID` to the model's inference profile id … not its bare model id" | Connected the Bedrock integration `apac-nova-micro` to the APAC Nova Micro **inference-profile ARN** `arn:aws:bedrock:ap-southeast-2:255330795292:inference-profile/apac.amazon.nova-micro-v1:0` (first `preview`, then `production`), not the bare model id; no manual IAM — the integration grants `bedrock:InvokeModel` for that profile only | console Integrations (README; article Fig. 4); `.env.example`; `src/server/config.js` · `a612175`; live `/api/health` → `"region":"ap-southeast-2","model":"apac.amazon.nova-micro-v1:0"` |
| `references/integration-aws.md` § Amazon Bedrock → "Amplify Gen 3 creates these environment variables: `BEDROCK_REGION` … `BEDROCK_MODEL_ID`"; code pattern `createAmazonBedrock({ region: process.env.BEDROCK_REGION, credentialProvider: fromNodeProviderChain() })` and `bedrock(process.env.BEDROCK_MODEL_ID ?? process.env.AI_MODEL_ID!)`; "`npm add ai @ai-sdk/amazon-bedrock @aws-sdk/credential-providers`"; "AI SDK 7 names: `maxOutputTokens` (not `maxTokens`)" | `src/server/config.js` reads `BEDROCK_REGION` and `BEDROCK_MODEL_ID` with `AI_MODEL_ID` as fallback; `src/server/bedrock.js` builds the provider with `createAmazonBedrock({ region, credentialProvider: fromNodeProviderChain() })` and calls `generateText({ …, temperature: 0.8, maxOutputTokens: 900, maxRetries: 0 })`; dependencies `ai@7.1.20`, `@ai-sdk/amazon-bedrock@5.0.172`, `@aws-sdk/credential-providers` | `src/server/config.js`, `src/server/bedrock.js`, `package.json`, `.env.example` · `a612175` |
| `references/integration-aws.md` → "Keep every first-party integration variable in a Server Component, API route, route handler, or server action; read from a client component, it is `undefined`." | Bedrock is called only from server modules through three Astro API routes (`export const prerender = false`); the browser never reads the integration variables and keeps its local engine result as the fallback | `src/pages/api/roast.ts`, `fineprint.ts`, `health.ts`; `src/server/*`; `public/app.js` · `a612175`, `5122bdb` |
| `references/integration-aws.md` → "Every deployment URL, `preview` included, is public until access control gates its environment … anyone with a link can call the routes that invoke the model, billed to the account. Say so when you connect Bedrock, and offer to gate the environment or require sign-in on those routes." | Kept app-layer caps in front of the model: per-IP hash 12 / 10 min, global 30 / min, Bedrock guard 20 / min (the account's APAC Nova Micro quota), daily cap `DAILY_BEDROCK_CAP=400`, LRU cache 500 × 6 h, 12 s timeout, no retries; the public-URL exposure of the preview link was flagged to the user when connecting (no access-control gate was enabled) | `src/server/limits.js`, `src/server/pipeline.js`, `src/server/config.js` · `a612175`, `df58246` |
| `references/integration-aws.md` → "Prerequisite: model access … call each new model once yourself (the Bedrock console playground) before the app does." | Ran one Bedrock console Playground call to Nova Micro (49 in / 15 out tokens, 309 ms) on 2026-12-24 10:45–11:02 KST **before** connecting the integration, and only after the cross-region TPM quota was applied (400,000 TPM) | `downloads/roastpanel_bedrock_playground_test_2026-12-24.png` · `downloads/roastpanel_bedrock_integration_plan_2026-12-24.md` §2 (workspace evidence, §7) |
| `references/deployment-deploy.md` → "`deploy` (default `preview`; `-e production` after the user confirms)"; pre-deploy checklist: "Local build passes (recommended, not required)", "`amplify.jsonc` exists", "Credentials are valid — `aws amplifygen3 app list` should succeed" | Used for the 2026-12-23 deploy plan (§5) and as the pre-upload checklist: local `npm run build` → `.amplify/deployment-manifest.json`, `npm run test:api` (152 checks), `npm run test:smoke` (1,971 checks, axe 0) before each console ZIP upload; preview deployed before production | README "Verification" / "Deploy"; commit messages · `a612175`, `5122bdb`, `df58246` |
| `references/integration-overview.md` → "Env var names are assigned by the integration and resolved at deploy time. Always confirm the exact keys … rather than hardcoding them"; connections "take effect on the next deployment to the target environment" | Both environments were redeployed after the integration was connected; `/api/health` reports the integration's resolved `region` / `model` (HTTP 200, `bedrock: "ready"`), confirming the keys arrived; no model id is hardcoded in the server code | `src/pages/api/health.ts`, `src/server/config.js` · `a612175`, `df58246`; live `/api/health` (2026-12-26) |

**Not from the AWS skill** (so the record stays exact): the deterministic rule engine, the 100-person simulated
panel, and the v0.3 `quietCheck` / `hardGates[]` additions (commit `5a20655`) come from the product's own design
and a solo-production playbook — they are not attributed to `aws-amplify`.

---

## 4. Amazon Bedrock (Nova Micro) — record of 2026-12-23 (the quota request was pending that day)

> **Update 2026-12-24:** the quota was applied (400,000 TPM cross-region), the integration `apac-nova-micro` was connected to `preview` and `production`, and Bedrock wording is live (measured: roast 1,045 ms, 1,260 in / 263 out tokens; production 1,017 ms). See **§8** and `README.md`. The table below is the 2026-12-23 snapshot, not the current state.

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

**As of 2026-12-23:** the live app was the v0.2 deterministic in-browser rule engine only, and Bedrock was the planned next layer (now live — see §8).

---

## 5. Re-deploy plan — the Agent Toolkit path (written 2026-12-23; the CLI deploy was never run)

> **Update 2026-12-24:** this plan was **not** executed as `aws amplifygen3 deploy`. The app was deployed by console ZIP upload and the integration was connected in the console; the CLI was run read-only in CloudShell (§6). The steps below stay as the record of the plan built from the skill's references on 2026-12-23; see **§8**.

**Status on 2026-12-23: not executed yet.** It needed (A) AWS CLI credentials for account `255330795292` in `ap-southeast-2`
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

---

## 8. Current live state and submission record (2026-12-26 KST)

| Item | Value |
| --- | --- |
| Live app | **https://roastpanel.amplify.app** — HTTP 200, `v0.3 · Bedrock` (checked 2026-12-26 15:27 KST) |
| Preview | https://preview-4tbc--roastpanel.amplify.app — HTTP 200, same build (checked 2026-12-26 15:27 KST) |
| Amplify Gen 3 app | `roastpanel`, `ap-southeast-2` (Sydney), **Amplify Basic ($0, overages disabled)** |
| Active deployments | production **`jiqflz0q7o`** (SUCCEEDED 2026-12-24 05:13 UTC, source commit `df58246`) · preview **`qeotdy55fo`** (SUCCEEDED 2026-12-24 05:17 UTC) — both console ZIP uploads (§6) |
| Server | Astro 5.18.2 SSR + `@aws-amplifygen3/adapter-astro@1.0.2`; routes `/api/roast`, `/api/fineprint`, `/api/health` (`prerender = false`) |
| Bedrock | integration `apac-nova-micro` (Amazon Bedrock) connected to `preview` and `production`; profile `apac.amazon.nova-micro-v1:0`; `BEDROCK_REGION=ap-southeast-2`, `BEDROCK_MODEL_ID=apac.amazon.nova-micro-v1:0` |
| Health now | `GET /api/health` → HTTP 200 `{ "ok": true, "mode": "production", "version": "0.3.0", "bedrock": "ready", "region": "ap-southeast-2", "model": "apac.amazon.nova-micro-v1:0", "limits": { "dailyCap": 400, "usedToday": 0, … } }` (2026-12-26 15:27 KST) |
| Repository | https://github.com/Jigumiyena/roastpanel — public, MIT, `main` at the commit that adds this section |
| Demo video | https://youtu.be/E1x6KnEXgdE — 2:44 (163.9 s), public; description first line `#AWSAmplifyCompetition` |
| Article | https://builder.aws.com/content/3NuP9rv333dRZdCqcT2w8sVGtmN/everyone-has-100-friends-who-say-looks-great-i-built-the-one-that-tells-you-the-truth-and-the-fix |
| Submission | Builder Center project `3NpGgAYFfrf8P8dmHS7aq6VITpS` — published 2026-12-24 16:12 KST, category `#commercial-potential` |
| Deadline / judging | deadline 2027-01-16 16:59 KST (2027-01-15 23:59 PT); judging 2027-01-16 17:00 – 2027-02-13 16:59 KST |
