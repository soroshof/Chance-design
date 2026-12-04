# Missing Clover Riddler: difficulty logic

Difficulty changes how much cross-referencing the reader must do. It never changes the rules: one clover, one statement per box, exactly one true statement, and exactly one possible answer.

| Mode | Boxes | Generation requirements |
| --- | --- | --- |
| Easy | 3 | At least two boxes speak about themselves. Include both positive and negative clues. |
| Medium | 3 | Every box speaks about another box. Include both positive and negative clues. All three clues must have different logical meanings. |
| Hard | 4 | Include at least one “neither Box X nor Box Y” clue. Use the same exhaustive uniqueness check. |

Use easy by default for three boxes when no difficulty is specified. Four boxes are always labeled hard by the user's convention. Do not silently turn a three-box hard request into four boxes; explain the available modes. These are editorial difficulty tiers, not measured human solve times. Cross-references add tracking effort; they do not guarantee every medium puzzle is harder for every reader than every easy puzzle.

## Easy: direct reasoning

Self-clues must name their own box or use “I”. The default wording uses “I have the clover” or “I don't have the clover” for readability. A box saying “not under Box A” on Box A is still a self-clue; rewording does not change its tier.

Example, answer B:

- A: “I have the clover.”
- B: “I don't have the clover.”
- C: “The clover is not under Box A.”

The true-statement counts for possible locations A, B, C are 2, 1, 2. Only B is valid.

## Medium: track references between boxes

No box refers to itself. No duplicate logical clues: writing the same claim differently does not increase difficulty. Require at least one positive clue and one negative clue. Keep language clear; difficulty must come from the references, not ambiguity, double negatives, or misleading grammar.

Example, answer B:

- A: “The clover is not under Box B.”
- B: “The clover is under Box C.”
- C: “The clover is not under Box B.”

This example would be rejected for duplicate clues, despite having a unique answer. A valid medium version is:

- A: “The clover is not under Box C.”
- B: “The clover is under Box C.”
- C: “The clover is not under Box B.”

The true-statement counts for A, B, C are 2, 1, 2. Only B is valid. A and B make opposite claims, so exactly one of those two is always true. C must therefore be false, which puts the clover under B.

This shortcut is legitimate. With only three boxes and single-location positive/negative clues, the allowed logic has limited complexity. Do not claim that exhaustive checking is the only way to solve it or that medium requires a deeper proof. Retain the user's allowed clue vocabulary.

## Hard: four possible locations

Four-box quizzes are labeled hard. Generated puzzles include at least one two-box exclusion to add another relationship to track. “Neither X nor Y” means the clover is in neither of those boxes, not merely that it cannot be in both at once. Four-box supplied puzzles remain valid without this clue type; that condition is only a generation preference.

## Verification and presentation

1. Choose the requested box count and tier.
2. Filter candidate clues using the tier's structural requirements.
3. Evaluate every clue at every possible clover location.
4. Keep a puzzle only when exactly one location produces exactly one true statement.
5. Respect any requested answer by filtering on the verified answer, never by inventing a solution after generation.
6. Recheck after semantic edits or label changes.

For existing puzzles, check validity independently of tier. A valid three-box puzzle with one self-clue may fall outside these generation profiles; describe it as such rather than calling it logically invalid. Do not force a tier onto an invalid puzzle.

Use `generate 3 easy`, `generate 3 medium`, or `generate 4 hard` with the bundled helper. Return the usual social post and the clover's box as the answer. Reveal solution logic only when requested. Follow the post format in SKILL.md: title and rules, a blank line, consecutive clue lines, a blank line, then difficulty label, question, and reply instruction on consecutive lines in that order. Use 🟢 **EASY**, 🟡 **MEDIUM**, or 🔴 **HARD** on its own line immediately before the question.
