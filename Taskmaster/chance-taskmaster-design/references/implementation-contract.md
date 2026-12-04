# Proposed implementation contract
No production API or schema has been audited. The following describes responsibilities and semantic operations, not existing endpoints.

## Entities
Campaign: owner, mutable draft, published version reference, lifecycle dimensions, budget account, delivery counters.
CampaignVersion: immutable job/instructions/criteria/eligibility/proof schema, time policy, net reward, quote/catalog references and moderation decision.
Reservation: worker, campaign/version, start/deadline, capacity/funds hold and lifecycle.
Submission: reservation, immutable revision references, review state, receipt time.
EvidenceAsset: owner, field, upload/validation state, private asset metadata.
ReviewDecision: reviewer, criteria version, affected field IDs, reason, decision time.
Appeal: submission/decision, worker reason, deadline, independent reviewer and outcome.
Quote/Payment: units, totals, accepted version, expiry, provider reference, idempotency record.
RewardGrant/PointsEvent/SeasonAward: separate exactly-once economic outcomes.
“Exactly once” is a domain invariant implemented with idempotency and reconciliation, not an assumption about message transport.

## Semantic operations
- Fetch catalogs/config and draft; save draft with revision check.
- Quote draft configuration; confirm accepted quote; query payment status.
- Submit funded campaign for moderation; publish only with confirmed funding and approval.
- List eligible tasks with availability reason; fetch versioned task detail.
- Reserve atomically with account unlock, eligibility, capacity and funding checks.
- Save proof draft; initialize/finalize uploads; submit using an idempotency key.
- Fetch status/feedback; submit correction revision; appeal within policy.
- Claim reward if enabled; query reward/points status.
- Fetch promoter delivery/budget/results with ownership checks.
- Pause/resume, top up, duplicate, end and report concern with correct authorization.

## Response facts clients need
Stable IDs, authoritative status, allowedActions and reasons, serverNow and deadline, immutable version ID, reward currency/amount, points outcome, review/correction/appeal expectations, receipt/reference and retry guidance.
Do not make clients infer allowed action from translated text or button color. Reject stale version edits with a recoverable conflict response.

## Concurrency and failure
Use idempotency per logical payment/claim/submission, not a fresh key for every retry. Keys are scoped to authenticated actor and operation.
Reservation must not oversubscribe final capacity or funds. Provider callbacks are reconciled against accepted quote and payment identity. Use durable event publication/outbox or equivalent transactional handoff so a crash between credit and points is recoverable.
Separate approved, claimable, processing and credited read models; eventual projection delay does not create a new earning opportunity.
Design reward/point uniqueness constraints around business source IDs. Corrections are revisions, not second paid jobs.

## Integration questions
Map $CHANCE vs project CHS; identify existing ledger precision, account task-completion source, payment providers, file storage, moderation permissions and season engine. Avoid inventing framework names, endpoint URLs or database migrations without reading the actual repositories.
