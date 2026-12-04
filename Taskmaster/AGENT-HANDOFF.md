# Agent responsibilities and delivery order
This is a routing guide for agents assigned by Chance developers, not authorization to deploy, pay, moderate users or edit unrelated systems.

| Role | Read | Produce |
| --- | --- | --- |
| Product | source-authority, decision-register | Versioned answers to unresolved rules |
| Design | design-system, screen-structure, copy-and-accessibility | Components and missing state variants matching final Figma |
| Frontend | dynamic-task-contract, worker-flow, promoter-flow | Shared schema renderer, state-driven screens and draft recovery |
| Backend | implementation-contract, state-machines, review-and-permissions | Reservation, versioned evidence, review and ledger integration |
| Payments/economy | pricing-and-funding, rewards-and-leaderboard | Authoritative quotes, reservation allocation and idempotent settlement |
| QA | acceptance-tests, decision-register | Scenario evidence, including concurrency and negative cases |

All named references are in chance-taskmaster-design/references/.

Recommended delivery order:
1. Map existing account, ledger, task, payment and admin code; do not infer capabilities from mockups.
2. Agree versioned task/proof and state contracts.
3. Build shared worker preview + runtime renderer and promoter draft builder.
4. Implement funding/moderation and atomic reservations.
5. Implement evidence, corrections, appeals and reward settlement.
6. Add Claim once its policy is decided; connect points and leaderboard.
7. Validate responsive UI, recovery, permissions, and reconciliation.

Agents should report: source version used, files changed, behavior delivered, meaningful checks, unresolved decisions, and remaining work. Backend decisions must not be hidden in UI component defaults.
