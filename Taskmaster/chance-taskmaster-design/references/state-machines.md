# State machines and invariants
Status names below are proposed service vocabulary. UI grouping may differ, but transitions cannot lose distinctions.

## Campaign
Draft → payment_pending → funded_awaiting_review → active.
payment_pending → failed / cancelled / expired → renewed checkout.
funded_awaiting_review → changes_requested → awaiting_review; or rejected.
active ↔ paused; active/paused → ending → closed.
active → completed only when accepted target and all financial/review obligations are resolved.
Payment and moderation are separate state dimensions: a single “pending” flag is insufficient.

Reservations allowed only if funding is confirmed, campaign version approved, campaign accepting starts, capacity and budget available, worker unlocked and eligible.
Pause/end must not invalidate active reservations or pending submissions.
No places available and budget unavailable are availability reasons, not completed delivery.

## Reservation / submission
Not started → reserved → submitted_under_review.
reserved → released / expired (policy governs restart and penalties).
submitted_under_review → needs_correction → resubmitted_under_review.
submitted_under_review → rejected → appeal_pending → rejection_final / approved.
submitted_under_review → approved.
Correction timeout is a policy decision; never infer an automatic rejection from a generic deadline.
Review overdue stays under review with delay metadata and escalation.

One logical submission per reservation can have multiple immutable revisions. A network retry is not a revision; an intentional correction is. Original accepted task version remains the review basis.

## Reward and points
Approved → claimable (if explicit claim policy) → credit_processing → credited.
Alternative auto-credit policy would skip claimable; this is not currently resolved. Never run both paths as independent grants.
approved + credited → +10 points event once.
qualifying failure → -20 points event once; trigger, timing, reversal, seasonal attribution and floor are open.
Claimed UI maps to confirmed credit, not merely a pressed button.
Leaderboard award: provisional → finalizing → finalized → processing → awarded; separate from task reward.

## Concurrent operations
- Atomically reserve capacity and reward obligation with the worker/version reference.
- Submission-vs-expiry race needs one authoritative server ordering; accept-before-deadline must not later expire because review is slow.
- Quote change invalidates old checkout; confirmed payment reconciles against its own quote.
- Pause/edit/end concurrent with accept uses a transaction/version check.
- Payment callbacks, claim retries and review retries are idempotent.
- Terminal decisions preserve audit history; reversals are explicit compensating events, never silent ledger deletion.
