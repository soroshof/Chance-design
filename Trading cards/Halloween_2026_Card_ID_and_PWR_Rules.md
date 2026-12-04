# Halloween 2026 — Card ID and PWR rules

Updated: 23 October 2026.

## Scope

[Figma section hw-2026](https://www.figma.com/design/LAaZPPaJYwMv8iMcaUnDop/Banner-Frame---Clover-Back?node-id=892-122703). Only the 160 cards in section `892:122703` were edited: 10 characters × 4 variants × 4 grades. Shared master components and cards outside this section were not edited.

## ID format

Display format: `#CCSSVVGN` — a # symbol followed by exactly eight decimal digits.

| Segment | Width | Meaning | Current value |
|---|---:|---|---|
| CC | 2 | Category | 12 = Events League |
| SS | 2 | Subcategory | 16 = Halloween |
| VV | 2 | Artwork variant | 01–04, zero-padded |
| G | 1 | Grade | 1–4 |
| N | 1 | Character | 1–9, then 0 for character 10 |

Keep IDs as strings so variant leading zeros are retained. The # is a display prefix. Character ten uses one digit `0`, never the two-digit `10`. This format identifies a character/variant/grade combination; it does not distinguish multiple physical or digital copies of that same combination. It contains no year field.

### Variant codes

| Code | Variant |
|---|---|
| 01 | Cursed City |
| 02 | Veil of Ruin |
| 03 | Twilight Covenant |
| 04 | Forbidden Forest |

### Grade codes

| Code | Grade |
|---|---|
| 1 | Common |
| 2 | Rare |
| 3 | Elite |
| 4 | Unique |

### Character codes

Numbering follows the visual grid: left to right on the first row, then left to right on the second row.

| Code | Character |
|---|---|
| 1 | Count Vampire |
| 2 | Masked Killer |
| 3 | Scarecrow |
| 4 | Undead Monster |
| 5 | Grim Reaper |
| 6 | Possessed Doll |
| 7 | Headless Horseman |
| 8 | Cursed Nun |
| 9 | Evil Clown |
| 0 | Wheel Ghost |

### Examples

- Count Vampire, Cursed City, Common: `12 | 16 | 01 | 1 | 1` → `#12160111`.
- Masked Killer, Cursed City, Common: `12 | 16 | 01 | 1 | 2` → `#12160112`.
- Wheel Ghost, Cursed City, Common: `12 | 16 | 01 | 1 | 0` → `#12160110`.
- Count Vampire, Forbidden Forest, Unique: `12 | 16 | 04 | 4 | 1` → `#12160441`.

## Power progression

Use each character variant's existing Common PWR as its baseline. For each successive grade, add 1, 2 or 3 to the preceding grade: Common → Rare → Elite → Unique. The increments vary by character, variant and grade transition. They are cumulative, so a higher grade always has more PWR than the previous grade. Do not repeatedly add to an already-updated value when applying this table again; use the absolute approved values below.

The user supplied the 1–3 progression rule and the Count Vampire Rare examples. The remaining increments below were selected for this edit and are now recorded as fixed values; they are not new universal gameplay balance rules.

All 40 Common values were preserved exactly. The existing Cursed Nun Common values differ by variant: 66 in Cursed City and Veil of Ruin, 64 in Twilight Covenant and Forbidden Forest. Each progression uses its own existing baseline. Vampire Rare samples remain 76, 76, 78 and 77 respectively.

### PWR values applied

| Variant | Character | Common | Rare | Elite | Unique | Grade increments |
|---|---|---:|---:|---:|---:|---|
| Cursed City | Count Vampire | 75 | 76 | 77 | 79 | +1, +1, +2 |
| Cursed City | Masked Killer | 69 | 70 | 72 | 75 | +1, +2, +3 |
| Cursed City | Scarecrow | 66 | 68 | 71 | 72 | +2, +3, +1 |
| Cursed City | Undead Monster | 89 | 92 | 93 | 95 | +3, +1, +2 |
| Cursed City | Grim Reaper | 90 | 91 | 93 | 96 | +1, +2, +3 |
| Cursed City | Possessed Doll | 68 | 70 | 73 | 74 | +2, +3, +1 |
| Cursed City | Headless Horseman | 84 | 87 | 88 | 90 | +3, +1, +2 |
| Cursed City | Cursed Nun | 66 | 67 | 69 | 72 | +1, +2, +3 |
| Cursed City | Evil Clown | 76 | 78 | 81 | 82 | +2, +3, +1 |
| Cursed City | Wheel Ghost | 85 | 88 | 89 | 91 | +3, +1, +2 |
| Veil of Ruin | Count Vampire | 75 | 76 | 79 | 80 | +1, +3, +1 |
| Veil of Ruin | Masked Killer | 69 | 72 | 73 | 75 | +3, +1, +2 |
| Veil of Ruin | Scarecrow | 66 | 67 | 69 | 72 | +1, +2, +3 |
| Veil of Ruin | Undead Monster | 89 | 91 | 94 | 95 | +2, +3, +1 |
| Veil of Ruin | Grim Reaper | 90 | 93 | 94 | 96 | +3, +1, +2 |
| Veil of Ruin | Possessed Doll | 68 | 69 | 71 | 74 | +1, +2, +3 |
| Veil of Ruin | Headless Horseman | 84 | 86 | 89 | 90 | +2, +3, +1 |
| Veil of Ruin | Cursed Nun | 66 | 69 | 70 | 72 | +3, +1, +2 |
| Veil of Ruin | Evil Clown | 76 | 77 | 79 | 82 | +1, +2, +3 |
| Veil of Ruin | Wheel Ghost | 85 | 87 | 90 | 91 | +2, +3, +1 |
| Twilight Covenant | Count Vampire | 75 | 78 | 80 | 83 | +3, +2, +3 |
| Twilight Covenant | Masked Killer | 69 | 71 | 74 | 75 | +2, +3, +1 |
| Twilight Covenant | Scarecrow | 66 | 69 | 70 | 72 | +3, +1, +2 |
| Twilight Covenant | Undead Monster | 89 | 90 | 92 | 95 | +1, +2, +3 |
| Twilight Covenant | Grim Reaper | 90 | 92 | 95 | 96 | +2, +3, +1 |
| Twilight Covenant | Possessed Doll | 68 | 71 | 72 | 74 | +3, +1, +2 |
| Twilight Covenant | Headless Horseman | 84 | 85 | 87 | 90 | +1, +2, +3 |
| Twilight Covenant | Cursed Nun | 64 | 66 | 69 | 70 | +2, +3, +1 |
| Twilight Covenant | Evil Clown | 76 | 79 | 80 | 82 | +3, +1, +2 |
| Twilight Covenant | Wheel Ghost | 85 | 86 | 88 | 91 | +1, +2, +3 |
| Forbidden Forest | Count Vampire | 75 | 77 | 78 | 80 | +2, +1, +2 |
| Forbidden Forest | Masked Killer | 69 | 70 | 72 | 75 | +1, +2, +3 |
| Forbidden Forest | Scarecrow | 66 | 68 | 71 | 72 | +2, +3, +1 |
| Forbidden Forest | Undead Monster | 89 | 92 | 93 | 95 | +3, +1, +2 |
| Forbidden Forest | Grim Reaper | 90 | 91 | 93 | 96 | +1, +2, +3 |
| Forbidden Forest | Possessed Doll | 68 | 70 | 73 | 74 | +2, +3, +1 |
| Forbidden Forest | Headless Horseman | 84 | 87 | 88 | 90 | +3, +1, +2 |
| Forbidden Forest | Cursed Nun | 64 | 65 | 67 | 70 | +1, +2, +3 |
| Forbidden Forest | Evil Clown | 76 | 78 | 81 | 82 | +2, +3, +1 |
| Forbidden Forest | Wheel Ghost | 85 | 88 | 89 | 91 | +3, +1, +2 |

## Complete card registry

| ID | Character | Variant | Grade | PWR | Figma node |
|---|---|---|---|---:|---|
| #12160110 | Wheel Ghost | Cursed City | Common | 85 | 906:60675 |
| #12160111 | Count Vampire | Cursed City | Common | 75 | 906:59455 |
| #12160112 | Masked Killer | Cursed City | Common | 69 | 904:58558 |
| #12160113 | Scarecrow | Cursed City | Common | 66 | 906:58540 |
| #12160114 | Undead Monster | Cursed City | Common | 89 | 906:58845 |
| #12160115 | Grim Reaper | Cursed City | Common | 90 | 906:59150 |
| #12160116 | Possessed Doll | Cursed City | Common | 68 | 906:60980 |
| #12160117 | Headless Horseman | Cursed City | Common | 84 | 906:59760 |
| #12160118 | Cursed Nun | Cursed City | Common | 66 | 906:60065 |
| #12160119 | Evil Clown | Cursed City | Common | 76 | 906:60370 |
| #12160120 | Wheel Ghost | Cursed City | Rare | 88 | 906:63725 |
| #12160121 | Count Vampire | Cursed City | Rare | 76 | 906:62505 |
| #12160122 | Masked Killer | Cursed City | Rare | 70 | 906:61285 |
| #12160123 | Scarecrow | Cursed City | Rare | 68 | 906:61590 |
| #12160124 | Undead Monster | Cursed City | Rare | 92 | 906:61895 |
| #12160125 | Grim Reaper | Cursed City | Rare | 91 | 906:62200 |
| #12160126 | Possessed Doll | Cursed City | Rare | 70 | 906:64030 |
| #12160127 | Headless Horseman | Cursed City | Rare | 87 | 906:62810 |
| #12160128 | Cursed Nun | Cursed City | Rare | 67 | 906:63115 |
| #12160129 | Evil Clown | Cursed City | Rare | 78 | 906:63420 |
| #12160130 | Wheel Ghost | Cursed City | Elite | 89 | 906:66775 |
| #12160131 | Count Vampire | Cursed City | Elite | 77 | 906:65555 |
| #12160132 | Masked Killer | Cursed City | Elite | 72 | 906:64335 |
| #12160133 | Scarecrow | Cursed City | Elite | 71 | 906:64640 |
| #12160134 | Undead Monster | Cursed City | Elite | 93 | 906:64945 |
| #12160135 | Grim Reaper | Cursed City | Elite | 93 | 906:65250 |
| #12160136 | Possessed Doll | Cursed City | Elite | 73 | 906:67080 |
| #12160137 | Headless Horseman | Cursed City | Elite | 88 | 906:65860 |
| #12160138 | Cursed Nun | Cursed City | Elite | 69 | 906:66165 |
| #12160139 | Evil Clown | Cursed City | Elite | 81 | 906:66470 |
| #12160140 | Wheel Ghost | Cursed City | Unique | 91 | 906:69825 |
| #12160141 | Count Vampire | Cursed City | Unique | 79 | 906:68605 |
| #12160142 | Masked Killer | Cursed City | Unique | 75 | 906:67385 |
| #12160143 | Scarecrow | Cursed City | Unique | 72 | 906:67690 |
| #12160144 | Undead Monster | Cursed City | Unique | 95 | 906:67995 |
| #12160145 | Grim Reaper | Cursed City | Unique | 96 | 906:68300 |
| #12160146 | Possessed Doll | Cursed City | Unique | 74 | 906:70130 |
| #12160147 | Headless Horseman | Cursed City | Unique | 90 | 906:68910 |
| #12160148 | Cursed Nun | Cursed City | Unique | 72 | 906:69215 |
| #12160149 | Evil Clown | Cursed City | Unique | 82 | 906:69520 |
| #12160210 | Wheel Ghost | Veil of Ruin | Common | 85 | 906:72875 |
| #12160211 | Count Vampire | Veil of Ruin | Common | 75 | 906:71655 |
| #12160212 | Masked Killer | Veil of Ruin | Common | 69 | 906:70435 |
| #12160213 | Scarecrow | Veil of Ruin | Common | 66 | 906:70740 |
| #12160214 | Undead Monster | Veil of Ruin | Common | 89 | 906:71045 |
| #12160215 | Grim Reaper | Veil of Ruin | Common | 90 | 906:71350 |
| #12160216 | Possessed Doll | Veil of Ruin | Common | 68 | 906:73180 |
| #12160217 | Headless Horseman | Veil of Ruin | Common | 84 | 906:71960 |
| #12160218 | Cursed Nun | Veil of Ruin | Common | 66 | 906:72265 |
| #12160219 | Evil Clown | Veil of Ruin | Common | 76 | 906:72570 |
| #12160220 | Wheel Ghost | Veil of Ruin | Rare | 87 | 906:75925 |
| #12160221 | Count Vampire | Veil of Ruin | Rare | 76 | 906:74705 |
| #12160222 | Masked Killer | Veil of Ruin | Rare | 72 | 906:73485 |
| #12160223 | Scarecrow | Veil of Ruin | Rare | 67 | 906:73790 |
| #12160224 | Undead Monster | Veil of Ruin | Rare | 91 | 906:74095 |
| #12160225 | Grim Reaper | Veil of Ruin | Rare | 93 | 906:74400 |
| #12160226 | Possessed Doll | Veil of Ruin | Rare | 69 | 906:76230 |
| #12160227 | Headless Horseman | Veil of Ruin | Rare | 86 | 906:75010 |
| #12160228 | Cursed Nun | Veil of Ruin | Rare | 69 | 906:75315 |
| #12160229 | Evil Clown | Veil of Ruin | Rare | 77 | 906:75620 |
| #12160230 | Wheel Ghost | Veil of Ruin | Elite | 90 | 906:88122 |
| #12160231 | Count Vampire | Veil of Ruin | Elite | 79 | 906:86902 |
| #12160232 | Masked Killer | Veil of Ruin | Elite | 73 | 906:85682 |
| #12160233 | Scarecrow | Veil of Ruin | Elite | 69 | 906:85987 |
| #12160234 | Undead Monster | Veil of Ruin | Elite | 94 | 906:86292 |
| #12160235 | Grim Reaper | Veil of Ruin | Elite | 94 | 906:86597 |
| #12160236 | Possessed Doll | Veil of Ruin | Elite | 71 | 906:88427 |
| #12160237 | Headless Horseman | Veil of Ruin | Elite | 89 | 906:87207 |
| #12160238 | Cursed Nun | Veil of Ruin | Elite | 70 | 906:87512 |
| #12160239 | Evil Clown | Veil of Ruin | Elite | 79 | 906:87817 |
| #12160240 | Wheel Ghost | Veil of Ruin | Unique | 91 | 906:91172 |
| #12160241 | Count Vampire | Veil of Ruin | Unique | 80 | 906:89952 |
| #12160242 | Masked Killer | Veil of Ruin | Unique | 75 | 906:88732 |
| #12160243 | Scarecrow | Veil of Ruin | Unique | 72 | 906:89037 |
| #12160244 | Undead Monster | Veil of Ruin | Unique | 95 | 906:89342 |
| #12160245 | Grim Reaper | Veil of Ruin | Unique | 96 | 906:89647 |
| #12160246 | Possessed Doll | Veil of Ruin | Unique | 74 | 906:91477 |
| #12160247 | Headless Horseman | Veil of Ruin | Unique | 90 | 906:90257 |
| #12160248 | Cursed Nun | Veil of Ruin | Unique | 72 | 906:90562 |
| #12160249 | Evil Clown | Veil of Ruin | Unique | 82 | 906:90867 |
| #12160310 | Wheel Ghost | Twilight Covenant | Common | 85 | 906:94221 |
| #12160311 | Count Vampire | Twilight Covenant | Common | 75 | 906:93001 |
| #12160312 | Masked Killer | Twilight Covenant | Common | 69 | 906:91782 |
| #12160313 | Scarecrow | Twilight Covenant | Common | 66 | 906:92087 |
| #12160314 | Undead Monster | Twilight Covenant | Common | 89 | 906:92392 |
| #12160315 | Grim Reaper | Twilight Covenant | Common | 90 | 906:92696 |
| #12160316 | Possessed Doll | Twilight Covenant | Common | 68 | 906:94526 |
| #12160317 | Headless Horseman | Twilight Covenant | Common | 84 | 906:93306 |
| #12160318 | Cursed Nun | Twilight Covenant | Common | 64 | 906:93611 |
| #12160319 | Evil Clown | Twilight Covenant | Common | 76 | 906:93916 |
| #12160320 | Wheel Ghost | Twilight Covenant | Rare | 86 | 906:78974 |
| #12160321 | Count Vampire | Twilight Covenant | Rare | 78 | 906:77754 |
| #12160322 | Masked Killer | Twilight Covenant | Rare | 71 | 906:76535 |
| #12160323 | Scarecrow | Twilight Covenant | Rare | 69 | 906:76840 |
| #12160324 | Undead Monster | Twilight Covenant | Rare | 90 | 906:77145 |
| #12160325 | Grim Reaper | Twilight Covenant | Rare | 92 | 906:77449 |
| #12160326 | Possessed Doll | Twilight Covenant | Rare | 71 | 906:79279 |
| #12160327 | Headless Horseman | Twilight Covenant | Rare | 85 | 906:78059 |
| #12160328 | Cursed Nun | Twilight Covenant | Rare | 66 | 906:78364 |
| #12160329 | Evil Clown | Twilight Covenant | Rare | 79 | 906:78669 |
| #12160330 | Wheel Ghost | Twilight Covenant | Elite | 88 | 906:82023 |
| #12160331 | Count Vampire | Twilight Covenant | Elite | 80 | 906:80803 |
| #12160332 | Masked Killer | Twilight Covenant | Elite | 74 | 906:79584 |
| #12160333 | Scarecrow | Twilight Covenant | Elite | 70 | 906:79889 |
| #12160334 | Undead Monster | Twilight Covenant | Elite | 92 | 906:80194 |
| #12160335 | Grim Reaper | Twilight Covenant | Elite | 95 | 906:80498 |
| #12160336 | Possessed Doll | Twilight Covenant | Elite | 72 | 906:82328 |
| #12160337 | Headless Horseman | Twilight Covenant | Elite | 87 | 906:81108 |
| #12160338 | Cursed Nun | Twilight Covenant | Elite | 69 | 906:81413 |
| #12160339 | Evil Clown | Twilight Covenant | Elite | 80 | 906:81718 |
| #12160340 | Wheel Ghost | Twilight Covenant | Unique | 91 | 906:85072 |
| #12160341 | Count Vampire | Twilight Covenant | Unique | 83 | 906:83852 |
| #12160342 | Masked Killer | Twilight Covenant | Unique | 75 | 906:82633 |
| #12160343 | Scarecrow | Twilight Covenant | Unique | 72 | 906:82938 |
| #12160344 | Undead Monster | Twilight Covenant | Unique | 95 | 906:83243 |
| #12160345 | Grim Reaper | Twilight Covenant | Unique | 96 | 906:83547 |
| #12160346 | Possessed Doll | Twilight Covenant | Unique | 74 | 906:85377 |
| #12160347 | Headless Horseman | Twilight Covenant | Unique | 90 | 906:84157 |
| #12160348 | Cursed Nun | Twilight Covenant | Unique | 70 | 906:84462 |
| #12160349 | Evil Clown | Twilight Covenant | Unique | 82 | 906:84767 |
| #12160410 | Wheel Ghost | Forbidden Forest | Common | 85 | 906:97271 |
| #12160411 | Count Vampire | Forbidden Forest | Common | 75 | 906:96051 |
| #12160412 | Masked Killer | Forbidden Forest | Common | 69 | 906:94831 |
| #12160413 | Scarecrow | Forbidden Forest | Common | 66 | 906:95136 |
| #12160414 | Undead Monster | Forbidden Forest | Common | 89 | 906:95441 |
| #12160415 | Grim Reaper | Forbidden Forest | Common | 90 | 906:95746 |
| #12160416 | Possessed Doll | Forbidden Forest | Common | 68 | 906:97576 |
| #12160417 | Headless Horseman | Forbidden Forest | Common | 84 | 906:96356 |
| #12160418 | Cursed Nun | Forbidden Forest | Common | 64 | 906:96661 |
| #12160419 | Evil Clown | Forbidden Forest | Common | 76 | 906:96966 |
| #12160420 | Wheel Ghost | Forbidden Forest | Rare | 88 | 906:100321 |
| #12160421 | Count Vampire | Forbidden Forest | Rare | 77 | 906:99101 |
| #12160422 | Masked Killer | Forbidden Forest | Rare | 70 | 906:97881 |
| #12160423 | Scarecrow | Forbidden Forest | Rare | 68 | 906:98186 |
| #12160424 | Undead Monster | Forbidden Forest | Rare | 92 | 906:98491 |
| #12160425 | Grim Reaper | Forbidden Forest | Rare | 91 | 906:98796 |
| #12160426 | Possessed Doll | Forbidden Forest | Rare | 70 | 906:100626 |
| #12160427 | Headless Horseman | Forbidden Forest | Rare | 87 | 906:99406 |
| #12160428 | Cursed Nun | Forbidden Forest | Rare | 65 | 906:99711 |
| #12160429 | Evil Clown | Forbidden Forest | Rare | 78 | 906:100016 |
| #12160430 | Wheel Ghost | Forbidden Forest | Elite | 89 | 906:103371 |
| #12160431 | Count Vampire | Forbidden Forest | Elite | 78 | 906:102151 |
| #12160432 | Masked Killer | Forbidden Forest | Elite | 72 | 906:100931 |
| #12160433 | Scarecrow | Forbidden Forest | Elite | 71 | 906:101236 |
| #12160434 | Undead Monster | Forbidden Forest | Elite | 93 | 906:101541 |
| #12160435 | Grim Reaper | Forbidden Forest | Elite | 93 | 906:101846 |
| #12160436 | Possessed Doll | Forbidden Forest | Elite | 73 | 906:103676 |
| #12160437 | Headless Horseman | Forbidden Forest | Elite | 88 | 906:102456 |
| #12160438 | Cursed Nun | Forbidden Forest | Elite | 67 | 906:102761 |
| #12160439 | Evil Clown | Forbidden Forest | Elite | 81 | 906:103066 |
| #12160440 | Wheel Ghost | Forbidden Forest | Unique | 91 | 906:106421 |
| #12160441 | Count Vampire | Forbidden Forest | Unique | 80 | 906:105201 |
| #12160442 | Masked Killer | Forbidden Forest | Unique | 75 | 906:103981 |
| #12160443 | Scarecrow | Forbidden Forest | Unique | 72 | 906:104286 |
| #12160444 | Undead Monster | Forbidden Forest | Unique | 95 | 906:104591 |
| #12160445 | Grim Reaper | Forbidden Forest | Unique | 96 | 906:104896 |
| #12160446 | Possessed Doll | Forbidden Forest | Unique | 74 | 906:106726 |
| #12160447 | Headless Horseman | Forbidden Forest | Unique | 90 | 906:105506 |
| #12160448 | Cursed Nun | Forbidden Forest | Unique | 70 | 906:105811 |
| #12160449 | Evil Clown | Forbidden Forest | Unique | 82 | 906:106116 |

## Verification and implementation notes

- 160 cards checked after the Figma write; 160 unique IDs, no duplicates.
- All 120 upward grade transitions are between +1 and +3.
- 115 PWR values changed; all 160 ID labels replaced.
- Common values and the four Vampire Rare examples preserved.
- Serial badges widened leftward while retaining the existing text size and right margin.
- The 160 top-level card instances were detached locally to permit badge positioning. Nested components were retained. Shared master components were not changed.
- Representative Common and Unique cards were visually inspected after editing.

