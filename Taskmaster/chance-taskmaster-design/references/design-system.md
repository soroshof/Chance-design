# Final visual system
## Layout and typography
Final product frames are 360px wide with a 328px content region and 16px side insets. Preserve compact density, dark green backgrounds, outlined fields and bright green primary actions. Frame height follows content; do not crop long forms to 800px. Sticky footers need reserved content space and webview safe-area padding.

Segoe UI is the UI font. Use existing styles: body/large 16, body/medium 14, body/small 12; heading/small is bold 16, heading/medium is semibold 28 for large reward values. Worker section title uses 22 semibold in its source; builder titles follow their final source. Brand header contains mixed DM Sans/Segoe UI intentionally; do not “correct” it globally.

Observed approximate colors (fallback samples, prefer existing styles/bindings):
| Role | Color |
| --- | --- |
| Page | #101411 |
| Card | #212622 |
| Primary green | #1CB847 |
| Primary text | #DFF7E6 |
| Muted text | #7E8C82 |
These are sampled, not a newly published token collection. Check contrast in context, especially muted small text.

## Existing Figma assets
File uxJB1tHtbd7En5qGeLzzlp; IDs are local to that file.
| Asset | Anchor |
| --- | --- |
| Top app bar | 6:206 |
| Tabs | 37:3395 |
| Medium primary / disabled button | 23:1928 / 23:1940 |
| Large primary button | 23:1897 |
| Outlined field / selected field | 56:5821 / 56:5836 |
| Multiline field | 56:6744 |
| Currency icon | 18:1488 |
| Builder steps: current / inactive / done | 11017:30688 / 11017:30689 / 11017:30690 |
| Proof option: unchecked / checked | 11017:38395 / 11017:38396 |
| Screenshot states component set | 10934:38493 |
| Promoter campaign cards component set | 11017:30153 |

Common variable IDs: gap 8 = VariableID:6:465; side padding 16 = VariableID:6:467; field padding 14 = VariableID:6:578; gap 10 = VariableID:9:1082; card radius 7 = VariableID:9:1088; button radius 4 = VariableID:6:579. Variable names repeat across collections: identify by collection and ID, not name alone.

Text style IDs:
- body/large: S:66f56bc8bad35fa94bc8a49df8c49b838b0af863,
- body/medium: S:52705631c8551bd69074d74da52131454fdcac6b,
- body/small: S:636cfff54cb8c8551e1b40e5f845b7f922e86c9b,
- heading/small: S:d40b0d1817005771b15512bdab66e3de99d204bf,
- heading/medium: S:dd30df0955fb9d6aca979fd0a7c95cecde87fabe,

## Component anatomy
Worker card: title → two compact Proofs/Requires regions → reward + points → state-dependent action. My tasks adds deadline/status/reason.
Promoter card: title + status → Proofs/Requires → budget and accepted-result progress → Details, Edit or Run again. Issues are specific moderation feedback.
Proof selector: selection indicator, title, description and price on one card. Although the component is named “radio”, the final UI shows multiple selected options. Implement a multi-select collection unless the product decides mutually exclusive groups.
Builder stepper: numbered stages, completed/current/future treatment; changing stage preserves data.
Proof renderer: outlined answer fields, conditional Yes/No controls, screenshot dropzone, upload progress/preview/error, result-link input.
Quote summary: budget, per-task amount, wallet contribution, accepted quantity, fees and payable currency; never concatenate different currencies into one amount.

Missing states inherit these components: under review, corrections, appeals, claim processing, payment pending, moderation, campaign pause/end and read-only results. Design state variants, not a new visual identity.

Desktop is required by the original brief but absent from the final supplied sections. Recommended adaptation: readable builder column + summary sidebar, campaign list/table with the same fields. This is a proposal, not an observed desktop design.
