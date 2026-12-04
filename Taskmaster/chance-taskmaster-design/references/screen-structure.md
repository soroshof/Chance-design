# Screen structure and Figma map
## Worker
| Responsibility | Final node |
| --- | --- |
| Tasks entry | 10927:19761 |
| Browse unlocked | 10927:19907 |
| Browse locked | 10927:20093 |
| My tasks | 10934:38648 |
| Leaderboard | 10957:20149 |
| Instructions before start | 10927:20204 |
| Active work | 10927:20290 |
| Dynamic proof | 10927:20449 |

Tasks → Task Masters → Browse / My tasks; trophy action opens leaderboard. Job card → instructions → Accept and start → active task → proof → review → claim/credit → receipt.
Additional required states: sign in, missing connection, unavailable, eligibility failure, saved return, expiry/release, upload/submission retry, under review, correction, rejection, appeal, review delay, approved/claimable, claim processing, credited.

## Promoter
| Responsibility | Final node |
| --- | --- |
| Campaign listing | 11012:21871 |
| Empty listing | 11017:30387 |
| Stage 1 job + optional eligibility | 11017:30542 |
| Stage 2 proof selection | 11017:38070 |
| Stage 3 budget | 11019:38683 |
| Stage 4 preview/finalization | 11021:38895 |
| Payment success | 11021:39005 |
| Payment failure | 11021:43838 |

Promote → Taskmaster campaign list → Add campaign → 1 Job → 2 Proof → 3 Budget → 4 Preview → Pay → funding status → moderation → live.
Additional brief-required responsibilities: campaign detail, budget allocation, read-only result list/detail, concern reporting, pause/resume, top-up, duplicate, end/closing, moderation changes/rejection, payment pending/cancelled/expired. These are not all shown in the final supplied section. Extend it; do not claim visual approval for missing frames.

The four promoter stages configure a campaign. Numbered job instructions tell workers how to do one job. Conditional proof fields determine what evidence is collected. These are three different kinds of “steps”.

Stage links can go backward while retaining values; forward navigation validates the current stage. Publication gates are enforced by server state, not by reaching stage 4.
