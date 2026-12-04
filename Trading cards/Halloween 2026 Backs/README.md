# Halloween 2026 card backs

Completed 31 October 2026.

[Open all 160 backs in Figma](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/chance-v2?node-id=1043-44732)

[Open the 40 environment assets](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/chance-v2?node-id=1043-44733)

## Contents

- 160 editable card backs: ten characters × four variants × four grades.
- Frame names exactly match their corresponding live front frame name, with `-back` appended.
- 40 generated environment images, one per character and variant. Each is shared across its four grades.
- 40 lore passages, shared across grades within a character and variant.
- Ten existing character badge components reused from the supplied badge library.
- Back positions mirror the front section; names, variant labels, category, grades, IDs and PWR match the live fronts.
- The four original Count Vampire samples were synchronized with the completed values, IDs, backgrounds and bars.

## Attribute rules

The six attributes, in data order, are Strength, Wisdom, Vitality, Magic, Agility and Dread. Scores are integers from 0 to 100.

PWR = (Strength + Wisdom + Vitality + Magic + Agility + Dread) / 6.

Every average is exact, with no rounding. Higher-grade scores never fall below their corresponding Common score. Character strengths guide the distribution of increases; a stat can remain unchanged between grades. A stat at 100 receives no further increase.

The Common baseline is taken from the same character and variant. The current front designs give Cursed Nun PWR 66 in Cursed City and Veil of Ruin, and PWR 64 in Twilight Covenant and Forbidden Forest, so those baselines are intentionally different.

## Stat-bar geometry

The full track is 125 px wide and represents 100 points.

- Common/base segment width = Common stat × 1.25 px.
- Grade bonus segment width = (current stat − Common stat) × 1.25 px.
- The bonus starts immediately after the base. Zero bonus is hidden.
- Both segments use fixed widths; no gap or stroke inset changes their positions.
- The base LENGTH equals the corresponding Common stat. Its COLOR follows the card grade: gray for Common, blue for Rare, purple for Elite, and gold for Unique. The appended increase uses that grade’s separate bonus color. Both paints match the original bar style specimens; no duplicate or floating segments are present.

Example: a Common score of 70 gives an 87.5 px base. A Rare score of 73 adds a 3.75 px bonus, for 91.25 px total.

## Background fade

All 160 finished backs and the four source samples use the masked background treatment from Figma node `1054:40376`.

- `Background / Masked fade` contains an alpha-mask rectangle followed by the environment-image frame. The mask fades the bottom of the image.
- The `bg image` frame has Clip content disabled and no gradient-overlay children.
- The former bottom gradient rectangle is removed.
- `Background / Top gradient` remains above the mask group as a sibling, with its grade-specific paint preserved.
- Each card retains its own environment image, image filters, opacity, grade colors, text and stat bars.

All 164 cards passed the structure and preservation checks. The four grades were visually reviewed.

## Files

- `ATTRIBUTES.md`: all 160 IDs, PWR values and six attributes.
- `LORE_AND_BACKGROUNDS.md`: all 40 lore passages, scene concepts, saved image paths and exact generation prompts.
- `backgrounds/`: 40 full-resolution PNGs, each 1536 × 864.
- `card-data.json`: structured front references, baseline scores, current scores and bonuses.
- `asset-plan.json`: environment and lore records, image hashes and Figma node references.
- `figma-state.json`: completed card references and section IDs.
- `validation.json`: final Figma audit and per-card attribute readback.

Asset filenames use variant index 01–04 and character index 01–10, for example `04-10.png` is Wheel Ghost / Forbidden Forest. The serial-number system still encodes the tenth character as 0.

## Validation

The final audit passed: 160 unique matching IDs, 160 exact PWR averages, 40 unique lore passages, 40 unique environment hashes, all 960 stat bars, all badge component/image identities, matching front positions, template fonts, title and ID fit, and lore height no greater than 80 px. Representative Common, Rare, Elite and Unique cards were visually checked.

The cards retain editable text, shapes, layouts and badge/icon instances. Raster fills are limited to the original decorative texture, the generated environment, and the existing badge artwork.

Background generation used Figma's native `generate_image` tool and Figma AI credits. The returned model was `gpt-image-2.5-flare`. Full-resolution images are saved locally, so the temporary download URLs are not required for ongoing use.
