# Chance Task Campaigns V1 — Designer Brief

**Audience:** Product designer  
**Date:** 1 November 2026  
**Scope:** Advertiser and worker experiences on the Chance website  
**Status:** Design brief with confirmed direction and proposed defaults

## 1. What we are building

We want to expand Chance’s existing Tasks section so businesses can ask users to complete specific jobs and users can earn $CHANCE for doing them correctly.

Today, many Chance tasks are simple activities: join a channel, read something, check in, or complete an activity inside Chance. The next version adds jobs that need instructions and evidence. For example, a business could ask users to test its signup flow and submit a screenshot and a short answer.

The important change is the journey:

**Current simple task:** Complete an action → Chance checks it → Receive a reward.

**New advertiser task:** Read the brief → Reserve a place → Do the work → Submit proof → Chance management reviews it → Receive $CHANCE.

The design should feel like an expansion of Chance. Reuse its account, navigation, task cards, visual language, balance, and leaderboard patterns wherever they fit.

### Confirmed product direction

- Workers receive **$CHANCE**, with additional rewards available through a task leaderboard.
- **Chance management reviews worker submissions at launch.**
- Advertisers create and fund campaigns, then track results. They cannot approve, reject, or request corrections to worker submissions in V1.
- Advertiser review may be introduced later, with Chance keeping oversight and handling appeals.
- Management uses the existing Chance admin panel. **Admin-panel screens are outside this designer’s assignment.**
- Exchanging $CHANCE for money is a long-term goal. Do not include cash withdrawal, conversion rates, or a launch promise in V1.

The number of steps in the campaign builder, exact deadlines, upload limits, pricing, and leaderboard scoring below are recommendations to discuss before final design. They are not all settled product rules.

## 2. How this supports Chance

The marketplace gives users another reason to return: they can earn by completing useful work as well as participating in Chance activities.

Advertisers gain a way to buy defined results. Campaign fees can become a revenue source for Chance, while funded jobs support worker rewards. The leaderboard can encourage continued participation, provided it rewards valid work rather than repeated low-quality submissions.

The first release should help us learn which jobs advertisers want, which jobs workers complete successfully, and how much management effort each accepted result requires. This gives Chance a stronger foundation before considering money exchange.

## 3. What a campaign means

A **campaign** is the advertiser’s funded request for a number of accepted results. A **task** is the individual job a worker sees and completes.

For example:

> An advertiser wants 100 people to test a signup flow. Each approved test pays 500 $CHANCE. Every worker follows the same instructions and submits the required evidence.

This is **one campaign with 100 places**, not 100 separate campaigns. The worker sees “Test a signup flow — 500 $CHANCE.” The advertiser sees overall delivery progress and budget.

The example amounts are illustrative, not launch pricing. A reward pool of 100 × 500 equals 50,000 $CHANCE before any advertiser fees or funding conversion.

| Term | Meaning in the interface |
| --- | --- |
| Campaign | The advertiser’s brief, audience, quantity, funding, and results. |
| Task | The job presented to an eligible worker. |
| Reservation | A place and its reward temporarily held while a worker does the job. |
| Submission | The screenshots, answers, links, or codes sent for review. |
| Accepted result | Work that Chance management has approved. |
| Credited reward | $CHANCE successfully added to the worker’s balance. |

An approved result and a credited reward may briefly have different statuses if payment processing is delayed. The interface must explain this without asking the worker to do the job again.

### Keep V1 simple

A campaign has one job, one submission, and one reward per participating worker. A job can contain several instructions, such as opening a page, completing a form, and capturing the result.

Separately paid stages, returning the next day, and repeatable jobs come later. Do not turn a list of instructions into a complicated milestone system for V1.

## 4. How the current system evolves

The code review found existing task cards, task verification, $CHANCE rewards, campaign budget concepts, and reusable leaderboard components. These provide a starting point.

The current website’s Add task page asks for a link, description, and budget. Its checkout is currently a UI placeholder in the reviewed code. The new design therefore needs a complete advertiser journey rather than a larger version of that form alone.

| Current Chance experience | V1 evolution |
| --- | --- |
| Existing Tasks page | Keep it as the main worker entry point; add advertiser jobs, filters, and access to My tasks. |
| Task card with reward and action | Add estimated effort, proof type, eligibility, and a clear View task action. |
| Immediate or automatic task checks | Keep existing supported checks for Chance activities; use management review for new submitted-proof jobs. |
| Simple Add task form | Expand into a guided campaign builder with instructions, proof, eligibility, funding, and preview. |
| Existing $CHANCE balance | Show approved job credits and leaderboard bonuses in the same reward ecosystem. |
| Existing leaderboard components | Add a task-focused leaderboard with its own eligibility and scoring rules. |
| Existing admin panel | Engineering adds the required review behavior there; no new management screen designs are requested. |

Do not assume screenshots, saved submissions, corrections, appeals, or advertiser campaign management already work just because similar task concepts exist. These are new product capabilities.

The website’s current “Get reward” action works for some existing tasks. For a new job that requires work and review, use a sequence such as **View task → Start task → Submit for review**. Show reward success only after credit is confirmed.

## 5. Navigation and overall flows

### Worker navigation

Within **Tasks**, provide access to:

- **Browse tasks**
- **My tasks**
- **Leaderboard**

Distinguish **Chance activities** from **Advertiser tasks** using a tab or filter. Existing daily activities should remain easy to find.

**Worker flow:** Browse → View requirements → Sign in or resolve eligibility → Start and reserve → Complete work → Submit proof → Chance review → Reward receipt.

**Correction flow:** Chance requests a correction → Worker sees the exact issue → Worker updates the requested proof → Resubmits → Chance reviews again.

**Appeal flow:** Rejected → Worker reads the reason → Appeals within the allowed time → Another authorized management reviewer resolves it.

### Advertiser navigation

Under **Promote**, provide:

- **Create campaign**
- **My campaigns**
- **Campaign results**

**Advertiser flow:** Create draft → Define the job and proof → Set quantity and reward → Preview → Fund → Chance approves the campaign → Campaign runs → Advertiser tracks results.

The same Chance account may use both sides. Do not make users create a separate worker account or advertiser identity.

## 6. Advertiser screens to design

The items below are screen responsibilities. Related steps can share a page or wizard where that makes the experience simpler.

### A1. My campaigns

Help the advertiser answer: “What is running, how much has been delivered, and what needs my attention?”

- [ ] Campaign title, type, status, and created date.
- [ ] Approved results versus the purchased target.
- [ ] In-progress and awaiting-review counts.
- [ ] Available budget and a clear Create campaign action.
- [ ] Empty state, loading state, and filters for drafts, active, paused, and finished campaigns.

### A2. Create campaign — Describe the job

Help the advertiser write a brief that a worker can follow without asking for clarification.

- [ ] Choose a task template.
- [ ] Enter title, destination link, short purpose, and numbered instructions.
- [ ] Define what an acceptable result looks like.
- [ ] Enter estimated effort and relevant eligibility: language, device, browser, country, or existing/new account.
- [ ] Save draft and resume later.
- [ ] Show helpful examples instead of a single large, unexplained description box.

Avoid unnecessary personal questions. Ask for device details only if the job depends on them.

### A3. Create campaign — Define proof

Help the advertiser decide how Chance management can check the result.

- [ ] Add screenshot, short answer, long answer, result link, completion code, or choice fields.
- [ ] Give each field a clear label and example.
- [ ] Mark required and optional fields.
- [ ] Explain exactly what a screenshot must show.
- [ ] Preview the form the worker will submit.
- [ ] Display **Reviewed by Chance management**.

Do not require a written report for every task. Proof should be the minimum needed to verify the agreed result.

### A4. Create campaign — Quantity, reward, and preview

Help the advertiser understand what they are buying and how much it costs.

- [ ] Number of accepted results wanted.
- [ ] Net $CHANCE reward per approved worker.
- [ ] Campaign dates and time allowed for each worker to finish.
- [ ] Reward pool, fees, payment currency, and total charge shown separately.
- [ ] Full worker preview: card, instructions, proof form, and reward.
- [ ] Edit previous steps without losing entered information.

If advertiser payment uses another currency, show its checkout amount clearly. That calculation must not suggest workers can currently convert their $CHANCE to money.

### A5. Payment and campaign approval

Payment and campaign moderation are separate events.

- [ ] Payment pending, successful, failed, cancelled, and expired.
- [ ] Campaign awaiting management approval.
- [ ] Changes requested, with a reason and Edit campaign action.
- [ ] Campaign rejected, with the applicable unused-funds outcome.
- [ ] Approved and live, with a link to campaign results.

Do not show a campaign as live until funding and management approval are confirmed.

### A6. Campaign detail and results

Help the advertiser understand progress without giving them worker-review controls.

- [ ] Target quantity, available places, in-progress jobs, awaiting-review submissions, and approved results.
- [ ] Available, reserved, spent, and refunded amounts with short explanations.
- [ ] Read-only submission details and management decisions for that campaign.
- [ ] Pause, resume, top up, duplicate, and end-campaign actions where supported.
- [ ] A way to report a concern to Chance management.
- [ ] Confirmation explaining what pause or end means for existing workers.

Pausing stops new reservations. It does not cancel work already reserved or submitted. Ending a campaign releases only funds that are not still owed or reserved.

Instructions and rewards must remain fixed for workers who already started. Material changes apply only to future reservations after moderation.

## 7. Worker screens to design

### W1. Browse tasks

Help workers find a job they can complete.

- [ ] Title, net $CHANCE reward, estimated effort, and task type.
- [ ] Proof indicators such as Screenshot, Questions, or Result code.
- [ ] Relevant device or account requirement.
- [ ] Leaderboard eligibility.
- [ ] Filters, sorting, no results, loading, and retry states.

Avoid making a high reward the only visible information. Workers need to understand effort and requirements before opening several tasks.

### W2. Task detail

Help the worker decide whether to start.

- [ ] Full instructions and acceptance criteria.
- [ ] Required proof, including an example screenshot where useful.
- [ ] Eligibility and any external account or software requirement.
- [ ] Net reward, time allowed, and expected management review time.
- [ ] Clear Start task action.
- [ ] Sign-in, missing connection, ineligible, and unavailable variants.

Starting reserves the job. Viewing the task or opening its destination does not earn the reward.

### W3. Active task

Help the worker complete the job and return with proof.

- [ ] Reservation deadline and countdown.
- [ ] Instructions that remain accessible while working.
- [ ] Open destination, Continue, Release task, and Report a problem.
- [ ] Saved progress when leaving and returning.
- [ ] Expired reservation and broken-destination states.

Estimated effort and deadline are different. “About 5 minutes of work” and “Submit within 30 minutes” should not appear as contradictory timers.

### W4. Submit proof

Help the worker submit the right evidence on the first attempt.

- [ ] Render the fields specified in the campaign, in a sensible order.
- [ ] Clearly distinguish required from optional fields.
- [ ] Save text drafts and preserve successful uploads.
- [ ] Show missing requirements and field-level errors.
- [ ] Preview evidence before submission.
- [ ] Show a submission receipt and review deadline after success.

Do not accept a submission while a required screenshot is still uploading. A network retry must not create a second submission.

### W5. My tasks

Help the worker know what to do next.

- [ ] In progress.
- [ ] Under review.
- [ ] Needs correction.
- [ ] Completed.
- [ ] Closed, including expired, released, or rejected jobs.
- [ ] Deadline or next action on each item.

The designer can group these states differently if needed, but every state must remain findable.

### W6. Submission detail and feedback

Help the worker understand the result of management review.

- [ ] Submitted evidence and a timeline.
- [ ] **Under review by Chance**, with the review deadline.
- [ ] Correction feedback identifying the exact issue and affected fields.
- [ ] Resubmission form and correction deadline.
- [ ] Rejection reason tied to the original acceptance criteria.
- [ ] Appeal form, appeal deadline, pending appeal, and final decision.
- [ ] Review-delayed state with a support route.

Management cannot add new requirements after the worker has started. The interface should make the original brief and feedback easy to compare.

### W7. Reward receipt and history

Help the worker see that the reward has arrived.

- [ ] Approved but credit processing.
- [ ] Completed, with the credited $CHANCE amount.
- [ ] Task reference, date, and balance/history link.
- [ ] Leaderboard points added, capped, excluded, or assigned to the next season.
- [ ] Separate labels for task earnings and leaderboard bonuses.

A delayed credit must never send the worker back to repeat the task.

### W8. Task leaderboard

Help workers understand the competition and their progress.

- [ ] Season dates, countdown, and scoring rules.
- [ ] Funded reward pool and prize tiers.
- [ ] Rankings, personal rank, points, and progress toward the next tier.
- [ ] Not ranked yet, no active season, loading, error, and delayed update.
- [ ] Season ended, results being checked, final winners, and bonus processing/credited.
- [ ] Previous season results.

Use existing Chance leaderboard patterns. Keep provisional rank and projected rewards distinct from finalized awards.

## 8. Proof rules and screenshot behavior

The form should change with the task. A universal “Upload screenshot and write a report” form would create unnecessary work and confusing reviews.

| Task example | Appropriate proof | Is a written report needed? |
| --- | --- | --- |
| Complete a signup or onboarding step | Completion code, result link, or confirmation screenshot. | Usually no. |
| Test a browser flow | Device/browser details, session code, final screenshot, and pass/fail answer. | Explain a failure; no unrelated essay. |
| Give private usability feedback | Answers to specific questions; issue screenshot when relevant. | Yes, structured feedback. |
| Read and answer questions | The requested answers. | No separate report or screenshot by default. |
| Produce a short caption or name | The requested text. | The deliverable itself is the submission. |
| Existing automatically verified Chance activity | System verification. | No new proof form unless that activity needs one. |

### Screenshot component checklist

- [ ] Before upload: label, example, required count, formats, and size limit.
- [ ] Selection: gallery/files, plus mobile capture where supported.
- [ ] Uploading: progress, cancel, and a clear unfinished state.
- [ ] Uploaded: thumbnail, full-size preview, replace, and remove.
- [ ] Errors: unsupported format, file too large, unreadable file, failed validation, and lost connection.
- [ ] Recovery: retry one failed file without losing other files or text.
- [ ] Privacy: tell workers to hide unrelated personal details without removing the required evidence.

**Proposed defaults:** JPEG, PNG, or WebP; up to three images; 10 MB per image. These limits need product and engineering confirmation.

Do not request passwords, login codes, private keys, or account access. Evidence should be visible only to the worker, the campaign advertiser in read-only mode, and authorized Chance management. It must not appear on public profiles or the leaderboard.

Video, general document uploads, and complex media editing are outside the first version.

## 9. States that must be designed

The same screen may support several states. These are required variants, not necessarily separate pages.

### Worker flow states

| State or event | What the worker needs to see |
| --- | --- |
| Not signed in | Sign in and return to the same task. |
| Missing a connection | Connect the required account, then resume. |
| Ineligible | A clear reason before work starts. |
| No place available | Explain that the job cannot be reserved and offer other tasks. |
| In progress | Saved work, deadline, and next action. |
| Worker leaves and returns | Restore the same reservation and draft. |
| Expired or voluntarily released | Explain that the reservation ended and whether restarting is possible. |
| Upload or submission failure | Keep evidence and provide retry. |
| Under review | Receipt, submitted evidence, and review deadline. |
| Review delayed | Explain that Chance is still reviewing; show a revised expectation and support route. |
| Needs correction | Specific fix, deadline, and resubmit action. |
| Rejected | Reason, original criteria, and appeal option. |
| Appeal pending or resolved | Current status and final decision. |
| Approved, credit processing | Explain the delay without requiring more work. |
| Completed | Reward receipt and leaderboard outcome. |

### Advertiser campaign states

| State or event | What the advertiser needs to see |
| --- | --- |
| Draft | Continue editing. |
| Payment pending or failed | Clear payment state and safe retry. |
| Awaiting moderation | Funding status and management review status. |
| Changes requested | Reason and edit action. |
| Rejected | Reason and applicable refund/credit outcome. |
| Active | Delivery progress, budget, and results. |
| Paused | New workers cannot start; existing obligations continue. |
| No places currently available | Distinguish reserved places from fully delivered results. |
| Budget unavailable | Explain what needs funding before new work can start. |
| Ending with work outstanding | Remaining reviews and reserved funds are still being resolved. |
| Completed or closed | Final delivery summary and unused-funds outcome. |

“Campaign completed” must not simply mean that all places were reserved. The advertiser should be able to distinguish work in progress from accepted delivery.

## 10. Management review without admin design work

No management screen designs are required in this assignment. However, the website must show the outcomes generated by management:

1. Approve the campaign, request changes, or reject it.
2. Approve a worker submission, request a correction, or reject it.
3. Resolve a worker appeal.
4. Handle overdue reviews and credit-processing problems.

For workers, these decisions appear in submission detail, My tasks, and notifications. For advertisers, they appear in campaign status and read-only results.

Design these customer-facing messages and transitions. The admin team and engineering will implement the internal controls separately.

## 11. Rewards and proposed leaderboard rules

### Confirmed

- Task rewards are paid in $CHANCE.
- The task experience includes a leaderboard with additional rewards.
- Cash exchange is outside V1.

### Proposed for the first design

- Weekly seasons.
- One point per eligible advertiser task approved and credited during the season.
- One scoring completion per worker per campaign.
- Existing check-ins, ad views, referrals, and leaderboard bonuses do not count toward this particular board.
- A configurable daily points cap; the earlier PRD suggests 20 scoring completions.
- Jobs beyond the cap still pay their normal reward.
- A job credited after the cutoff counts in the next season.
- A short finalization period before bonuses are credited; the earlier PRD suggests 48 hours.
- Ties resolve by when the worker reached the final score, followed by a stable ordering.

These are proposed rules, not designer decisions. They need product confirmation before final copy. Show daily-cap and cutoff explanations wherever they change a worker’s expectations.

Reward amounts and tiers also need a budget decision. Use labeled sample values in mockups rather than implying a final prize pool.

## 12. A complete example to use in the prototype

### Advertiser brief

**Title:** Test our signup flow on Android Chrome  
**Target:** 100 accepted tests  
**Reward:** 500 $CHANCE per accepted test — illustrative only  
**Estimated effort:** 5 minutes — illustrative only

**Instructions:**

1. Open the supplied test page.
2. Complete the signup using the permitted test details.
3. Open the final confirmation screen.
4. Copy the session code and capture the result.

**Required proof:**

- Phone model.
- Browser version.
- Session code.
- One screenshot of the final result.
- “Did every step work?” — Yes/No.
- If No, a short explanation of what happened.

The advertiser previews the task, funds the campaign, and waits for Chance to approve publication.

### Worker success path

The worker reads the brief, confirms eligibility, reserves a place, performs the steps, and submits evidence. The job moves into Under review by Chance. Management approves it; the worker receives 500 $CHANCE and sees the applicable leaderboard points.

### Worker correction path

The screenshot is unreadable. Management requests a clearer image and explains why. The worker replaces that image without losing the session code or answers, then resubmits.

### Genuine failure path

The signup flow fails. If the brief accepts documented failures as valid test results, the worker can submit the failure evidence and receive the reward. Finding a real problem is useful work; it should not automatically count as a failed task.

### Advertiser view

The advertiser sees delivery and review progress throughout. They can inspect results but cannot issue decisions. If they question a result, they contact Chance management.

## 13. Decisions to settle before final design

| Decision | Suggested starting point | Who needs to confirm |
| --- | --- | --- |
| Launch templates | Browser/device tests and simple onboarding, using a shared proof form. | Product and management. |
| Proof fields | Only fields needed to verify the result; no mandatory generic report. | Product and management. |
| Worker completion time | Set per template and show before reservation. | Product and operations. |
| Review and corrections | Review within 24 hours; one correction round with 24 hours to respond and 24 hours for re-review. | Management staffing owner. |
| Appeals | Appeal within 48 hours; separate management reviewer responds within 48 hours. | Management. |
| Missed review deadline | Escalate internally; retain funds and inform the worker. No automatic rejection. | Product and management. |
| Upload limits and retention | Three images, 10 MB each; retention period still to be set. | Product and engineering. |
| Advertiser funding | Supported payment methods, fees, quote expiry, and currency treatment. | Product and payments team. |
| Campaign closure | Preserve existing worker obligations; return only unused, uncommitted funds under the final refund policy. | Product and operations. |
| Leaderboard rules | Weekly, eligible approved-and-credited tasks, configurable cap and fixed season rules. | Product. |
| Leaderboard rewards | Prize pool, tiers, and finalization timing. | Product and budget owner. |

The designer can explore layouts using these assumptions, but should mark unsettled values in the handoff. Avoid turning placeholder rules into final product promises.

## 14. Final design handoff checklist

- [ ] Advertiser screens A1–A6.
- [ ] Worker screens W1–W8.
- [ ] Clickable main flows for campaign creation and worker completion.
- [ ] Correction, rejection, appeal, payment failure, and delayed-review paths.
- [ ] Reusable proof fields and screenshot component.
- [ ] All worker and campaign state variants above.
- [ ] Mobile and desktop layouts; important flows must also fit a narrow Telegram webview.
- [ ] Loading, empty, error, retry, and success states.
- [ ] Accessible labels, focus states, readable errors, and status text beyond color alone.
- [ ] Space for longer translations and right-to-left layouts; URLs and codes remain readable.
- [ ] Existing Chance components reused where appropriate.
- [ ] Read-only advertiser results; no advertiser review controls in V1.
- [ ] No management/admin-panel design work.
- [ ] No cash-withdrawal or money-exchange screens.
- [ ] Open product decisions clearly identified.

A successful prototype lets a new worker understand the job, proof, reward, and deadline before starting. It lets an advertiser understand what they are buying and track accepted results. Both sides can understand what Chance management is doing without needing access to the admin panel.

## References

This brief is self-contained. These links provide optional background:

- [Chance Task Marketplace PRD](https://chatgpt.com/space/page_bdaede43c0988191aae1b881927e504a).
- [Followdeh Campaign Service Expansion Review](https://chatgpt.com/space/page_d5ddd73cb6e88191ae64ef122339955d).

The current-system description comes from the reviewed main-branch code: chance-web at `93d9c0d` and chance-app-api at `0e4d41a`. It describes the implementation baseline, not a live deployment audit. The research informs task ideas; it does not establish guaranteed demand, capacity, or profitability.
