# Acceptance scenarios
These are behavior-oriented acceptance tests for future implementation, not claims that tests have run.

| Scenario | Expected result |
| --- | --- |
| Worker has 9 historic normal completions | Browse/read works; acceptance blocked with 9/10 progress |
| Worker reaches 10 on another client | Server unlocks on refresh; same account, no points purchase |
| View task/open link without accepting | No reservation, timer or credit |
| Two workers take the last place | One confirmed reservation and hold; loser gets unavailable, no penalty |
| Worker returns after leaving | Same version/deadline/draft and successful uploads |
| Promoter edits proof after start | Existing worker sees original proof and reward |
| Form contains only result link | No forced screenshot/report |
| worked=no | Explanation visible and required; unchanged unrelated answers retained |
| worked=yes after no | Hidden explanation does not block; payload follows chosen hidden-data policy |
| Required image uploading | Submission blocked with reason |
| One file fails | Retry only that file; preserve text and other uploads |
| Duplicate submit / uncertain network response | One logical submission, same receipt, no double earning |
| Submission meets deadline but review is slow | Under review; no reservation-expiry failure |
| Real signup bug documented under accepting criteria | Eligible for approval/reward |
| Reviewer requests clearer screenshot | Only affected proof changes; original criteria remain |
| Promoter opens submission | Read-only evidence; cannot approve/reject/correct |
| Appeal pending | State and deadline findable; no duplicate failure penalty |
| Approved, reward not credited | No confirmed +10 or Claimed state |
| Claim retry/double-click | Same credit record, one points event |
| Credit succeeds but points worker crashes | Reconciliation creates one missing points event, no second credit |
| Quotes/options changed | Old quote cannot authorize changed obligations |
| B=10000,C=510 under fee-free same-unit assumption | 19 tasks, 310 remainder; never125 |
| Payment success redirect without server confirmation | Payment pending, campaign not live |
| Payment confirmed, moderation pending | Not available to workers |
| Payment failed | Retry/recovery; no publishing assurance |
| Pause with work outstanding | New starts blocked; old work and reserved funds remain |
| End with review outstanding | Only uncommitted funds releasable |
| Repeat top-up/payment callback | Applied once |
| Unauthorized evidence ID | Access denied without leaking evidence |
| Reserved target all taken but not reviewed | Campaign not marked completed |
| Season cutoff / ties / cap | Evaluate chosen versioned policy; don't use unconfirmed defaults |
| 360px + long translation + keyboard | No hidden submit/error; URL/code remains readable in RTL |

Design QA: exact source typefaces; reusable instances; real form labels; semantic status names; no full-UI image flattening; proof selection state beyond color; accessible disabled reasons; desktop/webview behavior documented.
Dependency checks before production: D-01/02 economy; D-03 claim; D-04 penalties; D-05/06 proof limits; D-08/09 seasons; D-10 settlement.
