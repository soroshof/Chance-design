# Review, privacy and permissions
| Capability | Worker | Campaign promoter | Chance management |
| --- | --- | --- | --- |
| Edit draft campaign | No unless owner | Own drafts | Moderation/support under permission |
| Start task and submit proof | Own participation | May participate only under decided self-participation policy | Operational support, not bypass grants |
| View evidence | Own evidence | Own campaign's submissions, read-only | Authorized review scope |
| Approve/reject/request correction | No | No | Authorized reviewer |
| Appeal rejection | Own submission | No worker appeal override | Another authorized reviewer resolves |
| Report concern | Task problem | Campaign/submission concern | Investigate |
| Grant reward / alter points | No direct authority | No | Authorized service and audited operation |

The same account may hold both roles; permissions depend on resource ownership and action, not a client-selected role label. Whether owners may complete their own campaigns is OPEN; do not infer permission from shared accounts.

Review against the reserved version and acceptance criteria. Feedback names affected fields and explains the issue. A correction revision preserves unaffected fields; do not add requirements after acceptance.
Separate campaign moderation from submission review. Funding and approval of the campaign do not approve worker evidence.

Timing assumptions accepted only for design exploration: review within 24h; one correction round, 24h response and 24h re-review; appeal within 48h and response within 48h. Overdue review escalates, preserves funds and communicates delay; no automatic rejection.

Evidence is private, scoped and access-checked. It cannot appear on leaderboards/public profiles. Signed temporary asset URLs are an implementation recommendation; do not grant access based solely on possession of a submission ID.
Reject requests for passwords, authentication codes, private keys or account access. Completion/session codes must be task-generated non-authentication codes.
Validate uploaded type/size/content server-side, not extension only. Retention, deletion, promoter export permissions and sensitive-data handling require policy. No video/general document uploads in original V1 scope.

Admin UI design is outside this assignment; backend/admin integration is still required for decisions and audit trails.
