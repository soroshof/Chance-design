---
name: chance-taskmaster-design
description: Design, implement, or review Chance Task Masters worker and promoter UI using the final Figma surfaces, shared dynamic proof model, lifecycle states, and reward constraints. Use for Task Masters screens, campaign builders, evidence forms, or design-to-development handoff.
---

# Chance Task Masters
Preserve the user's final compact 360px visual language and the relationship between promoter configuration and worker experience.

## Workflow
1. Read [source authority](references/source-authority.md) and relevant entries in [decision register](references/decision-register.md).
2. For visual work read [design system](references/design-system.md) and [screen structure](references/screen-structure.md). Inspect current Figma nodes before editing; saved IDs are discovery anchors, not guarantees.
3. For configurable instructions, proof fields or preview read [dynamic task contract](references/dynamic-task-contract.md). Generate preview and worker runtime from the same versioned configuration.
4. For worker changes read [worker flow](references/worker-flow.md); for creation/management read [promoter flow](references/promoter-flow.md).
5. For cross-state behavior read [state machines](references/state-machines.md), [review permissions](references/review-and-permissions.md), and the relevant [pricing](references/pricing-and-funding.md) or [rewards](references/rewards-and-leaderboard.md) reference.
6. For development handoff read [implementation contract](references/implementation-contract.md); validate applicable [acceptance scenarios](references/acceptance-tests.md) and [copy/accessibility](references/copy-and-accessibility.md).

## Non-negotiable product distinctions
- Promoter creates and funds; Chance management moderates campaigns and reviews submissions. Promoter result views are read-only.
- A list of instructions is one job, one submission and one reward. Do not create paid milestones from instruction steps.
- Viewing is not reserving. Reserve only after Accept and start is confirmed.
- Completed normal-task count unlocks Task Masters at 10; historic completions count. Locked users may browse/read.
- Points and reward currency are separate. User-confirmed values are +10 after approval and credit, and -20 for a qualifying failure; failure policy still needs resolution.
- The latest Claim UI adds a settlement decision; do not silently replace it with auto-credit or grant twice.
- Funded does not mean approved/live. Approved work does not mean credited.
- Freeze started-job instructions, proof and reward by version. Corrections cannot introduce new requirements.
- Treat mock pricing, quantities, deadlines and balances as examples; never encode displayed inconsistencies as arithmetic rules.

## Design execution
Reuse current Chance components, tokens and source text styles. Extend with reusable components for repeated structures. Keep screenshot upload states, conditional questions and review feedback accessible and recoverable. Use applicable Figma tool skills when available; this skill does not replace their API guidance.

Do not redesign the worker source merely because an earlier assistant mockup differs. Missing review/management states should extend the final design language rather than resurrect outdated layouts.

Return the concrete changed artifact, checks performed and consequential unresolved decisions. No additional approval loop is implied by this skill.
