# Submission checklist — AWS 「Amplify Your Ideas」 Competition (RoastPanel)

Status as of **2026-12-23 23:24 KST** · Live app: https://roastpanel.amplify.app · Repo: https://github.com/Jigumiyena/roastpanel (public, MIT)

> **Update — final submitted state (2026-12-26 KST).** This checklist was written on 2026-12-23, the day before
> the video, article and submission existed. All eight requirements were completed and the Builder Center project
> was published on **2026-12-24 16:12 KST** (deadline 2027-01-16 16:59 KST). Read this box for the current state;
> the 2026-12-23 tables below are kept as the working record.
>
> | # | Requirement | Final state |
> | --- | --- | --- |
> | 1 | Agent Toolkit | ✅ Installed `aws-amplify` v3; the skill guidance applied is traced to files/commits in [agent-toolkit-proof.md](agent-toolkit-proof.md) §3.1; read-only `aws amplifygen3` CloudShell log in §6. Deployments were console ZIP uploads — no CLI deploy is claimed. |
> | 2 | Amplify deployment | ✅ Amplify Gen 3 `roastpanel`, `ap-southeast-2`, Basic ($0); active production deployment `jiqflz0q7o`, preview `qeotdy55fo` |
> | 3 | Live app | ✅ https://roastpanel.amplify.app — HTTP 200 (checked 2026-12-26) |
> | 4 | GitHub repo | ✅ https://github.com/Jigumiyena/roastpanel — public, MIT |
> | 5 | Demo video | ✅ https://youtu.be/E1x6KnEXgdE — 2:44, public; description first line `#AWSAmplifyCompetition` |
> | 6 | Article | ✅ https://builder.aws.com/content/3NuP9rv333dRZdCqcT2w8sVGtmN/everyone-has-100-friends-who-say-looks-great-i-built-the-one-that-tells-you-the-truth-and-the-fix — published 2026-12-24 |
> | 7 | Category tag | ✅ `#commercial-potential` |
> | 8 | Original work | ✅ First published 2026-12-23/24 |
>
> Submission project: https://builder.aws.com/project/3NpGgAYFfrf8P8dmHS7aq6VITpS/roastpanel-a-100-person-pre-launch-critique-panel-that-roasts-your-idea-quotes-your-own-words-and-rewrites-the-line-aws-amplify-your-ideas-competition
> · Bedrock: quota applied (400,000 TPM) on 2026-12-24, integration `apac-nova-micro` connected to `preview` and
> `production`, live wording verified — §5 below is the 2026-12-23 “pending” snapshot; see
> [agent-toolkit-proof.md](agent-toolkit-proof.md) §8 for the live state.

Rule text below is quoted from the competition's Builder Center page and the Terms and Conditions
("Amplify your Ideas Competition — Terms and Conditions", Last Updated December 9, 2026), checked
2026-12-22 12:58–13:00 KST (read-only, no login).

> **Deadline:** Submission Period ends January 15, 2027, 11:59 p.m. PT = **2027-01-16 (Sat) 16:59 KST**.
> Internal target: finish by **2027-01-15 (Fri) 23:59 KST**; Jan 16 is a buffer only.
> **Submission limit:** "Limit one entry per person or team."

---

## 1. The eight required submission items

| # | Requirement (official) | Status | Where / evidence |
| --- | --- | --- | --- |
| 1 | **Agent Toolkit** — "Proof that the Amplify skill was installed in the AWS Agent Toolkit, and used to build your app." / Terms: "Install the AWS Agent Toolkit with the AWS Amplify skill and use it to build the application;" | ⚠️ **Partial** | Installed: `aws-amplify` v3, `/workspace/.kiro/skills/aws-amplify/`, 100 files, `SKILL.md` sha256 `14ff3d02…cfff551`; `aws agent-toolkit list-installed-skills` OK. **Gap:** the live deployment is a console ZIP upload; one real `aws amplifygen3` deploy run from the skill path is still to be recorded → [`docs/agent-toolkit-proof.md`](agent-toolkit-proof.md) §3, §5–6 |
| 2 | **Amplify deployment** — "Build and deploy a web application with an AWS Amplify front end, built on the AWS Amplify free tier" | ✅ **Done** | Amplify Gen 3, app `roastpanel`, `ap-southeast-2`, **Amplify Basic ($0, overages disabled)**, deployment `af4h0j6389` (Succeeded · Active, environment `production`) |
| 3 | **Live app** — "that is live and publicly reachable by judges and the AI scoring system" | ✅ **Done** | https://roastpanel.amplify.app — HTTP/2 200 checked 2026-12-23 23:22 KST. No login wall, no paywall; the full app works for anyone with the link. |
| 4 | **GitHub repo** — "Provide a link to a public GitHub code repository that contains the application code and a README" · "The code repository must be public with an approved OSI Open Source License." | ✅ **Done** | https://github.com/Jigumiyena/roastpanel — public, **MIT** (`LICENSE`), `README.md` (run locally, `runRoastAnalysis` interface, verification, `Simulated AI Panel` notice) |
| 5 | **Demo video** — "The video should be less than three (3) minutes; judges are not required to watch beyond three minutes." + disclosure rules (below) | ⬜ **Not recorded** | Script ready: [`docs/demo-script-under-3min.md`](demo-script-under-3min.md) (**2:40 = 160 s**) |
| 6 | **Article** — "Publish a written article of at least 500 words on AWS Builder Center that includes (a)…(g)…" | ⬜ **Not published** | Draft (≈760 words, EN) in the submission plan §6.4; replace `[LIVE_URL]`/`[DEMO_VIDEO_URL]`, add the honest Bedrock status, publish on Builder Center |
| 7 | **Category tag** — "the designated app category" — exactly one of five | ⬜ **To select** | Recommended: **`#commercial-potential`** ("Apps built with a business in mind…") — pre-launch validation for solo founders and creators |
| 8 | **Original work** — "Create an original application that has not been previously published." | ✅ **Done** | New app, new repo created 2026-12-23, not submitted or published elsewhere. (Seoul PlanCheck was never posted to Builder Center — confirm 0 submissions before filing.) |

---

## 2. Demo video — exact disclosure rules (Terms, verbatim)

> "The video should be less than three (3) minutes; judges are not required to watch beyond three minutes. Each video must clearly disclose that it was made for the AWS Amplify your Ideas Competition: 1/ you must include a verbal mention of the Competition, and 2/ include #AWSAmplifyCompetition at the beginning of the video description. The video must be uploaded to and made publicly visible on YouTube, Vimeo, Facebook Video, or Youku, and a link to the video must be provided in the Submission. The video must not include third party trademarks, or copyrighted music or other material, unless the participant has permission to use such material."

| Rule | Checklist |
| --- | --- |
| Less than 3 minutes | ☐ Target 2:40 (160 s); hard cut below 3:00 |
| Verbal mention of the competition | ☐ Spoken **twice** — 0:10–0:18 and 2:30–2:40 ("AWS Amplify Your Ideas Competition") |
| `#AWSAmplifyCompetition` at the **beginning** of the description | ☐ First line of the YouTube description |
| Public platform | ☐ YouTube (Public, not Unlisted) — link goes into the Builder Center submission |
| No third-party trademarks / copyrighted music | ☐ Own screen recording only; no brand logos; royalty-free or self-made sound; on-screen text is app UI only |
| Shows the app working | ☐ `Roast again` → `29/100 SCRAP`; 3-beat card; Lv.1–4; BEEP; 충청도 모드; Compare; FinePrint; architecture slide |

---

## 3. Builder Center article — required content (Terms, verbatim)

> "Publish a written article of at least 500 words on AWS Builder Center that includes: (a) an overview of the build, including why it matters and what problem it solves, (b) a key insight or "aha" moment from the build, (c) a tip or resource for the builder community, (d) what the participant learned and what they would do differently, (e) the cost of running the application, (f) the designated app category, and (g) links to the live application, the code repository, and the demo video; and"

| Item | Draft section (submission plan §6.4) | ☐ |
| --- | --- | --- |
| (a) overview, why it matters, problem | §1–§2 | ☐ |
| (b) "aha" moment | §3 | ☐ |
| (c) tip / resource for the community | §4 | ☐ |
| (d) what was learned / would do differently | §5 | ☐ |
| (e) cost of running the application | §6 — **state truthfully:** Amplify Basic $0; Bedrock $0 so far (1 throttled playground attempt, request `a764c20e…` pending); planned cap 400 roasts/day, Budgets $1/$5 | ☐ |
| (f) designated app category | §7 — `#commercial-potential` | ☐ |
| (g) links: live app · code repo · demo video | §8 — https://roastpanel.amplify.app · https://github.com/Jigumiyena/roastpanel · [demo video URL] | ☐ |
| Length ≥ 500 words | ☐ count before publishing | ☐ |

**Article honesty note:** the article draft was written before the Sydney deploy. Do not describe Bedrock as
"wired" or "powering the app" — on 2026-12-23 the live app is the deterministic in-browser rule engine (v0.2)
and the Bedrock layer is the next milestone with its quota request pending.

---

## 4. SHIP GATE (pass/fail) — Terms, verbatim

> "Every Submission is subject to a mandatory ship gate verification. To qualify for judging, the project must:
> • Be live on AWS Amplify and reachable via a public URL at the time of evaluation
> • Include all Submission Requirements, including the article, code repository, and demo video
> • Be accessible to both the AI scoring system and human judges
> A project that is not live and reachable does not advance to judging, regardless of the quality of the idea or article. The ship gate is a pass/fail requirement with no exceptions."

| Gate item | Now | Action before submit |
| --- | --- | --- |
| Live on AWS Amplify, public URL | ✅ https://roastpanel.amplify.app (HTTP 200) | Re-check just before submitting; keep the app alive through judging (2027-01-16 17:00 – 2027-02-13 16:59 KST) |
| All requirements present (article, repo, video) | ⚠️ repo ✅ / article ⬜ / video ⬜ / Agent Toolkit proof ⚠️ | Publish article, upload video, add one CLI re-deploy log (§5 of `agent-toolkit-proof.md`) |
| Accessible to AI scoring + human judges | ✅ no login, no paywall, single public URL | Do not add sign-in or bot walls |
| Amplify Basic limits | ✅ Active CPU 13.9 / 18,000 vCPU-s · Requests 329 / 1,000,000 (account-wide, shared with the other app in the account) | Watch usage; no paid plan changes |

---

## 5. Honest status record — Bedrock TPM pending (do not overstate)

| Item | Value |
| --- | --- |
| Model / profile | Amazon Nova Micro · `apac.amazon.nova-micro-v1:0` · `arn:aws:bedrock:ap-southeast-2:255330795292:inference-profile/apac.amazon.nova-micro-v1:0` |
| Quota before request | TPM 0 / RPM 0 (Geo cross-region) — every invoke returns `ThrottlingException` |
| Service Quotas request | **`a764c20e055741dcb6d25226b1403171T6RakxRO`** · quota code `L-DC7FF66C` · requested 400,000 TPM · request date 2026-12-23 · **status 대기 중 (Pending)** · applied value 0 · free request |
| Amplify integration | "APAC Nova Micro — Amazon · Cross-region profile" is offered in the console — **not connected** |
| Live app today | v0.2 static build, deterministic rule engine in the browser, zero network calls; labeled **Simulated AI Panel (pre-launch critique)** |
| What we may say | "Built with the AWS Amplify skill installed in the AWS Agent Toolkit (v3); deployed on AWS Amplify Gen 3 Basic. Bedrock Nova Micro is the planned next layer — quota request pending." |
| What we must NOT say | That Amazon Bedrock is live, that the panel is real human feedback or real analytics, that FinePrint Check is legal advice, or that the app was deployed with `aws amplifygen3` (until the log exists) |

---

## 6. Scoring criteria (each 25 %) — where RoastPanel answers

| Criterion (official wording) | Where it is shown |
| --- | --- |
| **Technical innovation and originality** — "How fresh the idea is and how creatively it uses Amplify and other AWS services…" | 3-beat feedback contract (roast → evidence quote from the input → Before → After), 4 heat levels, BEEP masking, 충청도 / Midwestern voices, RESPECT reversal, FinePrint Check; AWS Amplify Gen 3 hosting + first-party Bedrock integration (next layer) |
| **Craft and execution** — "clean, responsive UI, solid error handling, a well-organized repo, and a README that lets someone else run the code" | `smoke.mjs`: 1,711 checks PASS / 0 FAIL, axe-core 0 violations across 8 runs (`smoke_report.json`); responsive 1280 ↔ 390 px; zero `innerHTML`; README run instructions; live URL |
| **Usefulness and impact** — "name a specific user, show the problem clearly, and prove the app makes their day faster, easier, or better" | Target user: pre-launch solo founder / creator; compare v1 (29 SCRAP) → v2 (87 SHIP IT, +58 pts); Fix Actions with copy-paste rewrites; FinePrint Check |
| **Creativity and storytelling** — "opens with the problem, shows the app working in the video, and shares an honest 'aha' moment" | Demo script opens with the problem in one line at 0:00; article's "aha": rules own the numbers, not the model |

---

## 7. Other rules to respect

- **Eligibility:** 18+ with a builder.aws.com profile; South Korea is not on the excluded list. Finalists may be asked for LinkedIn or another third-party profile to verify eligibility → fill the Builder Center profile with real information.
- **Free Tier:** "an AWS Free Tier account will not automatically convert to a paid account"; Amplify Basic is $0 and pauses at the limit. This account's Free plan runs 6 months from sign-up (2026-12-22), i.e. past the judging period (announcement week of 2027-02-22).
- **AWS account state:** Amplify Plan is Basic with overages disabled; no paid upgrade, Guardrails or Marketplace model was enabled; Bedrock calls made: 1 (throttled, 0 tokens) → **cost $0**.
- **One entry:** this project is the single submission slot; `seoul-plancheck` (a different repo) is not to be submitted.

---

## 8. Before pressing Submit — quick list

- [ ] Builder Center: category `#commercial-potential` selected
- [ ] Video uploaded **Public**, < 3:00, verbal competition mention ×2, description starts with `#AWSAmplifyCompetition`
- [ ] Article published on Builder Center, ≥ 500 words, (a)–(g) present, links live
- [ ] `docs/agent-toolkit-proof.md` §6 has one real `aws amplifygen3` CLI re-deploy log (or the user accepts shipping the console-deploy proof as-is)
- [ ] https://roastpanel.amplify.app → HTTP 200, deployment Active, 1 day before the deadline
- [ ] Repository `main` is the latest commit, public, MIT license visible
- [ ] No secrets or personal data in the repo (scan: 0)
