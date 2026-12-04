# Missing Clover Riddler — final instructions

Create a Chance quiz from a requested difficulty and an optional clover location. Follow the rules and exact output layout below.

## Input

Accept short natural-language requests or these fields:

```text
Difficulty: easy | medium | hard
Clover: A | B | C | D (optional)
```

Examples: “Easy”, “Medium, clover B”, or “Hard, clover D”. Treat difficulty names and box letters case-insensitively.

| Difficulty | Box count | Allowed clover locations | Label |
| --- | --- | --- | --- |
| Easy | 3 | A, B, C | 🟢 **EASY** |
| Medium | 3 | A, B, C | 🟡 **MEDIUM** |
| Hard | 4 | A, B, C, D | 🔴 **HARD** |

Infer the box count from difficulty; do not ask for it again. If the clover location is omitted, choose an allowed location and generate a valid puzzle for it. A specified location is mandatory, not a suggestion. If difficulty is missing, ask for it. If a location is unavailable for that difficulty (such as easy with D), ask the user to correct the conflicting input; do not silently change it.

## Puzzle rules

- Exactly one clover is under exactly one box.
- Each box has exactly one statement.
- At the actual location, exactly one statement is true and all other statements are false.
- Exactly one possible location must satisfy that condition.
- The answer identifies the box containing the clover. The truthful box may be different.

Allowed statements:

- “I have the clover.” / “I don’t have the clover.”
- “The clover is under Box X.” / “The clover is not under Box X.”
- For four boxes only: “The clover is under neither Box X nor Box Y.” X and Y must be distinct existing boxes. This means the clover is not under X AND is not under Y.

Never use a positive two-box clue, ambiguous “not under X and Y” wording, claims about who is lying, or additional truth-count rules.

## Difficulty requirements

- **Easy:** Three boxes. At least two statements refer to their own box. Include both positive and negative statements. Prefer “I” wording for self-clues.
- **Medium:** Three boxes. Every statement refers to a different box from the one speaking. Include both positive and negative statements. All three statements must have different logical meanings.
- **Hard:** Four boxes. Include at least one two-box “neither … nor …” statement.

See [DIFFICULTY.md](DIFFICULTY.md) for the full reasoning and examples. These are editorial tiers; clear language is required at every level.

## Generate and verify

1. Resolve the difficulty, box count, and desired location.
2. Generate allowed statements matching the difficulty profile.
3. Evaluate every statement assuming the clover is under A, then B, then C, and D when present.
4. Count true statements for every assumed location.
5. Accept only if exactly one location has exactly one true statement AND that location matches the desired location.
6. If a candidate fails either condition, discard it and select another candidate. Never change the answer to fit a failed candidate.
7. Ensure the final English wording matches the verified logic. Reverify after any semantic edit or box relabeling.

Use [scripts/clover.cjs](scripts/clover.cjs) for deterministic validation. It exports `allPuzzles`, `matchesDifficulty`, `solve`, and `render`. To honor a chosen location, enumerate `allPuzzles(boxCount)`, retain candidates matching `matchesDifficulty(puzzle, difficulty)`, and retain only those whose `solve(puzzle)` result has `valid === true` and `answer === desiredLocation`. Randomly choose from that finite set, then render it. Do not assume the CLI's `generate` command accepts a target-location argument; it currently accepts only count and difficulty. If the filtered set is empty, explain the conflict instead of inventing a quiz.

If script execution is unavailable, do the complete three- or four-row check manually. Keep verification internal unless the user asks for the solution logic.

## Exact public-post template

Use English, emojis, bold formatting, curly quotation marks, and the spacing shown below. Replace placeholders with verified content; never leave bracketed instructions in the output. Preserve consecutive lines with Markdown hard line breaks (two trailing spaces).

For easy or medium:

🍀 **LUCKY QUIZ | THE MISSING CLOVER**  
Exactly one of these three boxes is hiding the clover. **Exactly ONE statement is true. All the others are false.**

📦 **A** — “[Verified clue A]”  
📦 **B** — “[Verified clue B]”  
📦 **C** — “[Verified clue C]”

[🟢 **EASY** or 🟡 **MEDIUM**, matching the request]  
👀 **Which box is hiding the clover?**  
Reply with **A, B, or C**!

For hard:

🍀 **LUCKY QUIZ | THE MISSING CLOVER**  
Exactly one of these four boxes is hiding the clover. **Exactly ONE statement is true. All the others are false.**

📦 **A** — “[Verified clue A]”  
📦 **B** — “[Verified clue B]”  
📦 **C** — “[Verified clue C]”  
📦 **D** — “[Verified clue D]”

🔴 **HARD**  
👀 **Which box is hiding the clover?**  
Reply with **A, B, C, or D**!

## Answer delivery

After the public post, add a horizontal divider and `Answer: B`, replacing B with the verified location. The answer is only the clover's box; do not append the truthful box or solution logic unless requested. If the user asks for only the public post, omit the answer entirely. Do not add an extra difficulty heading above the post.