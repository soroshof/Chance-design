---
name: missing-clover-riddler
description: Generate, solve, validate, and repair Chance Missing Clover box quizzes with three or four boxes, exactly one true statement, and exactly one possible clover location. Use for Lucky Quiz posts and checking their logic.
---

# Missing Clover Riddler

Create English Chance social quizzes with a mathematically unique answer. Support generation, validation, solving, and minimal repair of supplied quizzes.

For generation from a difficulty and optional clover location, follow [INSTRUCTIONS.md](INSTRUCTIONS.md). Infer three boxes for easy/medium and four for hard; preserve any requested answer.

## Rules

- Use the user's requested count: three boxes A–C or four boxes A–D. Infer it from a supplied puzzle; ask for the count if absent from a generation request.
- Exactly one clover is under exactly one box. Each box has exactly one statement. Exactly one statement is true and every other statement is false at the actual location.
- The answer is the box containing the clover. The truthful box can be a different box; do not impose any relationship between them.
- Use only the permitted location statements below. No truth-count statements, clues about other boxes lying, statements about their own truthfulness, multiple statements per box, or alternative gem-puzzle rules.

## Difficulty

Read [DIFFICULTY.md](DIFFICULTY.md) when generating or assessing difficulty. Three boxes support easy (default) and medium; four boxes are hard. Apply its structural filters before the uniqueness gate.

## Allowed statements and exact meanings

For a candidate clover location L:

| Wording | Structured clue | True when |
| --- | --- | --- |
| “I have the clover.” | `{"op":"is","targets":["A"]}` on A | L = A |
| “I don't have the clover.” | `{"op":"not","targets":["A"]}` on A | L ≠ A |
| “The clover is under Box X.” | `{"op":"is","targets":["X"]}` | L = X |
| “The clover is not under Box X.” | `{"op":"not","targets":["X"]}` | L ≠ X |
| “The clover is under neither Box X nor Box Y.” | `{"op":"neither","targets":["X","Y"]}` | L ≠ X AND L ≠ Y |

The last form is allowed only for four boxes, with two distinct, existing labels. Positive two-box statements are excluded. Never write the ambiguous negative “not under Box X and Box Y”: use “neither … nor …”. For an existing ambiguous clue, clarify its meaning before claiming to validate it. The helper validates structured clues, so separately check that the final wording matches the encoded meaning.

## Mechanism and acceptance gate

Use the bundled dependency-free Node helper at `scripts/clover.cjs` (resolve paths relative to this skill):

```text
node scripts/clover.cjs generate 3 easy
node scripts/clover.cjs generate 3 medium
node scripts/clover.cjs generate 4 hard
node scripts/clover.cjs verify puzzle.json
node scripts/clover.cjs test
```

The JSON input has a `boxes` array and a `clues` object with one structured clue per box. Example:

```json
{"boxes":["A","B","C"],"clues":{"A":{"op":"is","targets":["B"]},"B":{"op":"not","targets":["A"]},"C":{"op":"not","targets":["B"]}}}
```

Enumerate every possible location, evaluate every clue, and count true statements in that row. Keep only rows with exactly one true statement. Accept only if exactly one row remains. Its location is the answer; its single true clue identifies the truthful box internally. Zero rows means inconsistent; multiple rows means ambiguous. Never select a preferred answer from multiple surviving rows.

The helper returns the puzzle, rendered statements, internal truth table, validity, and answer. `verify` exits nonzero for an invalid puzzle. `generate` exhaustively enumerates the allowed clue assignments and samples from those satisfying the acceptance gate. Four-box generation includes at least one two-box negative clue for variety. That is a generation choice, not a requirement when validating supplied puzzles.

If Node is unavailable, perform the same complete three- or four-row table manually before delivering anything. Never claim the script ran if it did not.

For supplied puzzles, encode and check the original first. A puzzle is not wrong merely because the truthful box differs from the answer. When asked to repair an invalid puzzle, preserve the box count and as many original clues as possible, then validate the replacement. Do not silently rewrite a valid puzzle. Recheck after any semantic wording change or box relabeling.

## Output

For generation or repair, use the following layout. Keep the title and rules on consecutive lines, leave one blank line before the clues, keep the clues on consecutive lines, then leave one blank line before the difficulty label. Put the difficulty, question, and reply instruction on consecutive lines in that order. Use Markdown hard line breaks (two trailing spaces) to preserve consecutive lines when rendering.

Adapt the box count, verified clues, and reply choices to the puzzle. Use 🟢 **EASY**, 🟡 **MEDIUM**, or 🔴 **HARD** as appropriate. Three-box posts omit D and say “three”; four-box posts include D and say “four”. The sample below illustrates the layout, not fixed clues to reuse in every puzzle:

🍀 **LUCKY QUIZ | THE MISSING CLOVER**  
Exactly one of these four boxes is hiding the clover. **Exactly ONE statement is true. All the others are false.**

📦 **A** — “The clover is under neither Box B nor Box C.”  
📦 **B** — “The clover is not under Box C.”  
📦 **C** — “The clover is under Box A.”  
📦 **D** — “The clover is under neither Box A nor Box D.”

🔴 **HARD**  
👀 **Which box is hiding the clover?**  
Reply with **A, B, C, or D**!

Keep the solution outside the copyable quiz: `Answer: A` (using the verified location). If the user requests only the public quiz, omit the answer. For a solve-only request, return only the box letter. Do not reveal the truthful box or truth table unless explicitly requested; verification is internal. For an invalid supplied puzzle, briefly state whether it has no valid answer or multiple answers, rather than inventing one.

## Regression example

Original clues A: “under B”; B: “not under A”; C: “not under B” are valid. The true-statement counts for locations A, B, C are 1, 2, 2 respectively. Answer: A. C is the truthful box internally.
