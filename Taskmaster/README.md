# Taskmaster — Chance agent handoff
This package describes the Task Masters worker and promoter experience. It contains a reusable skill, developer-readable specifications, source evidence and example data. It is documentation, not implemented application code or approved pricing configuration.

## Start here
- Designers and frontend agents: [skill entrypoint](chance-taskmaster-design/SKILL.md), then [visual system](chance-taskmaster-design/references/design-system.md) and [screen structure](chance-taskmaster-design/references/screen-structure.md).
- Frontend/backend integration: [dynamic task contract](chance-taskmaster-design/references/dynamic-task-contract.md), [state machines](chance-taskmaster-design/references/state-machines.md) and [service responsibilities](chance-taskmaster-design/references/implementation-contract.md).
- Economy/payment agents: [pricing and funding](chance-taskmaster-design/references/pricing-and-funding.md), [rewards and leaderboard](chance-taskmaster-design/references/rewards-and-leaderboard.md).
- Review/support agents: [permissions and review](chance-taskmaster-design/references/review-and-permissions.md).
- QA agents: [acceptance scenarios](chance-taskmaster-design/references/acceptance-tests.md).
- Product owners: [decision register](chance-taskmaster-design/references/decision-register.md).
- All agents: read [source authority](chance-taskmaster-design/references/source-authority.md) before treating any sample as a launch rule.

The skill folder is portable: its operational references live inside it. An agent can read its SKILL.md directly. Copying it into the environment's skill-discovery location is an optional installation step; this package has not changed global Codex configuration.

## Final design sources
[Worker surface](https://www.figma.com/design/uxJB1tHtbd7En5qGeLzzlp/Lucky-chance?node-id=10927-19760)
[Add Campaign surface](https://www.figma.com/design/uxJB1tHtbd7En5qGeLzzlp/Lucky-chance?node-id=11021-43907)

Source text and token evidence are preserved in [figma-snapshot.json](sources/figma-snapshot.json). The original brief is preserved in [sources](sources/original-designer-brief-2026-11-01.md). Earlier assistant-generated promoter section 11014:20500 is historical exploration, not the user's final source.

## Most important discrepancies
Latest designs introduce Claim, priced proof options and budget-first creation. Exact claim settlement semantics and the proof-price formula require decisions. Five images in promoter copy conflicts with the earlier three-image proposal. 10,000 / 510 yields 19 complete tasks plus 310 remainder under a fee-free reward-pool interpretation, not the displayed ~125. Failed payment must never imply publication after review.

No existing source code/API was found or audited in this documentation task. Proposed data and service contracts must be mapped to the actual Chance repositories. Project-level CHS terminology differs from Task Masters' $CHANCE labels; currency identity needs explicit alignment.
