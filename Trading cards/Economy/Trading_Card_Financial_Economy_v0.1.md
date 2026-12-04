# Trading Card Financial Economy

Version 0.1  
Date 24 October 2026  
Product Chance  
Decision status Proposed launch model

## 1 Recommended financial structure

Keep the stated pack prices, instant-sale prices, listing floors and grade bonuses. Fund every card's maximum system redemption obligation when it is issued. Reward loyalty through a separate funded completion credit rather than an inflated cash value that anyone can obtain by buying ten cards.

The proposed base badge payouts are $1 for ten Common cards, $6 for ten Rare cards, $15 for ten Elite cards and $40 for ten Unique cards. A qualified loyal collector can add a funded $1 completion credit to a badge. Mixed-grade collections use the sum of the submitted cards' instant-sale values, without a matching-grade multiplier.

This produces positive expected paid-pack contribution under the cost assumptions below, including the full possible grade-badge obligation. It does not guarantee company profit: actual payment costs, taxes, fixed expenses, acquisition spending, fraud and reward issuance still determine the result. Existing customer obligations must be payable even if new pack sales stop.

The user supplied the fixed commercial rules in section 2. All other amounts, probabilities, fees, eligibility thresholds and controls in this document are proposed settings for review, not previously approved product rules.

## 2 Fixed commercial rules

### Cards and selling

| Grade | Instant sale to system | Minimum marketplace listing | Matching grade multiplier |
|---|---:|---:|---:|
| Common | $0.10 | $0.50 | 1.00 |
| Rare | $0.50 | $1.00 | 1.20 |
| Elite | $1.00 | $2.00 | 1.50 |
| Unique | $2.00 | $4.00 | 2.00 |

Instant-sale value is the same for every character and artwork variant of a grade. PWR does not change cash values. Listing floors are enforced server-side and are not a promise that a buyer will pay that price.

### Packs

| Pack | Price | Card count | Eligible grades | Hard limit |
|---|---:|---:|---|---|
| Standard | $0.90 | 1 | Common and Rare | One card total |
| Special | $3.90 | 3 | Rare and Elite | At most one Elite |
| Exclusive | $5.90 | 3 | Elite and Unique | At most one Unique |

### Collection requirements

A collection consumes exactly one card for each of the ten characters in the same eligible collection family, such as Events League Halloween. Grades and artwork variants may be mixed. Ten copies of one character are not a complete collection.

The ten cards are permanently consumed in exchange for one uniquely identified badge. The user may keep the badge or sell it instantly to the system. Keeping it does not reduce the system's obligation. Further complete sets can create further badges; previously consumed cards can never be used again.

The badge receives a unique copy identifier even if another user submits an identical combination. The existing eight-digit card code identifies a design and grade; every issued card also needs a separate immutable copy ID.

## 3 Badge values and collection calculation

### Formula

For each submitted card, use its fixed instant-sale value as its cash contribution.

    Base sum = sum of the ten card contributions
    Grade multiplier = 1 unless all ten cards have the same grade
    Base badge value = Base sum × Grade multiplier
    Final badge value = Base badge value + applied loyalty credit

Apply the multiplier once to the base sum. Apply loyalty credit afterward; do not multiply it. There is no additional artwork-variant multiplier and no bonus based on the average grade or the highest card in a mixed collection.

### Complete matching grade collections

| Ten cards submitted | Sum before multiplier | Multiplier | Base badge value | With one eligible $1 credit |
|---|---:|---:|---:|---:|
| All Common | $1.00 | 1.00 | $1.00 | $2.00 |
| All Rare | $5.00 | 1.20 | $6.00 | $7.00 |
| All Elite | $10.00 | 1.50 | $15.00 | $16.00 |
| All Unique | $20.00 | 2.00 | $40.00 | $41.00 |

### Mixed examples

| Submitted characters with these grades | Base badge value | With eligible credit |
|---|---:|---:|
| 9 Common and 1 Rare | $1.40 | $2.40 |
| 8 Common and 2 Rare | $1.80 | $2.80 |
| 5 Common and 5 Rare | $3.00 | $4.00 |
| 9 Rare and 1 Elite | $5.50 | $6.50 |
| 9 Elite and 1 Unique | $11.00 | $12.00 |

Replacing the final Rare with an Elite removes the all-Rare multiplier, so that example pays $5.50 rather than $6.00. The claim screen must show this tradeoff explicitly. Never automatically choose a higher grade if doing so lowers the user's badge value.

These values deliberately replace the earlier hypothetical $10 Common collection. At $0.90 for one Standard card, a $10 Common redemption would promise $1 per Common before other costs, above the pack price. It would also allow buying ten Common cards for the $5 listing-floor total and redeeming them for $10. That is incompatible with the stated goal unless a separate funded subsidy or additional eligibility rule pays the difference.

## 4 Loyalty rewards without requiring spending

### The completion credit

A completion credit adds exactly $1 to one badge. It is funded cash value with conditional redemption rights, not an unrestricted wallet dollar.

Proposed eligibility for earning a credit:

- Account age of at least 14 days.
- Seven distinct days of qualifying gameplay or meaningful tasks within a rolling 30-day period.
- Verified unique-user status sufficient for cash rewards.
- At most one new credit in any rolling 30 days.
- At most two unused credits held at a time.

Qualifying activity must be achievable without buying a pack, making a deposit, trading cards or inviting paying users. Simply opening the app, repeatedly refreshing, self-referrals and wash trading do not qualify.

To apply a credit to a badge, at least seven of the ten submitted cards must have been obtained directly by that user from platform packs or genuine activity rewards and never transferred away. The remaining three can be marketplace purchases. Buying a card does not make it self-earned, and sending a card back to its original account does not reset its transfer history.

A player can redeem any valid set without a credit. Repeat base claims are not capped. A player may apply at most one credit to each badge; later badge claims need another earned, funded credit.

### Funding and promises

Reserve the full $1 before offering a credit-earning mission. When a user starts an available mission, its funding is committed to that user for the published completion window. Do not let a user finish promised tasks and then discover the reward pool is empty.

An awarded credit does not expire in this version. Once awarded, its reserve remains until it is applied or an agreed lawful reversal is made. New missions can be paused prospectively when funding runs low; awarded credits and badges cannot be reduced to save money.

### Why loyalty can be worthwhile

A loyal user with nine self-earned Common characters can buy the missing character at $0.50, consume the ten cards and apply a credit to create a $2 badge. Before a batched withdrawal fee, the user receives $1.50 more cash value than the final purchase cost. Selling the nine owned cards individually would produce only $0.90. The alternative cost of those nine cards still matters: this is a completion benefit, not a guaranteed investment return.

With the 2% percentage withdrawal fee alone, the badge route is $1.46 net after the $0.50 purchase, versus $0.882 from instantly selling the nine cards. Any fixed transfer charge depends on how withdrawals are batched.

Buying all ten Common cards is different: it costs at least $5, produces a $1 base badge, and those bought cards cannot qualify the set for the loyalty credit. The incentive is to play, collect and selectively complete gaps.

## 5 Marketplace and withdrawal fees

### Marketplace

Charge a 10% seller commission on the actual completed sale. No buyer platform fee and no listing fee are proposed. A listing is a cancellable offer, not revenue.

| Grade sold at its floor | Buyer pays | Seller receives | Platform fee |
|---|---:|---:|---:|
| Common | $0.50 | $0.45 | $0.05 |
| Rare | $1.00 | $0.90 | $0.10 |
| Elite | $2.00 | $1.80 | $0.20 |
| Unique | $4.00 | $3.60 | $0.40 |

Only the commission is platform income. The rest belongs to the seller. Do not count gross marketplace transaction volume as platform revenue. Do not assume marketplace liquidity, repeated resale or withdrawal fees are necessary to pay existing rewards.

In version 0.1, badges can be kept or sold to the system; badge marketplace trading is outside the launch model.

### Withdrawals and deposits

Propose a 2% platform withdrawal fee, a $10 minimum withdrawal, and any actual fixed provider transfer charge shown separately before confirmation. The provider charge is pass-through cost, not platform margin. Do not invent a fixed charge until a supported provider is chosen.

No additional fee applies to instant card sales or badge sales into the wallet. The withdrawal fee applies when cash actually leaves the wallet. A user retaining a badge or wallet balance is still owed that money.

Use wallet top-ups of at least $10 where permitted to avoid processing a separate micro-payment for every $0.90 pack. Credit the amount promised at checkout; the platform bears any processing expense unless the customer has explicitly been shown a lawful surcharge.

Withdrawals must remain available for cleared eligible balances. A minimum withdrawal amount is an operational choice, not permission to erase smaller balances; provide an appropriate lawful account-closure process.

## 6 Preventing marketplace collection arbitrage

Without a loyalty credit, buying a whole matching-grade set at listing floors produces:

| Matching grade set | Minimum purchase total | Base badge | Difference before withdrawal fees |
|---|---:|---:|---:|
| Common | $5.00 | $1.00 | -$4.00 |
| Rare | $10.00 | $6.00 | -$4.00 |
| Elite | $20.00 | $15.00 | -$5.00 |
| Unique | $40.00 | $40.00 | $0.00 |

The Unique case breaks even before cash-out fees and loses money after the percentage withdrawal fee. Any higher market purchase price makes the outcome worse. Mixed-grade sets have no multiplier and their total instant-sale contributions are below the listing-floor purchase total.

This removes guaranteed profit from the specified buy-ten-cards-and-redeem route at launch. It does not prove that no other promotion, external transfer, future discount, fee waiver, bug or colluding account group can create an exploit. Re-test whenever those features change.

An occasional marketplace purchase to finish an earned collection remains useful. The system is not designed to make buying every card for redemption profitable.

## 7 Pack rarity rules

### Proposed launch probabilities

Choose one whole-pack outcome, then assign its cards. Do not roll three independent upgrades and later discard illegal results.

| Pack | Whole-pack outcome | Probability |
|---|---|---:|
| Standard | 1 Common | 90% |
| Standard | 1 Rare | 10% |
| Special | 3 Rare | 70% |
| Special | 2 Rare and 1 Elite | 30% |
| Exclusive | 3 Elite | 90% |
| Exclusive | 2 Elite and 1 Unique | 10% |

Shuffle upgraded-card positions in three-card packs. No Special outcome has two Elites; no Exclusive outcome has two Uniques.

Special has a 30% chance of containing an Elite, but Elite represents 10% of its issued cards on average. Exclusive has a 10% chance of containing a Unique, but Unique represents about 3.33% of its issued cards. Display pack probabilities and card-share probabilities with clear labels.

For a full ten-character catalog, select three distinct characters in each three-card pack and assign grades without favoring a character. Use an even variant distribution within the available grade catalog. Publish the pool and actual character and variant probabilities. Do not introduce a secretly rarer required character.

The earlier idea of 16 Standard designs with two Rare designs implies a 12.5% Rare chance only if all designs are equally likely. To keep the proposed 10% Rare rate with that pool, assign each Rare design 5% and each of the 14 Common designs 90% divided by 14. Such a restricted pool does not have uniform character odds; publish its weights and coverage separately before sale. The full-catalog proposal and a restricted 16-design pool are separate configurations, not interchangeable claims.

### Probability versioning

Snapshot the catalog, probabilities, price and redemption terms when the pack is sold or the free pack is awarded. Unopened packs keep those terms. No individualized odds based on spending, loyalty, losses, wallet size or user profitability.

Future cohorts may use different published odds after financial review. Already purchased packs and already issued cards do not get worse terms to offset an operator loss.

### The earlier 90 percent and 10 percent target

An upgraded card is not the same as a profitable pack. Under the fixed instant-sale values, every legal outcome of these three packs pays less than the pack price if its cards are instantly sold. Consequently, a promise that 10% of packs are immediately cash-profitable is impossible with these prices and contents.

Marketplace prices may exceed cash floors and some packs may eventually support valuable badges, but neither makes a standalone pack's profit probability known. Treat 90% and 10% as the proposed Standard grade split, not an advertised chance to win more money than the purchase price. If actual positive-return prizes are later required, they need an additional funded reward and a new model.

## 8 Reserve every promised dollar

### Card reserves at issuance

Reserve the largest base system obligation that a card could contribute to a valid badge, whether or not anyone has completed that badge yet.

    Card reserve by grade = instant-sale price × matching grade multiplier

| Grade | Instant-sale value | Maximum badge contribution to reserve |
|---|---:|---:|
| Common | $0.10 | $0.10 |
| Rare | $0.50 | $0.60 |
| Elite | $1.00 | $1.50 |
| Unique | $2.00 | $4.00 |

This is a conservative management reserve. It assumes all eligible cards could ultimately be organized into matching-grade sets. Do not assume incomplete sets, user inactivity, duplicates or a slow marketplace make their obligations disappear.

Free cards need exactly the same per-grade reserve. Calling a card a referral reward, sponsor gift, mission reward or giveaway does not make its cash liability free.

### Total coverage

Track separate buckets:

    Required coverage =
        cleared withdrawable wallet balances
      + reserve for active issued cards
      + fixed value of unredeemed badges
      + reserve for outstanding completion credits
      + committed unissued quest rewards
      + reserve for unopened packs
      + refunds and unresolved dispute obligations not already counted

Keep a separate operating buffer for payment delays, non-overlapping dispute exposure, taxes and at least 90 days of planned fixed cash expenses. Buckets must be mutually exclusive or explicitly reconciled so an obligation is not counted twice.

Target cleared available cash above required coverage, with a provisional 10% additional liability buffer plus the operating buffer. This is an operational policy, not a substitute for any statutory safeguarding or capital requirement.

### Unopened packs and seed capital

Before a pack is opened, reserve its maximum legal card liability, or its refundable amount if greater.

| Pack | Maximum outcome card reserve | Paid unopened-pack reserve if fully refundable |
|---|---:|---:|
| Standard | $0.60 | $0.90 |
| Special | $2.70 | $3.90 |
| Exclusive | $7.00 | $7.00 |

A newly sold Exclusive pack brings $5.90 of wallet spending but can create $7.00 of outcome liability. At least $1.10 of additional available capital is needed for that unopened pack, before processing costs and buffers. Selling 1,000 such unopened packs can require $1,100 of additional capital before costs; it cannot be covered by expected-average math alone.

At opening, release the unopened-pack reserve and book the actual issued-card reserves atomically. Never reserve only the expected result for already sold unopened packs.

Stop selling new packs that cannot be covered before charging the user. Keep instant sales and valid badge redemptions available for previously funded assets.

## 9 Paid pack contribution model

### Cost assumptions

The following are planning assumptions, not provider quotes or measured operating costs:

| Allowance | Percentage of pack spending | Reason |
|---|---:|---|
| Payment processing allocation | 5.9% | Illustrative $10 funding payment at 2.9% plus $0.30 |
| Fraud and refund loss allowance | 2.0% | Unrecovered loss allowance, separate from already booked customer balances |
| Variable service allowance | 3.0% | Incremental service and support budget |
| Total modeled allowances | 10.9% | Before tax, fixed costs, paid acquisition and new promotions |

The illustrative processing rate comes from Stripe's published domestic-card example [1]. Stripe is not a proposed approved provider for this product; its prohibited-business rules include monetary-prize games [2]. A suitable actual provider and jurisdiction may have materially different rates or may not support the model.

An individual $0.90 payment at 2.9% plus $0.30 costs about $0.3261, or 36.23%, rather than the modeled 5.9% allocation. Use actual funding sizes and methods in the live model.

A wallet deposit is cash received with an equal customer-balance obligation; it is not also a second pack sale. This model assigns pack spending once when a pack is consumed, with its funding cost allocated once. Spending cleared earned wallet funds releases that existing wallet obligation and creates the new pack obligation; it does not bring in new external cash.

### Expected reserve calculation

    Standard = 0.90 × 0.10 + 0.10 × 0.60 = $0.15

    Special = 0.70 × (3 × 0.60)
            + 0.30 × (2 × 0.60 + 1.50) = $2.07

    Exclusive = 0.90 × (3 × 1.50)
              + 0.10 × (2 × 1.50 + 4.00) = $4.75

| Per opened paid pack | Standard | Special | Exclusive |
|---|---:|---:|---:|
| Pack spending | $0.9000 | $3.9000 | $5.9000 |
| Expected instant sales only | $0.1400 | $1.6500 | $3.1000 |
| Expected full card reserve | $0.1500 | $2.0700 | $4.7500 |
| Modeled costs at 10.9% | $0.0981 | $0.4251 | $0.6431 |
| Expected contribution before promotions | $0.6519 | $1.4049 | $0.5069 |
| Contribution margin before promotions | 72.43% | 36.02% | 8.59% |
| After reserving 5% of positive contribution for promotions | $0.619305 | $1.334655 | $0.481555 |

The reserve column already covers eventual matching-grade base badges. Do not subtract both that entire reserve and eventual badge payouts as separate economic costs. Redemption uses the reserve. Actual financial-statement recognition requires an accountant's treatment.

These are contribution margins, not final company profit or player returns. Whole-pack randomness can produce a loss on an individual Exclusive sale. Upfront reserve coverage protects the promise; positive expected margins concern the larger paid cohort.

### Exclusive sensitivity

| Chance of one Unique per Exclusive pack | Expected card reserve | Contribution before promotions |
|---|---:|---:|
| 10% | $4.75 | $0.5069 |
| 20% | $5.00 | $0.2569 |
| 30% | $5.25 | $0.0069 |
| 40% | $5.50 | -$0.2431 |

At the modeled costs, break-even occurs near a 30.28% Unique probability before fixed costs and promotions. It is not a sensible operating target. Start at 10% and require at least 5% expected contribution after planned new promotional funding for every new paid cohort.

A channel charging 30% of the $5.90 price instead of the modeled 5.9% processing allocation makes the proposed Exclusive pack contribute -$0.915 before promotions, using the other same allowances. A 20% VAT-inclusive $5.90 selling price would also invalidate the baseline if tax must be removed from that amount. Recalculate actual tax and channel economics before offering the fixed-price packs there; do not rely on marketplace fees to hide a loss.

## 10 Funding free cards and completion credits

Use a ring-fenced promotional budget. Increase it only from available unencumbered funds.

Proposed allocation for new rewards:

    New promotional funding =
        5% of positive settled paid-pack contribution
      + 20% of collected net marketplace fees
      + specifically allocated settled sponsor funding
      + explicitly committed company marketing capital

Positive paid-pack contribution means after the issued-asset reserves and actual variable costs, with adequate refunds and dispute coverage. The marketplace example below assumes its fees have no additional direct costs; otherwise use net fees.

Do not calculate this budget from deposits, gross marketplace volume, user wallet balances or hoped-for future sales. Internal purchases with earned balances do not create new external funding; they may only release previously reserved economic value when coverage remains adequate. Transfers into the promotional budget must pass the cash coverage check.

### Proposed initial rewards

Offer up to three direct Common cards and one completion credit per eligible user per rolling 30 days, only through funded missions. This is a launch ceiling, not a universal promise to every registered user.

| Reward | Amount reserved before award |
|---|---:|
| One Common card | $0.10 |
| One Rare card | $0.60 |
| One Elite card | $1.50 |
| One Unique card | $4.00 |
| One completion credit | $1.00 |
| Three Common cards and one credit | $1.30 |

Rare, Elite and Unique free rewards need a specific funded campaign. Do not replace the default Common reward with a random higher-grade card without reserving the maximum legal outcome or using an already funded issuance pool.

A free Exclusive pack needs up to $7 of outcome reserve. Giving away the identical pack sold for $5.90 can therefore require more reserved capital than its store price.

At 50,000 eligible users, promising three Common cards and one credit each creates $65,000 of reward obligations. If the funded pool is smaller, offer fewer newly funded missions or obtain a sponsor subsidy before making the promise. Do not reduce earned rewards after the fact.

## 11 Illustrative monthly economics

This is a scenario for checking the model, not a sales forecast. Assume 10,000 opened paid packs of each type and $20,000 in completed marketplace sales.

| Item | Amount |
|---|---:|
| Standard spending | $9,000.00 |
| Special spending | $39,000.00 |
| Exclusive spending | $59,000.00 |
| Total pack spending | $107,000.00 |
| Full issued-card reserves | -$69,700.00 |
| Processing allocation at 5.9% | -$6,313.00 |
| Fraud loss allowance at 2% | -$2,140.00 |
| Variable service allowance at 3% | -$3,210.00 |
| Contribution before new promotions | $25,637.00 |
| Marketplace fee income at 10% | $2,000.00 |
| New promotional allocation from pack contribution | -$1,281.85 |
| New promotional allocation from marketplace fees | -$400.00 |
| Contribution after promotional allocations | $25,955.15 |

This leaves $25,955.15 before fixed payroll, general overhead, tax, additional acquisition spending and costs outside the assumptions. No withdrawal fee income is needed for this scenario.

The resulting $1,681.85 promotional pool can fund 1,000 bundles of three Common cards plus one credit for $1,300, with $381.85 remaining. It cannot fund unlimited free drops. If the sales mix shifts entirely to Exclusive, margins are much smaller even though its dollar price is higher.

If the company spends its contribution on marketing, the same money cannot also be called profit, reward funding and a cash reserve. A finance ledger must assign it once.

## 12 Wallet and asset accounting

Use a transaction ledger with integer cents. Separate cleared cash balance, pending balance and noncash promotional items. Do not make Chance Coins or arbitrary bonus credit withdrawable without a funded conversion rule.

Maintain the following asset transitions:

1. Card issuance: create a unique card copy and assign its grade reserve.
2. Marketplace sale: move card ownership, debit buyer wallet, credit seller net proceeds and book the seller fee. The card reserve remains.
3. Instant card sale: consume the card, remove its reserve and credit its instant-sale amount to the cleared wallet. Any unused reserve is released only after reconciliation.
4. Collection mint: lock ten distinct eligible characters, consume all copies, remove their card reserves, consume an applied credit and create a badge with a fixed cash value.
5. Badge instant sale: consume the badge, remove its badge reserve and credit the same value to the wallet.
6. Withdrawal: debit the authorized wallet amount, send net cash to the user, settle actual provider cost and book the platform withdrawal fee.

For a valid claim, the ten card reserves plus any applied credit reserve always cover the badge value. An all-Rare set has ten $0.60 card reserves, covering its $6 badge; an added credit contributes its own $1 reserve to the $7 badge.

There must never be a state in which the user can sell a card and use the same copy in a badge, or sell a badge twice. A collection mint changes the form of an existing obligation; it is not an unrelated extra payout layered on top of the consumed cards.

All financial endpoints require idempotency keys, ownership checks, locked or serialized asset mutations, versioned terms, ledger reconciliation and an audit trail.

## 13 Supply and rarity governance

Grade and character supply have different jobs. Grade determines cash obligation and pack value. Character distribution determines collection accessibility. Artwork variation provides collecting interest without changing fixed grade prices.

Keep the four existing artwork variants available across all ten characters where the catalog supports them. Do not force the same variant for a cash badge. Cosmetic achievements for matching artwork can exist, but have no additional cash payout in this version.

At launch:

- Publish the whole-pack odds and eligible catalog before checkout.
- Publish any character weighting and limited pool coverage.
- Use stable, versioned cohorts rather than changing outcomes after purchase.
- Keep free-card issuance in the same total supply dashboard.
- Do not give a user better cash odds because they have lost money or bought more packs.
- Do not secretly reduce a needed character's drop rate near collection completion.
- Add future supply or rewards only when the full associated reserve is funded.

Monitor concentration, collection completion time, duplicates, market trade-through, outstanding liabilities by grade and the number of active collectors. Do not increase rarity purely to delay payment of already promised value.

## 14 Abuse and operational controls

Reward farming is a real cost because a free cash-redeemable card carries value from issuance. Identity and mission controls reduce abuse; they do not make unlimited rewards economically safe.

Use verified-person limits, realistic task validation, referral maturation, device and payment risk signals and linked-account review. Do not assume one shared IP means fraud, and do not rely on a simple login streak as proof of a unique loyal person.

Self-trading and coordinated trades cannot generate loyalty progress or promotional credits. Legitimate users keep their base grade redemption values after a normal market purchase.

Cards from unsettled or materially disputed funding can be shown as pending, with their financial restrictions stated before purchase. The ordinary instant-sale promise applies once the asset is financially cleared. Do not knowingly pass a pending funding risk to an innocent marketplace buyer.

When coverage falls below policy, pause new unfunded missions and new pack sales that would worsen the position. Resolve the funding shortfall with capital or reduced future issuance. Existing cleared wallets, badges and cards keep their published rights.

The cash reserve must support a scenario with zero new marketplace trading, no new pack buyers and prompt redemption of outstanding funded obligations. Rarity is not a substitute for liquidity.

## 15 Product experience

The collection screen should show ten character slots, currently selected copies, the base sum, any matching-grade multiplier, applied credit, final badge instant-sale quote and the irreversibility of consuming cards.

For a missing character, show both marketplace asking prices and the card's fixed instant-sale value. Do not label an asking price as guaranteed value or call an unopened pack profitable.

The loyalty screen should show qualifying activity days, funded mission availability, earned credits, the seven-self-earned-card requirement and the rolling issuance limits. A user should understand what they can earn before doing the work.

The pack screen should show price, count, the entire outcome table, higher-grade caps, character pool and term version. Special must never imply that three independent chances can yield three Elites; Exclusive must never imply two Uniques are possible.

## 16 Launch checks and economic validation

The accompanying calculation checks every one of the 286 possible grade-count compositions of a ten-card collection. Character uniqueness and family membership remain separate runtime checks.

The validation confirms:

- All base badges are covered by the sum of their consumed-card reserves.
- Every whole-set marketplace-only purchase at the stated listing floors is nonprofitable before withdrawal fees.
- Every such purchase loses money after the 2% percentage withdrawal fee.
- All pack outcomes satisfy the card-count, eligible-grade and higher-grade caps.
- Proposed paid-pack expected contributions are positive under the stated cost assumptions.
- The monthly scenario and Exclusive sensitivity calculations reconcile.

Required implementation acceptance cases include a replayed claim, concurrent sale and claim, duplicated character, wrong collection family, mixed variant acceptance, mixed grade without bonus, every matching-grade multiplier, market-only loyalty exclusion, an awarded funded credit, repeated badge copies, refunded funding, and a zero-new-sales payout drill.

These mathematical checks do not validate demand, retention, actual fraud rates, customer acquisition cost, payment approval or legal availability. Launch should use the real cost model, funded opening balance sheet and a small transparent cohort before expanding issuance.

## 17 Legal and payment feasibility

Paid random packs with cash-redeemable contents require jurisdiction-specific legal and payment-provider assessment. Calling the cash claim a badge does not remove the underlying structure. The UK Gambling Commission identifies whether game-of-chance items are money or money's worth as a key factor [3]. That is a jurisdiction example, not a legal conclusion for every market.

Do not assume an ordinary e-commerce payment account supports this model. Stripe's published prohibited-business list includes games of chance and certain games of skill with monetary or material prizes [2]. Its price in this document is solely an illustrative cost benchmark.

Before real-money launch, establish a supported operating jurisdiction, eligible user markets and ages, permitted payment and withdrawal rails, any required licensing, tax treatment and customer-funds handling. Keep that assessment distinct from this economy's positive expected contribution calculation.

## 18 Decisions recommended for version 0.1

Adopt the fixed supplied price tables, the $1 / $6 / $15 / $40 base badge schedule, the separately funded $1 loyalty completion credit, 10% seller commission and the proposed 90/10 Standard, 70/30 Special and 90/10 Exclusive outcome tables.

Use maximum-liability reserves for existing assets and unopened packs. Fund free rewards only from explicitly allocated available money. Keep marketplace-only completion nonprofitable while allowing loyal collectors to earn badges and fill gaps through normal trades.

The practical financial tradeoff is a modest guaranteed base reward and a controlled loyalty subsidy. A much larger guaranteed badge schedule, unlimited free cards and the stated low pack prices cannot all be promised without additional external funding.

## Sources

[1] Stripe Pricing and Fees. Published domestic-card example of 2.9% plus $0.30. Accessed 24 October 2026. https://stripe.com/pricing

[2] Stripe Prohibited and Restricted Businesses. Page identifies monetary-prize games among prohibited categories; terms differ by business and jurisdiction. Accessed 24 October 2026. https://stripe.com/legal/restricted-businesses

[3] UK Gambling Commission Loot boxes within video games. Published 24 November 2017, page last updated 11 August 2021. Accessed 24 October 2026. https://www.gamblingcommission.gov.uk/news/article/loot-boxes-within-video-games

## Supporting files

- validate_economy_v01.py contains the reproducible calculation and assertions.
- Trading_Card_Economy_v0.1_Validation.json contains checked numerical outputs.

