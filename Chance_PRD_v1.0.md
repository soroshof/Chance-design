# Chance - Product Requirements Document

**Version:** 1.0  
**Date:** 15 October 2026  
**Status:** Complete product draft for review; unresolved operating rules are explicitly tracked.  
**Product:** Chance, a standalone multiplatform app  
**Product owner:** To be assigned

## 1. Executive Summary

Chance combines skill-based earning, weighted giveaways, collectible ownership, peer-to-peer trading, referrals, and user-funded promotional campaigns. Users draw circles to earn CHS, complete tasks, and invite friends. They allocate CHS to giveaways for prizes they want, while their activity builds a visible loyalty level. Collectible cards add a second loop: obtain cards, complete collections, receive NFT badges, and sell or use those badges. A marketplace and wallet support the value exchange.

Chance is now a standalone app targeting multiple platforms. It must not depend on being launched inside Telegram. Telegram gifts and Stars appear in the current designs as assets and payment concepts; their future integration into the standalone app remains a product decision.

This PRD covers the complete intended product and specifies core behavior, user journeys, required states, data relationships, acceptance criteria, dependencies, and release decisions. It does not invent the gameplay rules of deferred games, pack probabilities, detailed card mechanics, fee amounts, or future token economics.

### 1.1 Product Promise

Turn participation and skill into CHS, use CHS to participate in prize giveaways, and build a collectible inventory that can be completed, traded, and connected to external wallets.

### 1.2 Core Loops

| Loop | User journey | Outcome |
|---|---|---|
| Earn and participate | Obtain drawing time or tasks -> earn CHS -> allocate CHS to a giveaway -> follow results | A repeatable participation loop with visible entry weight and results |
| Collect and trade | Obtain a pack/card -> build a collection -> claim an NFT badge -> sell or use eligible items | Persistent ownership and collection progression |
| Refer and return | Invite a friend -> qualify for an invitation reward -> receive rewards from eligible friend spending | Growth and repeat engagement |
| Promote | Set task/giveaway budgets -> fund and publish a campaign -> participants complete activities -> distribute rewards | A funded exchange between campaign creators and participants |

## 2. Sources and Evidence Rules

Sources, in order of authority:

1. Product-owner answers in this conversation, including the correction to standalone multiplatform delivery.
2. [Chance V2.0 Figma design](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=0-1): 17 app screens, 4 overlays, reusable components, icons, and the token system.
3. `Chance_Product_Definition_v1.md`, an earlier product definition in the project workspace.
4. Proposed requirements in this PRD, clearly distinguished from confirmed rules.

### 2.1 Evidence Labels

| Label | Meaning |
|---|---|
| Confirmed | Directly stated or accepted by the product owner |
| Design-derived | Visible in Figma, but not independently confirmed as a final business rule |
| Proposed | Recommended behavior needed to make the product usable, reliable, or buildable |
| Open | A decision has not been provided and must be resolved before the affected feature launches |
| Deferred | Explicitly postponed by the product owner |

Unless labeled Confirmed, functional requirements and acceptance criteria below are proposed implementation requirements for the described product. Their specificity does not constitute product-owner approval.

Mock balances, prices, card counts, discounts, timestamps, reward schedules, and percentages in Figma are examples, not approved production configuration. Some prototype buttons share placeholder interactions, so prototype links do not establish transaction or reward behavior.

## 3. Confirmed Decisions

| ID | Decision | Implication |
|---|---|---|
| C-01 | Chance is a standalone app, no longer exclusively a Telegram Mini App. | Account access and essential navigation must work independently of Telegram. |
| C-02 | Chance targets multiple platforms. | Accounts, ownership, balances, progression, and campaign state must remain consistent across supported clients. Exact platforms are Open. |
| C-03 | CHS has future token ambitions. | This PRD uses an internal app balance for the current product as an explicit working assumption; blockchain conversion details remain Open. |
| C-04 | Circle accuracy determines CHS rewards: 50% accuracy earns 0.50 CHS. | Reward calculation is accuracy percentage divided by 100, subject to agreed precision and validation rules. |
| C-05 | Drawing minutes are time during which the user can draw and gain coins. | Drawing time is an earning entitlement, separate from the CHS balance. |
| C-06 | Cup-game attempts let users play instead of buying attempts with CHS. | Track cup attempts separately and provide an earned-attempt payment path. Cup gameplay itself is Deferred. |
| C-07 | Giveaway main prizes are random, with winning chances weighted by participation. | Entry weights must be recorded and the random award process must use those weights. |
| C-08 | Prize count determines the number of prize awards; three cards were described as prizes for three lucky participants. | The giveaway configuration must specify each prize award. Detailed repeat-winner rules remain Open. |
| C-09 | Leaderboard positions 1-3 receive rewards separately from main random prizes. | Random prize results and leaderboard rewards require separate award records and explanations. |
| C-10 | Other games need their own systems and will be addressed later. | Do not reuse circle-game rules for PvP, dice, predictions, or other games. |
| C-11 | Detailed pack rules and card mechanics are not priorities now. | Keep their interfaces and data extensible; do not finalize pack contents or probabilities. |
| C-12 | Completing all cards in a collection gives an NFT badge with a price that users can sell and use. | Support collection eligibility, badge ownership, sale, and future utility. Consumption and repeat-claim rules remain Open. |
| C-13 | External wallets are part of the product. | Provide wallet linking and defined ownership/transfer flows for supported assets. |
| C-14 | Users can increase wallet balances and withdraw, but currency withdrawals support USDT only. | Never offer TON, Stars, or CHS currency withdrawal by implication. External NFT transfer eligibility is a separate Open decision. |
| C-15 | The app takes transaction fees, and fees differ by item. | Calculate and show a fee quote for the specific item before listing or purchase confirmation. |
| C-16 | Referrals reward invitations and friends' spending. | Treat invitation rewards and spending rewards as distinct mechanisms. |
| C-17 | Levels increase through completed tasks and currently only show loyalty. | Levels must not alter odds, fees, earning rates, or feature access. |
| C-18 | Promote lets users add funded campaigns consisting of tasks and giveaways, with budgets per task and giveaway. | Campaign creators must see component budgets and total required funding. |
| C-19 | Missing a day resets the daily streak. | Missed-day handling must reset the consecutive-day count. |

### 3.1 Working Assumptions

- CHS is an internal balance for the current release. A blockchain token is a future phase, not a promise of current redemption, transferability, or conversion.
- Essential balances, eligibility, rewards, transactions, and giveaway outcomes are authoritative on the backend.
- Campaign creators can operate as ordinary users, while additional creation permissions or review requirements remain Open.
- An operator capability is required for support, campaign control, reward reconciliation, and item configuration, even though an operator UI is absent from Figma.
- The design's English copy is a starting language. Final languages, RTL support, and light-mode release timing remain Open.

## 4. Problem, Audience, and Goals

### 4.1 Problem Statement

Passive giveaway experiences give users little agency before a result. Chance gives users activities through which to earn participation currency, a choice of where to allocate it, persistent collectibles, and a way to fund their own engagement campaigns. The product must make each exchange understandable: what the user spends, what they receive, whether an outcome is random, and whether a reward is already available.

### 4.2 User Segments

These are working segments, not research-validated personas.

| Segment | Primary job | Main need |
|---|---|---|
| Participant/player | Earn CHS and enter desired giveaways | Clear earning rules, entry weight, deadlines, and results |
| Collector/trader | Obtain missing cards and build valuable collections | Ownership clarity, collection requirements, prices, and reliable transactions |
| Referrer | Invite friends and receive earned referral rewards | Attribution, qualification status, and distinct reward histories |
| Campaign creator | Fund tasks and giveaways to attract participation | Budget control, completion verification, and campaign reporting |
| Operator/support | Resolve failed rewards, settlements, and campaign issues | Traceable records, controlled corrections, and visible lifecycle states |

### 4.3 Product Goals

1. Let a new user understand and complete a first earning action, then enter a giveaway.
2. Provide a repeatable daily loop through drawing time, tasks, streaks, and collectible opportunities.
3. Make random prizes and top-participant rewards visibly distinct.
4. Preserve accurate balances and ownership across gameplay, rewards, campaigns, and trades.
5. Enable users to fund engagement campaigns with explicit task and giveaway budgets.
6. Make collection progress and loyalty visible without implying unconfirmed gameplay advantages.

### 4.4 Business Model

Confirmed revenue: item-dependent transaction fees on marketplace transactions.

Supported product model: users allocate budgets to promotional tasks and giveaways. Whether Chance also charges campaign creation, processing, or service fees is Open.

Design-derived opportunities requiring confirmation: paid drawing time, paid game access, card packs, and payment through Stars or crypto assets. No price, commission rate, conversion rate, or revenue forecast is approved by this document.

### 4.5 Success Metrics

Proposed primary metric: weekly users who complete at least one validated earning action and one giveaway participation action.

| Metric | Definition | Purpose |
|---|---|---|
| First-loop activation | New accounts completing an earning action and valid giveaway allocation in their first 24 hours / new eligible accounts | Measures comprehension and initial value |
| D1/D7/D30 retention | Users returning on the specified day after first use / corresponding activated cohort | Measures repeat use |
| Drawing completion rate | Valid rewarded drawings / started drawing attempts | Detects difficulty and validation problems |
| Task completion rate | Verified completions / accepted task starts, by task type | Measures task usability |
| Giveaway participation | Unique valid participants and weighted entries per giveaway | Measures demand and distribution |
| Giveaway fulfillment rate | Successfully delivered prize awards / due prize awards | Measures reliability |
| Collection progression | Users acquiring a new required card; users becoming badge-eligible | Measures the collecting loop |
| Marketplace conversion | Settled purchases / purchase confirmations initiated | Measures transaction success |
| Withdrawal success | Completed USDT withdrawals / valid withdrawal requests | Measures wallet reliability |
| Referral qualification | Qualifying referred accounts / attributed registrations | Measures referral effectiveness |
| Campaign completion | Completed verified task units and delivered giveaway awards / funded units and awards | Measures promoter outcomes |
| Economy health | CHS issued, spent, reserved, reversed, and outstanding; drawing time issued and consumed | Detects inconsistent or unsustainable issuance |

Targets and baselines are Open. Establish them during a controlled pilot rather than treating example design numbers as goals.

## 5. Scope and Delivery Strategy

### 5.1 Scope Categories

| Category | Included product areas | Status |
|---|---|---|
| Core product | Standalone account, navigation, home, internal CHS, drawing time, Draw a Chance, weighted giveaways, separate top-3 rewards, tasks, streaks, referrals, loyalty levels, notifications | Confirmed concept; proposed detailed behavior below |
| Collecting and transactions | Inventory, pack/card surfaces, collection progress, NFT badges, marketplace, variable item fees, wallet, deposits, USDT withdrawals, transaction history, external-wallet connection | Product concept covered; several operating rules are Open |
| Creator experience | User-created promotional tasks and giveaways, per-component budgets, funding, reporting | Confirmed concept; UI is missing from the supplied file |
| Deferred systems | Cup gameplay, Airplane, 4 in Row, Dice, Chance Pot, sports predictions, additional PvP systems | Separate future specifications required |
| Deferred collectible rules | Final rarity hierarchy, card variants, pack contents and odds, card stats/utility | Explicitly Deferred |
| Future token phase | Blockchain CHS token, migration/conversion, issuance and transfer rules | Future; not current functionality |

This categorization is not a product-owner-approved first-release commitment. The exact release scope is Open.

### 5.2 Proposed Delivery Phases

| Phase | Outcome | Dependencies |
|---|---|---|
| A: Core participation pilot | Account, ledger, drawing, tasks/streak, giveaways, referrals, loyalty, notifications, basic operator controls | Reward validation, entry conversion, drawing-time policy, reset timezone, prize fulfillment |
| B: Collecting and commerce | Inventory, packs, collection badges, item listings, fees, deposits, USDT withdrawal, external asset integrations | Card/collection rules, pack economics, payment support, ownership/custody model, settlement policy |
| C: User-funded promotion | Campaign composer, task/giveaway budgets, funding reservation, publication, reporting | Task verifier, giveaway engine, budget accounting, campaign permissions and cancellation policy |
| D: Additional games and CHS token | Individually specified game systems and separately approved token integration | Separate PRDs and readiness criteria |

Promote can be advanced into an earlier phase if it is required to fund the participation pilot. This is a sequencing recommendation, not a confirmed roadmap date.

### 5.3 Proposed Priority Levels

| Priority | Meaning | Requirements |
|---|---|---|
| P0 | Required for a functioning core participation pilot | ACC, ECO, HOME, DRAW, GIV, TASK, REF, basic PROF/NOT/SET, and supporting OPS |
| P1 | Required when enabling collecting, commerce, and creator campaigns | INV, PACK, COL, MKT, WAL, PROM, and their related notifications/support/operating rules |
| P2 | Explicit future product expansion | Additional games, detailed card gameplay, and the CHS blockchain-token phase |

P1 requirements become release-critical whenever their module is included in the approved release. Priority does not permit launching a transaction flow without its settlement or recovery requirements.

## 6. Roles and Permissions

| Action | Participant | Campaign creator | Operator |
|---|---|---|---|
| View public content and results | Yes | Yes | Yes |
| Earn, spend, and claim eligible rewards | Own account | Own account | Controlled support corrections only |
| Manage balances, wallet links, inventory, listings | Own account | Own account | Permissioned investigation/correction |
| Create and manage a campaign | If creation is enabled for the account | Own campaigns | Review/control under defined policy |
| Publish task verification or giveaway results | No | No direct participant-result override | Authorized service/operator procedure |
| Change global fees and reward configurations | No | No | Permissioned, recorded changes |
| Inspect another user's private financial records | No | No | Restricted support access |

Campaign creators must not be able to award themselves unverified task completions, alter participant weights after closing, or move another user's assets.

## 7. Information Architecture

### 7.1 Main Navigation

Design-derived primary destinations: Market, Giveaways, Home, Games, and Profile. Task access is provided through the menu and contextual links in the current designs.

Secondary destinations: Wallet, Transactions, Notifications, Inventory, Wall of Cards, Referrals, Tasks, Promote, Settings, and sign-out. The clover/coin navigation destination requires a dedicated giveaway index or an explicitly defined default giveaway; the current file primarily shows a giveaway detail view.

### 7.2 Navigation Requirements

- Preserve the destination and current filter/search state when returning from an item, notification, or overlay.
- Provide direct links to relevant giveaways, tasks, items, collection groups, transactions, and campaign results.
- Use readable labels or accessible names for navigation icons.
- Keep essential account and balance access consistent across platforms.
- On wider screens, adapt navigation and content width without stretching the 414px mobile composition indefinitely.
- An account or wallet action that requires setup must explain the next step and return users to their intended flow after completion.

## 8. Currency, Entitlements, and Ownership

### 8.1 Resource Model

| Resource | Confirmed purpose | Key distinction |
|---|---|---|
| CHS | App participation/earning currency; used to buy cup attempts and participate in giveaways | Separate from crypto balances, Stars, time, and collectible value |
| Drawing time | Time during which circles can be drawn to earn CHS | Not a monetary balance or a guaranteed CHS amount |
| Cup attempts | Access to cup gameplay instead of buying attempts with CHS | Separate attempt count; gameplay is Deferred |
| USDT | Wallet asset that can be withdrawn | Only confirmed supported currency withdrawal |
| TON | Asset shown in the wallet design | Integration and funding/purchase support are design-derived; currency withdrawal is not permitted under current rules |
| Telegram Stars | Asset/payment concept shown in designs | Standalone-app support is Open; do not imply it can be withdrawn |
| Cards, packs, gifts, NFT badges | Inventory objects with ownership and eligibility | Asset identity and eligibility must remain distinct from estimated prices |

### 8.2 Economy Requirements

- **ECO-01:** Show CHS with its own name/icon and explicit decimal precision; show each other resource with its own unit.
- **ECO-02:** Record every grant, debit, reservation, release, reversal, and settlement with the account, resource, quantity, cause, timestamp, and stable operation ID.
- **ECO-03:** Repeating a completed request must return its existing result without granting or spending a second time.
- **ECO-04:** Prevent concurrent actions across platforms from spending the same available balance twice.
- **ECO-05:** Keep available, reserved, and pending amounts distinct. Pending sales must not increase spendable balance until settlement.
- **ECO-06:** Never automatically convert CHS, TON, Stars, or NFTs into withdrawable USDT without a separately approved conversion flow.
- **ECO-07:** Reward schedules, fees, entry conversion, and campaign limits must be configurable and versioned; a change must not silently rewrite an accepted transaction.
- **ECO-08:** Future CHS token support must preserve current account history and use a separately defined migration policy. No token conversion rate is implied.

Acceptance criteria: one successful earning event creates one grant; a retried claim returns the same reward; two simultaneous purchases cannot exceed available funds; balances explain pending/reserved quantities; resource totals reconcile to their recorded operations.

## 9. Functional Requirements

### 9.1 Standalone Account and App Shell

Confirmed: multiplatform app. Account methods and exact supported platforms are Open.

- **ACC-01:** Create, sign in to, and recover a Chance account independently of Telegram, using product-approved authentication methods.
- **ACC-02:** Synchronize balances, inventory, task progress, streak, campaign ownership, and notification read state across clients.
- **ACC-03:** Let users view and edit supported profile fields. Identify editable Chance data separately from any linked-provider data.
- **ACC-04:** Support session management, sign-out, and an account-deletion request with explicit consequences for balances, assets, listings, and pending operations.
- **ACC-05:** Preserve ownership history and transaction traceability when profile information changes.

Acceptance criteria: signing in on a second supported client exposes the same authoritative account data; sign-out prevents new private actions; account deletion requires a separate confirmation and resolves or explains outstanding operations according to a defined policy.

### 9.2 Home and Discovery

- **HOME-01:** Show live giveaways with prizes, closing times, and distinct sponsor content where applicable.
- **HOME-02:** Provide entry points to Draw a Chance, tasks, other enabled games, referrals, and recent fulfilled prize results.
- **HOME-03:** Show the user's current resource balance and contextually relevant available earning opportunities.
- **HOME-04:** Only advertise enabled, funded, and eligible actions. Deferred games must not present an operational paid-play action.
- **HOME-05:** Recent winners must come from recorded award/fulfillment data rather than static promotional examples.

Acceptance criteria: a giveaway opens its detail view; a resource timer uses current authoritative eligibility; expired content has a clear state; loading failures can be retried without losing account context; sponsor clicks do not inadvertently submit a participation transaction.

### 9.3 Draw a Chance

Confirmed: users draw a circle, receive CHS according to percentage accuracy, and consume earning time.

Reward formula:

`CHS reward = accuracy percentage / 100`

| Validated accuracy | Reward before precision policy |
|---|---|
| 50% | 0.50 CHS |
| 80% | 0.80 CHS |
| 95% | 0.95 CHS |
| 100% | 1.00 CHS |

- **DRAW-01:** Show available drawing time, start conditions, and any purchase/reward option before starting an earning session.
- **DRAW-02:** Let users draw through supported touch, pointer, or equivalent platform input; input-coordinate handling must produce comparable scoring across device sizes.
- **DRAW-03:** Validate a completed circle using a consistent scoring method; return an accuracy value in the range 0-100 with a defined incomplete/invalid result.
- **DRAW-04:** Calculate and grant the reward from validated accuracy. Define rounding before launch; the example 50% -> 0.50 CHS must hold.
- **DRAW-05:** Consume drawing-time entitlement according to one authoritative policy and display remaining time during the session.
- **DRAW-06:** Prevent earning after the available entitlement is exhausted. Explain whether a drawing already in progress can finish; this boundary policy is Open.
- **DRAW-07:** Record the attempt, scoring version, accuracy, entitlement consumed, reward, and grant ID. Client-reported accuracy alone cannot authorize a grant.
- **DRAW-08:** Show a result with accuracy, earned CHS, new available balance, and a valid next action.
- **DRAW-09:** A connection failure must leave the attempt in a recoverable status; retrying finalization must not grant twice.

Required states: no time, ready, active drawing, scoring, rewarded, invalid/incomplete drawing, time exhausted, interrupted session, and validation failure.

Acceptance criteria: a validated 50% circle grants 0.50 CHS once; a repeated completion returns the existing result; an invalid stroke does not receive a fabricated accuracy reward; changing devices cannot create additional entitlement; leaving and resuming follows the agreed time policy.

Open: circle reference/freehand presentation, exact geometry algorithm, minimum drawing completeness, score/reward precision, active-time versus elapsed-time consumption, background behavior, free-time allowance, paid-time currency, and free-attempt cooldown. The older definition's two free minutes per day is an unconfirmed historical proposal.

### 9.4 Giveaways and Coin Toss

Confirmed: CHS-weighted random main prizes and separate rewards for leaderboard ranks 1-3.

- **GIV-01:** Show each prize, award quantity, close time, entry conversion, eligible participation, participant count, total entry weight, and the user's allocation.
- **GIV-02:** Provide a clear allocation control with amount, available CHS, resulting entry weight, and confirmation before committing a debit.
- **GIV-03:** Commit the CHS debit and participation allocation together. A failed allocation cannot leave CHS deducted without valid entries.
- **GIV-04:** Accumulate eligible allocations according to the configured entry conversion; CHS and entry units must not be visually conflated.
- **GIV-05:** For a single-prize weighted draw, a participant's probability is their eligible weight divided by total eligible weight at closing. Explain that additional entries improve probability and do not guarantee a win.
- **GIV-06:** Close entries at the authoritative deadline and freeze the eligible pool before selecting results.
- **GIV-07:** Create one award record for every configured main prize. A three-card/three-recipient giveaway must identify three recipients under its agreed uniqueness policy.
- **GIV-08:** Select random prize awards separately from leaderboard awards; being a top participant must not replace the random draw.
- **GIV-09:** Rank participants by the agreed leaderboard metric and create separate rewards for positions 1, 2, and 3. Define tie-breaking before publishing a giveaway.
- **GIV-10:** Record the eligible snapshot, selection method/version, prize allocation, final rankings, and award operations so outcomes can be investigated and reproduced as appropriate.
- **GIV-11:** Display completed results, individual winner status, leaderboard rewards, and prize-delivery status.
- **GIV-12:** Provide a defined cancellation path covering entries, debits/refunds, reserved prizes, creator budget, and user notifications.

Required lifecycle: draft -> funded/approved if required -> scheduled/live -> entry closed -> selecting -> results published -> fulfilling -> completed. Cancelled is a separate terminal path. Funding, approval, scheduling, and cancellation details are proposed and require operating policies.

Acceptance criteria: insufficient CHS creates no entry/debit; a deadline race uses the authoritative acceptance rule; rerunning result processing cannot award a prize twice; main-prize winners and rank-1-3 recipients are separately visible; cancelled participation is reconciled under the published policy.

Open: CHS-to-entry ratio, minimum allocation, allocation editing, ranking metric, ties, repeat-winner handling, insufficient participant rules, creator eligibility, prize fulfillment, and refunds. Multiple-prize odds must use the actual selected algorithm rather than a simplified single-draw claim.

### 9.5 Tasks and Daily Streak

Design-derived task groups: daily objectives, easy promotional activities, and achievement objectives. Confirmed: tasks increase level; missed days reset streak.

- **TASK-01:** Each task defines its objective, progress, reward/resource, verifier, eligibility, deadline/reset rule, and repeatability.
- **TASK-02:** Show available, in-progress, completed/claimable, claimed, expired, rejected, and temporarily unavailable states as applicable.
- **TASK-03:** Credit progress only from validated events, and prevent duplicate callbacks or repeated actions from manufacturing completions.
- **TASK-04:** Support both individual daily task rewards and a distinct reward for completing the daily task group where configured.
- **TASK-05:** Let users claim eligible rewards once and show the resulting resource grant.
- **TASK-06:** Easy tasks such as opening/viewing a story require a specified completion verifier, with pending and unsuccessful outcomes.
- **TASK-07:** Maintain a consecutive daily streak; a missed qualifying day resets it. The next successful qualifying day begins a new streak.
- **TASK-08:** Show current day, previous claimed days, future rewards, and next eligibility time. Resolve reset boundaries consistently across platforms.
- **TASK-09:** Increase loyalty progression from qualifying task completions according to a configured mapping; do not grant gameplay/economy advantages through level.

Illustrative seven-day schedule from Figma, not approved reward economics: days 1-6 show 10, 50, 100, 250, 500, and 750 coin rewards; day 7 shows a Standard pack. Final values, the meaning of the displayed quantities, and post-day-7 behavior are Open.

Acceptance criteria: a duplicated verifier callback does not progress a task twice; completion changes the task to claimable; a second claim returns the original grant; a missed qualifying day resets the streak; changing the client timezone cannot gain a second daily reward.

Open: authoritative reset timezone, what qualifies a streak day, login versus manual claim, grace periods, task replacement, reward values, and post-day-7 cycles.

### 9.6 Referrals

Confirmed: invitation rewards and rewards from friends' spending. The design's 10% commission and invitation amounts are not confirmed final rates.

- **REF-01:** Give each eligible user a shareable referral identifier/link that works with supported app entry points.
- **REF-02:** Define attribution, qualifying activity, and who receives each invitation reward.
- **REF-03:** Show attributed friends and their qualification states without exposing their private transaction details.
- **REF-04:** Record invitation rewards separately from spending rewards, with claimable, claimed, pending, or reversed states as appropriate.
- **REF-05:** Calculate a spending reward using the eligible completed spend, configured rate/resource, and reward timing policy.
- **REF-06:** Handle refunded/reversed purchases without preserving an invalid spending reward. Record the correction rather than silently changing history.
- **REF-07:** Show aggregate earned and available amounts, next invitation milestone where configured, and a claim action for eligible grants.
- **REF-08:** Apply an agreed attribution/self-referral/duplicate-account policy and show a useful reason if qualification is rejected.

Acceptance criteria: a qualifying invitation produces one invitation reward; a qualifying settled friend spend produces a separate reward; retrying a claim does not double credit; the referrer cannot infer a friend's full private purchase history from reporting.

Open: qualification event, attribution window, reward schedule, percentage, CHS versus paid-spend eligibility, payout resource, reversal rules, and the meaning of the profile's Connects value.

### 9.7 Profile, Loyalty, and Achievements

- **PROF-01:** Show account identity, avatar, loyalty level, supported wallet summary, inventory estimate, recent achievements, and links to inventory/collections.
- **PROF-02:** Level derives from completed tasks and serves only as a loyalty indicator in the current product.
- **PROF-03:** Show achievement progress, completion, ownership, and applicable rewards independently of the level label.
- **PROF-04:** Sharing follows the user's profile visibility choice and excludes private balances or transaction data unless explicitly included by the user.
- **PROF-05:** Estimated inventory values must identify the price basis and must not imply a guaranteed sale or cash balance.

Acceptance criteria: task completion updates progression once; the same user has the same level across clients; a higher level cannot alter giveaway odds or fees; shared public profiles respect visibility and data choices.

Open: level thresholds, task weighting, achievement catalog, achievement rarity denominator, public-profile contents, and valuation method.

### 9.8 Inventory and Card Packs

Detailed card and pack rules are Deferred; the following interface/ownership requirements support the overall product.

- **INV-01:** List owned cards, unopened packs, eligible gifts, and badges with clear item type and ownership state.
- **INV-02:** Support search and filters based on actual item metadata, including type, collection, and availability where applicable.
- **INV-03:** Item detail shows supported description/artwork, identity, status, and permitted actions such as open, list, transfer, or view collection.
- **INV-04:** Distinguish available, listed/reserved, transferring, pending receipt, and unavailable items. Prevent incompatible simultaneous ownership actions.
- **PACK-01:** Show pack tier, applicable region, price/resource, contents policy, and eligibility before acquisition; pack contents/odds must be specified before paid packs launch.
- **PACK-02:** Support a daily free-pack entitlement if enabled. The design's daily Global Standard pack is Design-derived, not an approved final allowance.
- **PACK-03:** Open a pack through a single recorded operation that consumes the unopened pack and produces its assigned contents exactly once.

Acceptance criteria: a sold item no longer appears as freely owned; an unopened pack cannot be consumed twice; contents remain retrievable if reveal animation fails; a free entitlement cannot be claimed twice in its eligibility period.

Deferred/Open: tiers and rarity names, quantities, odds, variant identity, duplicates, card supply, PWR/back-of-card stats, pack pricing, country selection, free-pack amount/cadence, and gift delivery.

### 9.9 Wall of Cards, Collections, and NFT Badges

Confirmed: completing all collection cards gives a sellable/usable NFT badge.

- **COL-01:** Organize cards into collection groups and individual collections; show required-card ownership and completion count.
- **COL-02:** Specify the exact completion rule, including whether character, variant, rarity, or individual copy identity matters, before evaluating eligibility.
- **COL-03:** Show missing cards and a market destination for eligible available items.
- **COL-04:** A badge claim must verify ownership and eligibility at the time of the operation; a stale screen cannot authorize a claim after required cards are sold.
- **COL-05:** Produce a single claim record and the corresponding NFT badge according to the final consumption/repeat-claim policy.
- **COL-06:** Show badge issuance states and let users recover from failed issuance without creating duplicates.
- **COL-07:** Expose approved badge sell/use/transfer actions. Badge utility must not automatically alter the currently loyalty-only level system.
- **COL-08:** Clearly label reference collection values and category market-cap values; their calculation methods are Open.

Acceptance criteria: an incomplete collection cannot claim; two simultaneous requests cannot produce an unauthorized duplicate badge; issuance status survives app restart; a missing card opens a relevant listing/search; claim and sale races preserve a valid ownership outcome.

Open: required-card identity, burning/locking versus retaining cards, repeat completion, badge supply, chain/standard/custody, utility, external transfer, and valuation method.

### 9.10 Marketplace and Item Fees

Confirmed: users trade items and Chance takes an item-dependent fee.

- **MKT-01:** Browse/search/filter supported saleable items and open item/variant details with clear ownership and listing identity.
- **MKT-02:** Show the listing's gross price, payment asset, applicable fee quote, and resulting net proceeds before seller confirmation.
- **MKT-03:** Use the item-specific fee configuration and show `seller net = gross sale amount - applicable app fee`, plus any separately approved costs.
- **MKT-04:** Persist the accepted fee quote/version with the listing or transaction; handle fee changes under a published quote-expiry policy.
- **MKT-05:** Allow listing only an owned, saleable, unreserved item. Define whether sellers can edit or cancel a live listing.
- **MKT-06:** Purchase confirmation identifies the item/copy, seller/listing, total buyer debit, asset, and fee treatment.
- **MKT-07:** Prevent two buyers from settling ownership of the same unique item. Payment, ownership transfer, and fee allocation must reconcile.
- **MKT-08:** Show submitted, pending, settled, failed, cancelled, and reversed states where supported; pending proceeds remain outside available balance.
- **MKT-09:** Notify the parties of settlement/failure and expose the transaction record.
- **MKT-10:** Prevent stale prices, unavailable items, or insufficient funds from being presented as completed purchases.

Acceptance criteria: the quoted fee corresponds to the selected item; confirmation displays the quoted net; a failed purchase cannot leave a buyer charged without a recoverable delivery outcome; retrying purchase does not buy twice; sold ownership and settled balances agree.

Open: fixed versus percentage fee structure, rate schedule, fee currency, buyer versus seller fee split, settlement timing, refunds, quote validity, cancellation/editing, escrow/custody, item eligibility, price-history sources, and treatment of network fees.

### 9.11 Wallet, Deposits, USDT Withdrawals, and History

Confirmed: balances can be increased; currency withdrawal is USDT only; external wallets are supported. The Figma wallet shows TON, USDT on TON, and Telegram Stars. Integration choices remain Open.

- **WAL-01:** Show supported assets individually with available/pending/reserved quantities; CHS and drawing time remain separate from crypto balances.
- **WAL-02:** A combined fiat estimate includes only its declared assets and price timestamp/source. The current design excludes Stars from the TON+USDT estimate.
- **WAL-03:** Provide approved deposit/funding routes with asset, network, destination, and processing status clearly identified.
- **WAL-04:** Provide currency withdrawal for USDT only. Do not show a TON/Stars/CHS currency withdrawal action.
- **WAL-05:** Validate the USDT destination, supported network, amount, available balance, fees, and net amount before confirmation.
- **WAL-06:** Reserve requested USDT during processing and reconcile completed, failed, or cancelled withdrawals under the provider's actual state.
- **WAL-07:** Link/unlink/manage external wallets using proof of control and the selected custody model; linking a wallet does not itself authorize every asset transfer.
- **WAL-08:** Provide history of purchases, sales, deposits, withdrawals, fees, and applicable reversals; show direction, quantity/asset, status, time, and operation reference.
- **WAL-09:** Transaction details explain pending state and recovery/support options. A blockchain transaction reference is shown only when one actually exists.
- **WAL-10:** Reconcile settlement confirmations to the app records and prevent one external confirmation from crediting multiple deposits.

Acceptance criteria: only USDT is available in currency withdrawal selection; requested funds cannot be spent again while reserved; a failed withdrawal follows the defined release/reversal rule; a pending sale does not increase available balance; records remain consistent after app restart or provider callback retries.

Open: supported networks, custody, funding currencies/routes, Stars support, payment provider, confirmation thresholds, minimum/maximum amounts, withdrawal fees, transaction recovery, and external NFT transfer flow. No automatic TON-to-USDT conversion is assumed.

### 9.12 Promote: Funded Tasks and Giveaways

Confirmed: users create campaigns containing tasks and giveaways, with budgets per component. Creator screens are absent from the supplied design.

- **PROM-01:** Let an eligible creator draft campaign identity, purpose, content/destination, schedule, and task/giveaway components.
- **PROM-02:** Each task specifies action, verifier, reward/resource per accepted completion, completion capacity, deadline, and allocated budget.
- **PROM-03:** Each giveaway specifies its prizes/award count, entry policy, deadline, main-prize selection, separate top-3 rewards if enabled, and budget/funding obligations.
- **PROM-04:** Show a component-level budget breakdown and total required funding before submission. Do not presume tasks and giveaways share a single undifferentiated budget.
- **PROM-05:** Reserve sufficient funding or prizes before activating reward obligations; do not present unfunded rewards as live.
- **PROM-06:** Prevent completion awards from exceeding funded task capacity and prevent reservations from being spent elsewhere.
- **PROM-07:** Provide explicit draft, funding-needed, scheduled, live, paused where allowed, ended, completed, and cancelled states. Approval/review is optional pending policy.
- **PROM-08:** Track funded, committed, spent, and remaining budgets per component, along with verified completion counts and giveaway fulfillment.
- **PROM-09:** Define cancellation/expiry treatment for unspent funds and already-earned participant rewards; a creator cannot remove a participant's earned obligation by deleting a campaign.
- **PROM-10:** Provide a creator summary of results without exposing participant wallet or private spending records.

Proposed budget model: task allocation covers configured reward per accepted completion multiplied by funded completion capacity; giveaway allocation covers prize procurement/reservation and any configured leaderboard rewards; campaign service fees are shown only if separately approved. Reward resource, budget currency, and conversion policy remain Open.

Acceptance criteria: publishing fails clearly when funding is insufficient; a task reaching capacity cannot grant an unfunded next reward; cancelling reconciles residual funds and existing obligations; campaign reporting matches underlying reward/award records.

Open: eligible creators, task types/verifiers, funding assets, allowed campaign combinations, sponsorship placement, minimum budgets, review rules, service fees, unused-budget refunds, and distribution/reporting options.

### 9.13 Notifications

- **NOT-01:** Support giveaway availability/results, drawing eligibility, free-pack availability if enabled, task/reward eligibility, marketplace sale/settlement, wallet operations, and campaign changes.
- **NOT-02:** Every actionable notification links to the relevant current entity/state, including expired or resolved outcomes.
- **NOT-03:** Support unread/read state, mark-all-read, and appropriate filters. Sync read state across clients.
- **NOT-04:** Separate optional reminders from essential transaction/status notices. Honor configured preferences across supported channels.
- **NOT-05:** Prevent repeated provider callbacks from generating duplicate notices for the same event.

Acceptance criteria: marking all as read clears the authoritative unread count; a sale-pending notification cannot imply funds are available; an expired reward opens its resolved state; disabling a reminder stops that optional reminder channel.

### 9.14 Settings, Privacy, and Support

- **SET-01:** Support profile/account details, wallet management, appearance, language, sound, and haptics where the platform provides them.
- **SET-02:** Support notification-category preferences and profile visibility with clearly defined effects.
- **SET-03:** Provide support access from failed reward/transaction states with an operation reference.
- **SET-04:** Provide account/session activity and deletion actions appropriate to the selected account system.
- **SET-05:** Rewrite Telegram-dependent account/security copy for the standalone product; retain Telegram references only for intentionally linked integrations.
- **SET-06:** Confirm account deletion separately and explain effects on balances, inventory, campaigns, and pending transactions before submission.

Acceptance criteria: supported preferences persist across relevant clients; privacy choices affect public views; platform-unavailable controls are omitted or clearly unavailable; destructive account actions cannot be triggered by an ambiguous single tap.

### 9.15 Operator and Reconciliation Capabilities

Proposed operational dependency; not designed in Figma.

- **OPS-01:** Configure reward schedules, fee policies, item catalogs, task verifiers, giveaway rules, and campaign eligibility with change history.
- **OPS-02:** Inspect grant/debit/award/settlement traces and identify unresolved operations.
- **OPS-03:** Reprocess failed operations by their original operation IDs without issuing duplicate value or assets.
- **OPS-04:** Correct records through explicit adjustments/reversals with actor, reason, and affected references.
- **OPS-05:** Control publication/cancellation and fulfillment under permissioned procedures; preserve entry/result history.
- **OPS-06:** Monitor insufficient funding, reward-verification failures, asset-transfer failures, and reconciliation discrepancies.

Acceptance criteria: an operator retry cannot create a second award; a correction remains traceable; private data access is role-restricted; changes to fee configuration do not silently change previously accepted quotes.

## 10. End-to-End User Journeys

| Journey | Main path | Failure/recovery |
|---|---|---|
| First earning and entry | Create/sign in -> see earning entitlement -> draw -> validated score/grant -> open giveaway -> choose allocation -> confirm -> view entry weight | No time offers an eligible task/acquisition path; grant timeout recovers by attempt ID; insufficient CHS prevents allocation |
| Daily return | Open -> resolve missed-day/streak state -> claim eligible daily reward -> complete/claim tasks -> choose next activity | Expired or already-claimed rewards display the current state; reset timezone is consistent |
| Random prize and leaderboard reward | Enter -> deadline closes -> random awards and rankings resolve -> view own outcome -> claim/receive supported award | Fulfillment failures retain award entitlement and recovery status; result processing retries do not redraw a completed result |
| Collection completion | Acquire cards -> inspect missing requirements -> obtain final eligible card -> verify -> claim badge -> issuance completes -> badge enters inventory | Ownership changes invalidate stale eligibility; issuance retry returns existing claim/issuance record |
| Sell and settle | Inventory item -> sale detail -> enter price -> receive item-fee/net quote -> confirm listing -> buyer purchases -> settlement -> funds available | Stale listing, simultaneous buyers, or failed transfer cannot create inconsistent ownership or duplicate proceeds |
| Withdraw USDT | Wallet -> withdraw -> choose valid USDT route/destination -> quote fees/net -> confirm -> reserve funds -> external processing -> completion | Invalid destination/insufficient balance stops before submission; failures expose an actual processing/recovery state |
| Refer | Share link -> registration attribution -> qualifying event -> invitation reward -> later eligible friend spend -> spending reward | Invalid attribution, duplicate qualification, refunds, and pending settlement have explicit outcomes |
| Promote | Draft components -> set task/giveaway budgets -> review funding -> fund -> publish -> participants act -> verify/distribute -> view results -> close/reconcile | Insufficient funding blocks launch; exhausted task capacity stops new obligations; cancellation resolves existing rewards and residual funds |

## 11. States and Invariants

| Entity | Required states | Invariant |
|---|---|---|
| Drawing attempt | Ready, active, submitted, validated/rewarded, invalid, interrupted/expired | One validated attempt produces at most one reward grant |
| Task progress/reward | Available, in progress, verification pending, claimable, claimed, expired/rejected | A completion/claim cannot exceed its defined repeatability |
| Giveaway | Draft, scheduled/live, closed, selecting, results, fulfilling, completed, cancelled | Closed eligible entries and completed results cannot change silently |
| Prize award | Assigned, awaiting fulfillment/claim, processing, delivered, failed/recovery | Each configured award has one traceable entitlement and fulfillment outcome |
| Marketplace listing | Draft, live, reserved, sold, cancelled/expired | A unique item has at most one incompatible active reservation |
| Trade | Submitted, pending, settled, failed, reversed if allowed | Buyer debit, seller credit, fee, and ownership agree |
| Withdrawal | Draft/quoted, confirmed/reserved, processing, completed, failed, reversed/released where valid | Funds cannot be both spendable and committed to a withdrawal |
| Collection badge claim | Eligible, submitted, issuing, issued, failed/recovery | Eligibility, card policy, and badge issuance remain consistent |
| Promotion component | Draft, funded, live, exhausted/ended, completed, cancelled | Committed rewards cannot exceed available funding |

No client-only state may authorize a balance grant, asset transfer, payment, giveaway award, or badge issuance.

## 12. Conceptual Data Model

This is a product-level model, not a prescribed database schema.

| Entity | Important fields/relationships |
|---|---|
| User/account | Stable user ID, profile, account methods, sessions, preferences, visibility, task-derived loyalty progress |
| Resource account | User, resource/asset, network where relevant, available/reserved/pending quantities, precision |
| Ledger operation | Stable operation ID, debit/credit/reservation/release, resource, quantity, cause/entity, status, timestamp, reversal linkage |
| Drawing entitlement/session | User, allotted time, source, consumed/remaining time, start/expiry, consumption policy version |
| Drawing attempt | Session, input reference, validation/scoring version, accuracy, reward, grant reference |
| Task definition/progress | Objective, verifier, eligibility, repeatability, reward, schedule, user progress, completion/claim reference |
| Streak | User, authoritative day key, qualifying/claimed days, current count, reward-cycle configuration |
| Giveaway/prize | Creator/campaign, rules, deadline, funding, prize awards, leaderboard reward configuration |
| Giveaway allocation/result | User, CHS debit, converted weight, acceptance time; frozen pool, selection/ranking data, award references |
| Catalog item/owned item | Type, collection/variant metadata, copy ID if applicable, owner, eligibility, reservation/transfer state |
| Collection/badge claim | Required-item rule, ownership eligibility, claim policy/version, issuance ID, resulting badge |
| Listing/fee quote/trade | Owned item, seller, gross price, asset, quote/version, net, buyer, payment/ownership/settlement references |
| Wallet connection/transfer | User, provider/network/address, control proof, custody model; deposit/withdrawal/asset-transfer status and references |
| Referral attribution/reward | Inviter, referred user, attribution event, qualification, eligible spend, reward policy, grant/reversal |
| Campaign/component/budget | Creator, content, task/giveaway components, funding asset, allocated/committed/spent/remaining budgets, lifecycle |
| Notification | User, event/entity, category, content, delivery/read state, deduplication key |
| Configuration/audit event | Policy version, effective scope/time, actor, change reason, affected operations |

Money/resource quantities must use explicit precision and units. Estimated fiat value is a derived display field rather than an authoritative available balance.

## 13. Integrations and Service Boundaries

| Capability | Required contract | Decision state |
|---|---|---|
| Account identity | Independent account access and cross-client identity | Provider/method Open |
| Reward validation | Validated drawing scores, task events, and idempotent grants | Algorithms/verifiers Open |
| Giveaway selection | Frozen weighted pool, ranking, separate award streams, traceable results | Detailed selection/tie policies Open |
| Payments/wallet | Supported deposits, USDT withdrawals, quote/status/reconciliation | Provider/network/custody Open |
| NFT issuance/ownership | Collection claim to badge issuance, ownership status, sale/use/transfer | Chain/standard/transfer eligibility Open |
| Telegram-related assets | Gift delivery and Stars if retained in standalone app | Optional integration decision Open |
| Campaign delivery | Funded task visibility, verifier callbacks, giveaway publication/results | Placement and task formats Open |
| Notifications | In-app and approved external-channel event delivery | External channels Open |
| Future games | Distinct entitlement, input, result, payout, and lifecycle contract per game | Deferred |

Use a shared account/resource ledger while keeping each game's actual rules and settlement logic independently specified. Do not treat an unimplemented game as a variant of Draw a Chance.

## 14. Design, Accessibility, and Multiplatform Behavior

### 14.1 Existing Design System

Design-derived foundations: Chance brand green `#1CB847`, green-tinted neutrals, dark mode as primary, translucent glass surfaces, Manrope as the intended interface family, and illustrative card/game/prize assets.

The Figma file contains 348 variables across foundational, semantic, and contextual collections, including dark/light modes. The contextual layer covers app surfaces, glass cards, buttons, inputs, CHS display, navigation, sheets, and reward/result states. Token documentation and actual screens contain some mismatches; precedence is Open.

Reuse the Chance design system rather than introducing a new visual direction. Keep card artwork typography distinct from interface typography where intentionally part of the asset.

### 14.2 Experience Requirements

- Preserve resource units, price, fees, entry weight, ownership status, and primary action hierarchy across all clients.
- Adapt the mobile navigation into an appropriate larger-screen arrangement; maintain the same destinations and object relationships.
- Keep drawing input stable when the viewport, input method, or device density changes.
- Make touch targets at least the design-system minimum of 44px or the platform's stronger convention.
- Provide visible focus, accessible names for icons, proper form labels, validation feedback, and keyboard access for non-drawing workflows.
- Never rely only on color to distinguish won/lost, available/pending, completed/claimed, or selected states.
- Honor reduced-motion preferences; pack reveals, card flips, and result animations must not block access to the recorded outcome.
- Support text growth without hiding amounts, fee explanations, deadlines, or actions.
- Define locale behavior for decimals, timestamps, and currencies, and implement RTL if approved languages require it.
- Implement empty, loading, error, disconnected, partial-data, stale-data, unavailable, and permission-restricted views.

### 14.3 Required New Designs

The current file needs complementary screens for standalone authentication/recovery, giveaway discovery and allocation confirmation, circle gameplay/results, task verification outcomes, pack opening, badge issuance, purchase confirmation, listing management, wallet connection, deposit/USDT withdrawal, Promote creation/reporting, and transaction recovery. These are product requirements, not existing completed designs.

## 15. Reliability and Nonfunctional Requirements

### 15.1 Required Invariants

- Balances and ownership remain correct under concurrent requests, retries, app termination, and delayed integration callbacks.
- Every valuable operation has a stable identity, status, and recoverable outcome.
- Authoritative time determines entitlement, deadline, and reset behavior; client clock changes do not create additional rewards.
- Sensitive account/financial/ownership actions enforce account authorization and service permissions.
- User-facing status matches recorded reality; a submitted transaction is not labeled settled prematurely.
- Failed asynchronous operations remain observable and recoverable by user or support.

### 15.2 Proposed Performance Targets

These are engineering starting targets to validate against selected platforms/providers, not approved service promises.

| Area | Proposed target |
|---|---|
| App home usability | Core content usable within 2.5 seconds at p95 on the agreed reference device/network |
| Drawing input | Visually responsive input targeting 60fps on supported reference devices |
| Internal action feedback | Acknowledge a grant/claim/allocation request within 2 seconds at p95, or show explicit processing state |
| Transaction finality | Use provider/network-confirmed status; do not impose an invented instant-settlement target |
| Media | Progressive asset loading and stable placeholders without layout shifts in key controls |
| Recovery | A restarted app can retrieve pending operations and final results by stable IDs |

Capacity, uptime, storage/retention, and notification-delivery targets must be agreed after release scope and providers are chosen.

### 15.3 Product and Delivery Risks

| ID | Risk | Required response | Evidence of resolution |
|---|---|---|---|
| R-01 | Drawing/time grants create more CHS than the intended economy can support | Agree issuance/time policies; monitor grants and spending; validate scoring and entitlement consumption | Approved configuration and reconciled pilot issuance |
| R-02 | Concurrent actions or callback retries duplicate value or ownership | Use stable operation IDs, atomic reservations, and recoverable settlement | Concurrent-spend, duplicate-claim, and double-purchase scenarios pass |
| R-03 | Users confuse leaderboard position with guaranteed random-prize eligibility | Explain both award streams and show their outcomes separately | Usability review and independent award records |
| R-04 | A funded campaign promises more rewards than its budget supports | Reserve component budgets and stop accepting unfunded completions | Exhausted-budget and cancellation scenarios reconcile |
| R-05 | External settlement or NFT issuance fails after an internal action | Persist pending status, integration references, retry/recovery, and reconciliation | Interrupted-transfer and delayed-callback recovery is demonstrated |
| R-06 | Telegram-specific designs block standalone use | Replace account-dependent copy/flows and decide optional integrations explicitly | First-use journey succeeds without Telegram |
| R-07 | Unspecified card/fee/collection rules are implemented as accidental defaults | Resolve module-specific Open decisions before enabling affected features | Approved policy versions linked to the implemented behavior |
| R-08 | Unverifiable promotional activity rewards engagement that did not occur | Define completion evidence and pending/rejected verifier states | Supported verifier acceptance/rejection scenarios pass |

## 16. Analytics and Experimentation

Track the following event families with stable entity/operation IDs and policy versions where needed. Do not include private keys, wallet secrets, raw credentials, or unnecessary sensitive user data.

| Event family | Suggested events | Key properties |
|---|---|---|
| Activation | account_created, first_earning_completed, first_giveaway_entered | Platform, source, elapsed activation time |
| Drawing | drawing_session_started, drawing_attempt_submitted, drawing_validated, drawing_reward_granted, drawing_time_exhausted | Session/attempt ID, scoring version, accuracy, reward, consumed time |
| Giveaways | giveaway_viewed, allocation_confirmed, allocation_failed, giveaway_closed, prize_awarded, leaderboard_reward_awarded, prize_fulfilled | Giveaway ID, weight, award type, rank if relevant, operation ID |
| Tasks/streak | task_started, task_verified, task_claimed, task_rejected, streak_claimed, streak_reset | Task/day key, resource/reward, verifier version, reset reason |
| Collecting | pack_acquired, pack_opened, collection_eligible, badge_claimed, badge_issued | Item/collection/claim IDs, issuance status |
| Marketplace | listing_created, purchase_confirmed, trade_settled, trade_failed, listing_cancelled | Listing/item/trade ID, asset, gross, fee quote, net, status |
| Wallet | deposit_detected, deposit_credited, withdrawal_submitted, withdrawal_completed, withdrawal_failed | Asset/network, amount, fee, status, operation ID |
| Referral | referral_attributed, invitation_qualified, referral_reward_claimed, spending_reward_recorded, referral_reward_reversed | Attribution/reward ID, policy version, reward resource |
| Promote | campaign_drafted, campaign_funded, campaign_published, component_exhausted, campaign_completed, campaign_cancelled | Campaign/component IDs, allocated/committed/spent budget |
| Experience | notification_opened, preference_updated, actionable_error_shown | Entity/category, platform, error class |

Experiments affecting rewards, fees, odds, or eligibility must preserve the policy accepted for an existing operation; experiments must not silently alter funded campaign obligations or closed giveaway pools.

## 17. Acceptance and Release Gates

### 17.1 Core Acceptance Scenarios

1. A new standalone account can complete a drawing action, receive the correct CHS reward, and allocate available CHS to a live giveaway.
2. A validated 50% circle grants exactly 0.50 CHS under the approved precision policy.
3. Drawing time cannot be reused by parallel sessions beyond its available entitlement.
4. Giveaway entry debits and weights reconcile; late or duplicate requests do not create invalid entries.
5. Main random awards and top-3 leaderboard awards remain independent and traceable.
6. A missed qualifying day resets the streak consistently across platforms.
7. Task, invitation, and friend-spending grants cannot be duplicated by repeated claims/callbacks.
8. Loyalty level increases from tasks without providing hidden economic or gameplay advantages.
9. Marketplace fee quotes vary by the actual item configuration and match confirmed net proceeds.
10. A unique item cannot be sold to two buyers; balances, fee, and ownership reconcile after settlement.
11. Pending sales do not become available balance early; currency withdrawals offer USDT only.
12. Collection eligibility is checked at claim time and issuance retries cannot create unauthorized duplicate badges.
13. A creator cannot publish unfunded reward obligations or distribute more than a component's funded capacity.
14. App interruption, cross-client activity, and delayed provider responses leave recoverable operation states.

### 17.2 Launch Decisions

Launch only the modules whose necessary Open decisions, integration contracts, missing screens, and acceptance scenarios are resolved. Deferred games and unapproved paid-pack mechanics do not block the core participation pilot when excluded from its enabled scope.

For each enabled module: define configuration values, review required UX states, validate its acceptance criteria, exercise one failure/retry path, confirm the operator recovery route, and ensure analytics distinguishes attempts from completed value transfers.

No fixed launch date, final platform list, or approved release scope has been provided.

## 18. Open Decision Register

| ID | Decision | Affected scope | Needed by | Proposed owner |
|---|---|---|---|---|
| O-01 | Exact platforms and standalone account methods | Account/app shell | Platform implementation | Product + engineering |
| O-02 | Current CHS purchase/transfer rules and future token interpretation | Economy | Paid currency features; future token planning | Product |
| O-03 | Drawing scoring method, precision, time consumption, free allowance, and exhausted-time boundary | Draw a Chance | Earning pilot | Product + engineering |
| O-04 | CHS-to-entry conversion, allocation limits/editing, winner uniqueness, ranking, ties, cancellations, and fulfillment | Giveaways | First live giveaway | Product + operations |
| O-05 | Reset timezone, qualifying streak action, final daily reward schedule, post-day-7 cycle | Tasks/streak | Daily rewards launch | Product |
| O-06 | Task types, verifiers, repeatability, and rejected/pending outcomes | Tasks + Promote | Task/campaign launch | Product + engineering |
| O-07 | Invitation qualification, attribution, schedules, spending commission, reward resource, and reversals | Referrals | Referral launch | Product |
| O-08 | Level thresholds/weights and achievement catalog | Profile/tasks | Progression launch | Product |
| O-09 | Pack quantities/odds, free-pack policy, card identity/rarity/stat rules | Collectibles | Pack/card feature phase; currently Deferred | Product |
| O-10 | Collection completion identity, card retention/consumption, repeat claims, badge utility, chain/custody/transfer | Collections/NFTs | Badge launch | Product + engineering |
| O-11 | Item-specific fee schedule, calculation, currency, quote validity, listing editing/cancellation, settlement/refunds | Marketplace | Commerce launch | Product + engineering |
| O-12 | Custody, networks, deposit/funding assets, USDT withdrawal limits/fees/provider, external NFT transfer | Wallet | Financial/asset integrations | Product + engineering |
| O-13 | Creator eligibility, budget assets, campaign fees, cancellation/refunds, publication/review, and placements | Promote | Campaign launch | Product + operations |
| O-14 | Token documentation versus screen precedence; light-mode timing; languages/RTL | Design/platforms | UI implementation | Product + design |
| O-15 | Telegram gifts and Stars retained as optional integrations or removed | Wallet/inventory/payments | Integration scope approval | Product |
| O-16 | Meaning of Connects, inventory/collection valuation, market-cap calculation, price history | Profile/market/collections | Associated displays launch | Product |
| O-17 | Account deletion handling, session/support flows, visibility and sharing boundaries | Account/settings | Public account release | Product + engineering |
| O-18 | Pilot metrics, performance targets, release scope and sequencing | Delivery | Pilot readiness | Product + engineering |

Open decisions are localized: resolve them when enabling the affected module, rather than inventing values or delaying unrelated defined work.

## 19. Design Traceability

All links below reference the reviewed Chance V2.0 file. Screens are mobile frames approximately 414px wide; their heights vary and some show cropped/scrolling content.

| Screen/overlay | Figma node | PRD coverage |
|---|---|---|
| Home | [27:3](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=27-3) | HOME, DRAW, GIV, REF |
| Toss a coin / giveaway detail | [161:1165](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=161-1165) | GIV, ECO, prize/leaderboard separation |
| Tasks | [164:2044](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=164-2044) | TASK, DRAW entitlements, loyalty |
| Play and win | [169:3547](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=169-3547) | DRAW, resource distinctions, Deferred games |
| Profile and inventory | [172:4663](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=172-4663) | PROF, INV, WAL, REF |
| Achievements | [176:4502](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=176-4502) | PROF, TASK |
| Wall of Cards groups | [179:4056](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=179-4056) | COL, valuation decisions |
| Collection detail | [179:4329](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=179-4329) | COL, MKT |
| Market | [181:7070](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=181-7070) | MKT, PACK, INV |
| Trading-card list | [182:9229](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=182-9229) | MKT, item identity/search |
| Card purchase detail | [182:10316](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=182-10316) | MKT, price/payment confirmation |
| Card packs | [182:8193](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=182-8193) | PACK, Deferred contents/odds |
| Referral | [186:4323](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=186-4323) | REF |
| Wallet | [189:14372](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=189-14372) | WAL, ECO |
| Transactions | [189:14695](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=189-14695) | WAL, MKT settlement/history |
| Notifications | [189:15210](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=189-15210) | NOT |
| Settings | [189:15524](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=189-15524) | SET, ACC, platform-copy corrections |
| Daily-streak overlay | [164:5691](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=164-5691) | TASK |
| Inventory-card detail overlay | [181:5356](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=181-5356) | INV, COL, MKT |
| Confirm-sell overlay | [181:6972](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=181-6972) | MKT fees, net proceeds, quote |
| Navigation menu overlay | [185:4066](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=185-4066) | App IA, WAL, NOT, INV, COL, REF, TASK, PROM, SET |
| Icon library | [38:701](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=38-701) | Navigation, controls, accessible labels |
| Token documentation | [181:5707](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Chance-V2.0?node-id=181-5707) | Design system, themes, spacing, typography, surfaces |

Three different overlays are named Popup-daylyStreak in the file; their actual contents are the daily streak, card detail, and sell confirmation. This PRD uses their functional names.

## 20. Change Record

| Version | Date | Change |
|---|---|---|
| 1.0 | 12 October 2026 | Consolidated full product requirements from the reviewed designs, owner clarifications, and earlier product definition; recorded missing designs and unresolved operating rules. |
