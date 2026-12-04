# Pricing, funding and quantity
## Observed UI, not approved rate card
Define Proof shows review +150; single screenshot +100; multiple screenshot +100; phone/browser/session/Yes-No/explanation/link +50 each. Per-task total is 510 in the mockup.
The displayed selection and listed increments do not establish a formula yielding 510. Do not fabricate a hidden base fee, multiplier or tax.
Review is mandatory operationally; the UI's optional-looking selector cannot disable it.

Budget frame shows budget 10,000, wallet balance 1,450, per-task 510, payable $23.12, quantity ~125, and a 1,000 minimum. All are OBSERVED samples pending economic confirmation.

## Quantities require named units
Define independently:
- netWorkerReward: reward currency credited per accepted result;
- reviewCharge: operational charge and whether per submitted or per accepted result;
- perResultCampaignCost: total obligation per accepted result;
- rewardPool: amount reserved for worker rewards;
- promoterFee: separately disclosed charge;
- fundingCurrency and payableAmount: actual checkout currency/charge;
- walletContribution: explicitly applied balance;
- acceptedResultTarget: integer quantity purchased;
- residualBudget: unallocated remainder.

These may not be interchangeable. Resolve whether the “Each task budget” and worker +510 are intentionally equal.
Conditional questions should not alter a promised worker reward after the job starts; if pricing depends on optional outcomes, settle and disclose that rule before reservation.

## Conditional formula, not a production rule
Only if B is entirely available for per-result cost C in the same currency, with no separate deductions:
N = floor(B / C); remainder = B - N*C.
With B=10,000 and C=510: N=19, remainder=310.
If wallet contribution 1,450 is additionally applied under that same assumption: B=11,450, N=22, remainder=230.
Neither interpretation gives 125. Keep a reconciliation test; don't hardcode either interpretation as the product policy.
“Approximate tasks” must not conceal overselling: funded capacity is an integer backed by actual obligations.

## Server quote
Proposed quote includes quoteId, draftVersion, catalogVersion, currency units/precision, selected priced options, net reward, review charge, fees, wallet contribution, total due, capacity, remainder, expiresAt.
Requote when proof options, budget, quantity or pricing policy changes. Use exact currency arithmetic, not binary floating point. Require an explicit quote acceptance boundary. Final payment confirmation is server-authoritative, not a browser redirect.

## Allocation invariant
Within one campaign budget unit:
funded = available + reserved + spent + returned (with separately tracked fees excluded or explicitly included by contract).
Never sum USD and $CHANCE. An advertiser funding quote must not imply worker cash convertibility.
Reserve obligations before permitting work. Keep reserved funds through review/correction/appeal where a reward may still be owed. Ending releases only available/uncommitted funds under policy.
Retried callbacks cannot duplicate top-ups. Retried refunds cannot return reserved or already returned funds.

Block launch configuration until D-01/D-02/D-10 decisions are resolved. UI fixtures may illustrate values with explicit sample labels.
