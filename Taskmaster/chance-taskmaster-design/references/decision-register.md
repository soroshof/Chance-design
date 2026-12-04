# Decision register
Open decisions block dependent production behavior, not unrelated design or implementation scaffolding.

| ID | Topic | Evidence / question | Owner |
| --- | --- | --- | --- |
| D-01 | Proof pricing | Are +150/+100/+50 fees, reward increments or total per-result costs? What produces 510? Catalog version, rounding, conditional field pricing? | Product/economy |
| D-02 | Budget meaning | Reward pool or total cost? Wallet applied or merely displayed? Quantity formula, residual amount, minimum 1000, quote currency/expiry? | Product/payments |
| D-03 | Claim | Latest Done/Claim/Claimed vs earlier automatic credit flow. Manual credit trigger or acknowledgment? Claim expiry and season attribution? | Product/ledger |
| D-04 | Failure deductions | Latest expiry -20 observed. Confirm expiry boundary/grace, release, rejection, missed correction, appeal loss, reversal and negative floor. | Product/operations |
| D-05 | Image count | Earlier proposal max3; current promoter multiple-image option says up to5. Limits per field/submission, count pricing and step mapping? | Product/engineering |
| D-06 | Screenshot selection | Single and multiple options both selected in final design. Exclusive modes, additive fields or duplicate charging? | Product/design |
| D-07 | Mandatory review | Review shown as unchecked selectable priced option but management review is required at launch. Make it fixed/included or explicitly amend product scope. | Product |
| D-08 | Season policy | Length, timezone, cap, ties, late credit, penalties, initial/imported scores. 1154 sample incompatible with only +10/-20 from zero. | Product |
| D-09 | Prizes | Funded pool, type, tiers, finalization and delivery. Task Masters does not inherit giveaway top-3 automatically. | Product/budget owner |
| D-10 | Settlement | Refund/credit method, timing, fees, moderation rejection, end with liabilities, unclaimed rewards. | Product/payments |
| D-11 | Deadlines | 5-min effort, 15-min requirement and 29:48 countdown coexist as examples. Define completion, correction, appeal and review policy by version. | Product/operations |
| D-12 | Missing fields/states | Dates/completion window/net reward controls and management/detail states absent/incomplete in final builder. Template defaults must be disclosed before acceptance/funding. | Product/design |
| D-13 | Currency identity | Global documents say CHS; Task Masters says $CHANCE. Same ledger unit or different? | Product/backend |
| D-14 | Evidence policy | Retention/deletion, export, private access and upload validation. | Product/engineering |
| D-15 | Self-participation | May a campaign owner complete their own job? Account can hold both roles, but this is not an answer. | Product |
| D-16 | Unlock counting | Which normal-task types qualify; effect of reversal/fraud on the completed count? Prior completions count. | Product/backend |

## Known design inconsistencies
- Budget 10,000 / per-task510 ≠ ~125; conditional math is documented in pricing-and-funding.
- Failed-payment screen says campaign will list after review. Correct messaging and lifecycle.
- Submission footer says Accept and start. Use submission action, do not reserve again.
- Fresh Draft card shows progress; use actual delivery only for a previously live version, otherwise no delivered count.
- Selecting no management review must not bypass V1 reviewer.
- Generic placeholders repeated in browser/session fields should use field-specific examples.
- Final promoter total reward differs from worker sample; previews must derive from selected campaign, never copy stale +500.
- Mock prototype links and literal labels are evidence of UI intent, not payment or moderation authority.

## Decision update format
Record ID, decision, owner, effective version/date, affected references, migration behavior for started tasks, and verification examples. Preserve historical source evidence. Once resolved, change affected references and fixtures together; do not erase unresolved entries without a decision.
