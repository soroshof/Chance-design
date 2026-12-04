# Trading card admin · Card list and Card history

Add two read-only pages to the existing admin panel. **Card list** answers “Which copies exist, who owns them now, and how did they enter circulation?” **Card history** answers “What happened to this particular copy?” Staging on these pages means tracking copies prepared for distribution and waiting for their first owner.

## 1. Card list

Use the panel’s existing list layout. Place the summary counts above the filters, followed by a paginated table. Open **Card history** from the final column of a row.

### What a row represents

Use one row per card copy, keyed by a permanent **Copy ID**. The **Printed ID** identifies the design. For example, two players can each own a Rare Possessed Doll from Forbidden Forest with printed ID `#12160426`. Each copy gets its own owner, status, and history. The Halloween 2026 catalog contains 160 designs across ten characters, four variants, and four grades.

Include every catalog design in the unfiltered list. If a design has zero recorded copies, display one **Design only** row. Show “No copies yet,” leave the Copy ID empty, and disable **Card history** with that explanation. As soon as a copy exists, display its actual row instead. If the distribution system creates a copy only at award time, its first history entry is the award. An unopened pack, unclaimed prize, or reserved campaign slot alone does not establish a card copy.

### Table fields

| Column | What the admin sees |
| --- | --- |
| Card ID | Always show the copyable printed ID, including the leading `#`, on every row. For example, `#12160426` identifies Rare Possessed Doll from Forbidden Forest. |
| Card | Character name and grade. |
| Copy ID | Show the copyable identifier for this individual copy. Leave empty on design-only rows. |
| Category | Catalog label, currently **Events League**. |
| Subcategory | Edition label, currently **Halloween 2026**. Use the edition record because the printed ID has no year field. |
| Variant | The catalog variant name, such as **Forbidden Forest**. |
| Current owner | Display name and exact User ID. Show **Without owner** when there is no current user. Keep the historical user ID visible in history if a display name is unavailable. |
| How earned | Original award channel. Use **Giveaway prize**, **Event**, **Leaderboard**, or **Card pack** and show the specific campaign, event, leaderboard, or pack opening when recorded. For a staged copy, prefix a known intended channel with **Planned**. For a design-only row show **Not issued**. For missing historical data show **Unknown**. |
| Status | One current lifecycle status from the table below. Use text as well as color. |
| Last activity | Time of the latest recorded event for this copy, shown in the panel’s timezone. |
| Action | **Card history** opens this exact copy. Include the Copy ID in the accessible name. |

### Status and ownership

| Status | Current owner | Meaning |
| --- | --- | --- |
| Staged | Without owner | An individual copy exists and is waiting for its first award. |
| Owned | User ID | The user holds the copy in inventory. |
| Listed | Seller’s User ID | The copy has an active marketplace listing. The seller owns it until a purchase settles. |
| Quick-sold to system | Without owner | The system paid the seller and consumed the copy. Its history remains searchable. |
| Burned into badge | Without owner | A completed collection claim consumed the copy. Its history retains the claimant and badge ID. |

**Design only** describes catalog coverage and is excluded from copy counts. Quick sale and badge burn are separate final outcomes. Neither returns a copy to the staged pool.

### Filters, search, and counts

- **Category** and **Subcategory** are searchable selectors. Category narrows the subcategory options. Clear an incompatible subcategory when the category changes.
- **Ownership** offers **All**, **Owned by user**, and **Without owner**. Owned by user includes listed copies. Without owner includes staged, quick-sold, and burned copies. Combine it with **Status = Staged** to see copies awaiting distribution. Both specific ownership choices exclude design-only rows.
- **Current owner User ID** matches the complete ID exactly and includes the user’s listed copies. Searching a seller’s ID after a completed sale no longer returns that copy under the seller. Their involvement stays in its history.
- **Find card** accepts a character or variant name, a printed ID with or without `#`, or an exact Copy ID. A printed ID can match multiple rows. Offer **Grade**, **Status**, and **How earned** filters. Combine active controls with AND. The channel filter matches the original award channel or the explicitly marked planned channel of a staged copy.
- Default to all statuses, including closed copies. Sort by latest activity first, break ties by Copy ID, and place design-only rows last in printed-ID order. Keep search, filters, page, and scroll position when returning from history.
- Show counts for **Total copies**, **Staged**, **Owned by users**, **Listed**, **Quick-sold**, **Burned**, and **Distinct current owners**. Count across all filtered results before pagination. Owned by users includes Listed. The copy total equals Staged + Owned by users + Quick-sold + Burned. Distinct current owners counts each nonempty User ID once.
- Distinguish an empty catalog from zero filter matches. For zero matches, offer **Clear filters**. Show a loading state while fetching and a retry action on failure. A failed fetch must not display zero inventory.

## 2. Card history

Open by **Copy ID** so a bookmark always identifies the same copy. The header shows character, grade, variant, category, subcategory, both IDs, current status, current owner, and original award channel. Show distinct users who have owned the copy, completed marketplace sales, and last activity as three compact stats. A user who reacquires the copy counts once among distinct owners.

Display the timeline **oldest first**. Each entry shows the event time with timezone, event label, relevant users by ID, status after the event, and the source or transaction reference. Show monetary amounts with currency from the recorded settlement. Display the listing ask separately from the final sale price.

| Timeline entry | What to show | Result |
| --- | --- | --- |
| Staged for distribution | Copy creation time and planned source, when recorded | Staged, without owner |
| First awarded | Recipient and source reference. For a pack, show the pack type and opening ID. For a prize, show the award and its campaign, event, or leaderboard reference. | Owned by recipient |
| Listed on marketplace | Seller, listing ID, and asking price | Listed, still owned by seller |
| Listing withdrawn or expired | Listing ID and recorded reason | Owned by seller |
| Marketplace sale completed | Seller → buyer, transaction ID, sale price, seller fee and net proceeds when recorded | Owned by buyer |
| Quick-sold to system | Seller → system, settlement ID, and amount credited. Current grade payouts are Common $0.10, Rare $0.50, Elite $1.00, and Unique $2.00. | Quick-sold to system, without owner |
| Burned into badge | Claimant, collection, claim ID, and unique badge instance ID. Show the ten consumed Copy IDs in an expandable group, with links to their histories. | Burned into badge, without owner |

Listing and resale can repeat. Preserve the original award source after each transfer. A marketplace purchase appears in history as the buyer’s acquisition. A quick sale ends this copy’s timeline. A badge burn records one committed claim covering all ten distinct characters in the collection, including mixed grades and variants. Each of the ten histories references the same claim and badge. A subsequent claim produces a different badge ID.

Build list status and timeline from the same committed events. Use a stable event ID to collapse duplicate delivery and a per-copy sequence to order events that share a timestamp. A cancelled or failed settlement cannot transfer ownership or consume a card. If the service records a failed attempt, label it **Failed** with the prior status. If historical evidence is missing, show **Earlier history unavailable** and the earliest known entry. For an unknown Copy ID, show **Copy not found** and a return link to the list.

## Acceptance examples

Use the following scenarios in staging. The copy and user IDs here are illustrative.

| Scenario | Expected result |
| --- | --- |
| Two copies of `#12160426` are awarded to U17 and U42. | Printed-ID search shows two rows. Exact owner search for U17 returns only their copy. Each history starts with its own award. |
| U17 lists their Rare copy for $1.50. U83 buys it. | Before settlement, U17 owns a Listed copy. After settlement, U83 owns it. The timeline records both users and the sale price. The original earn channel is unchanged. |
| U83 quick-sells that copy. | History shows $0.50 credited. The copy appears under Without owner + Quick-sold, and is excluded by Status = Staged. |
| U42 claims a badge using their copy and nine other distinct characters. | All ten copies show Burned into badge with the same claim and badge IDs. Replaying the claim event leaves one burn per copy. |
| An admin searches for a design with no copies, then a copy is staged and later awarded. | The design appears before issuance with no history action. Staging creates one searchable copy with history. Awarding it changes the owner on the same row. |
| An admin opens history from page two of a filtered list and goes back. | The previous filters, page, and scroll position are restored. The summary counts still refer to all matching copies. |

Catalog and lifecycle references are the [Halloween ID rules](./Halloween_2026_Card_ID_and_PWR_Rules.md), [financial economy](./Economy/Trading_Card_Financial_Economy_v0.1.md), and [giveaway rules](./Economy/Trading_Card_Giveaways_and_Loyalty_Rewards_v0.1.md).
