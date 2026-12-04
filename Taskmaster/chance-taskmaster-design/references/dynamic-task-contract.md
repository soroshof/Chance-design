# Dynamic campaign → worker contract
Status: proposed implementation shape, derived from the brief and final UI. Names are illustrative until mapped to existing services.

## One version drives all views
A CampaignDraft contains title, purpose, templateId, destinationUrl, ordered instructions, acceptanceCriteria, eligibility, estimatedEffortMinutes, completionWindowSeconds, proofSchema, quoteReference and dates.
Moderation produces an approved CampaignVersion. Reservation stores that immutable version ID plus reward and deadline. Worker preview and live worker screens use the same renderer for that version. Draft edits never mutate an existing reservation.

Separate instruction steps from proof fields. Not every step needs an upload. A multi-image task may map images to instruction IDs; mapping requirements must be explicit before reservation.

## Proof field model
| Property | Meaning |
| --- | --- |
| id | Stable identifier; never use translated label as key |
| type | screenshot, short_text, long_text, result_link, completion_code, choice |
| label / helpText / example | Localizable worker guidance |
| required | Requirement when field is applicable |
| order | Deterministic rendering order |
| visibleWhen | Declarative dependency on another field's value |
| options | Stable choice IDs and display labels |
| validation | Type, length, URL, formats, min/max image count and byte limits |
| instructionIds | Optional references to relevant instruction steps |
| pricingOptionId | Reference to server-owned catalog option, not client-authored price |

Use a bounded declarative rule such as visibleWhen={fieldId:"worked",equals:"no"}. Validate references and prohibit dependency cycles. Do not evaluate arbitrary JavaScript supplied by a promoter. Conditional explanation requires a corresponding Yes/No question; removing the parent must warn/repair the dependency.

Render visible fields in order. Validate all visible required fields on client and server. Hidden fields cannot block submission. Proposed policy: retain hidden draft answers privately for recovery, but omit them from the submitted payload while hidden; confirm retention behavior before production.

Promoter selects catalog options, supplies task-specific labels/help where supported, and previews the result. The screenshot/phone/browser/session examples are templates, not mandatory fields on every task. Do not impose a generic report.

## Full sequence
1. Select a template → seed instructions and suggested proof; promoter edits relevant content.
2. Select proof options → compose schema and request a server quote.
3. Enter budget → quote returns feasible accepted quantity and funding breakdown.
4. Preview card, full instructions, eligibility, evidence form, time and net worker reward.
5. Fund and moderate → publish approved version.
6. Worker accepts → atomic reservation snapshots that version.
7. Worker returns → restore draft keyed by reservation and field ID.
8. Submit validated evidence once → review snapshot.
9. Correction references field IDs, keeps other answers, and creates a revision under the same logical submission.
10. Approval settles reward according to the resolved Claim policy; points follow credit.

## Evidence and recovery
Each upload has uploadId, fieldId, file metadata, validation state and a private asset reference. Required images must be fully uploaded and server-validated. Keep upload progress separate from submission state. Retry a single file; preserve successful uploads and text. Preview supports replace/remove and full-size inspection. Never accept a secret merely because it fits a short-text field.

Budget, quantity and reward must come from the accepted quote; never recalculate launch pricing from a screenshot. Submission does not rerun pricing.

Example data is in the package's examples/campaign-version.example.json; it is an integration fixture, not a production schema or rate card.
