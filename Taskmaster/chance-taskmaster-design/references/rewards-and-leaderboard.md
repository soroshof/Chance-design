# Rewards, points and seasons
CONFIRMED: reward in $CHANCE; +10 points on eligible approved-and-credited completion; -20 for qualifying failure; ranking by points; seasonal prizes.
OBSERVED: latest worker cards show Claim and Claimed. Expired task example shows -20. Leaderboard values 1154/1054 are examples; these are not multiples of 10 and cannot be generated from only the confirmed +10/-20 events starting at zero. Resolve imported/initial points or replace sample data for testing.

## Separate records
Task reward grant references reservation/submission, worker, amount and credit status.
Points ledger references its source event and season policy version.
Seasonal award references finalized season/rank/prize and delivery state.
Never pay a points number into the reward balance or count seasonal bonus credits as another task completion.

## Claim policy
Proposed manual-claim interpretation: Chance approval makes reward claimable; Claim initiates one idempotent credit; successful credit yields Claimed and +10 points. Another possible interpretation is auto-credit with receipt acknowledgment. Product must choose; the visual Claim action alone does not prove accounting behavior.
Define claim expiry/auto-claim if any, season assignment at cutoff, and recovery after interrupted claim. Do not hide pending liabilities in a closed campaign.

## Failure policy
Expiry is depicted as penalized; confirm timing, grace, and server acceptance boundary. Decide release, rejected proof, missed correction, and lost appeal separately. Apply one penalty per qualifying failure; losing an appeal must not accidentally deduct a second -20 for the same event.
Define penalty reversal if appeal succeeds, whether points may be negative, and whether deductions apply to seasonal score, lifetime XP or both.
Valid documented task failures and management delays are not worker failures.

## Proposed earlier rules
Weekly season, daily cap suggested at 20 completions, next-season attribution for late credit, 48h finalization and earliest-final-score tie break remain proposals. Final design's 19-day countdown does not confirm a 20-day/monthly season.
Freeze scoring rules for a season; publish dates, timezone, cap and tie break before participation. Jobs above any cap still receive normal task rewards.
Provisional rank and projected prize must remain distinct from finalized award. Prizes, tier count, funding and delivery mechanics are open; do not assume top-3 from the separate general Chance giveaway leaderboard.
