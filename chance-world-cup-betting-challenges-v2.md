# Chance — World Cup Betting Challenges

> Event challenge structure for the **Chance World Cup Bet** experience.  
> Users complete challenges, fill a progress bar, and claim rewards in **Chance Token / CHS**.

---

## Challenge UI Pattern

Each challenge card should use this structure:

```text
[English Title]
[Short description]
Progress: current / target
Reward: +X CHS
Button: Claim Reward
```

### Challenge States

```text
Locked
In Progress
Completed
Claimed
```

### Reward Button Logic

```text
If progress < target:
  Button = Disabled
  Label = Claim Reward

If progress >= target and reward not claimed:
  Button = Active
  Label = Claim Reward

If reward claimed:
  Button = Disabled
  Label = Claimed
```

---

# Challenge List

## 1. Winner Prediction Challenges

These challenges are only about correctly predicting the winning team of a match.

| ID | English Title | Description | Progress Target | Reward |
|---|---|---|---:|---:|
| WC-WIN-01 | First Winner | Correctly predict the winning team for the first time. | 0/1 | +50 CHS |
| WC-WIN-02 | Winner Streak | Correctly predict 2 winning teams. | 0/2 | +100 CHS |
| WC-WIN-03 | Sharp Winner | Correctly predict 3 winning teams. | 0/3 | +150 CHS |
| WC-WIN-04 | Match Reader | Correctly predict 4 winning teams. | 0/4 | +250 CHS |
| WC-WIN-05 | Winner Master | Correctly predict 5 winning teams. | 0/5 | +400 CHS |

### Progress Rule

```text
Progress increases only when:
- The user predicts the winner of a match.
- The selected team actually wins the match.

Progress does not increase when:
- The selected team loses.
- The selected team draws, if draw exists in the system.
- The match is cancelled, postponed, or not finalized.
```

---

## 2. Team Goal Prediction Challenges

These challenges are about correctly predicting how many goals a specific team will score.

| ID | English Title | Description | Progress Target | Reward |
|---|---|---|---:|---:|
| WC-TEAM-GOAL-01 | One Goal Call | Correctly predict that a selected team scores exactly 1 goal. | 0/1 | +80 CHS |
| WC-TEAM-GOAL-02 | Two Goal Call | Correctly predict that a selected team scores exactly 2 goals. | 0/1 | +120 CHS |
| WC-TEAM-GOAL-03 | Three Goal Call | Correctly predict that a selected team scores exactly 3 goals. | 0/1 | +180 CHS |
| WC-TEAM-GOAL-04 | Four Goal Call | Correctly predict that a selected team scores exactly 4 goals. | 0/1 | +300 CHS |

### Progress Rule

```text
Progress increases only when:
- The user selects a team.
- The user predicts the exact number of goals for that team.
- The team scores exactly that number of goals in the final match result.

Example:
Prediction: Spain scores 2 goals
Final result: Spain 2 - 1 Germany
Challenge completed: Two Goal Call
```

---

## 3. Total Match Goals Prediction Challenges

These challenges are about correctly predicting the total number of goals in a match.

| ID | English Title | Description | Progress Target | Reward |
|---|---|---|---:|---:|
| WC-TOTAL-GOAL-01 | One Goal Match | Correctly predict a match with exactly 1 total goal. | 0/1 | +80 CHS |
| WC-TOTAL-GOAL-02 | Two Goal Match | Correctly predict a match with exactly 2 total goals. | 0/1 | +100 CHS |
| WC-TOTAL-GOAL-03 | Three Goal Match | Correctly predict a match with exactly 3 total goals. | 0/1 | +130 CHS |
| WC-TOTAL-GOAL-04 | Four Goal Match | Correctly predict a match with exactly 4 total goals. | 0/1 | +170 CHS |
| WC-TOTAL-GOAL-05 | Five Goal Match | Correctly predict a match with exactly 5 total goals. | 0/1 | +220 CHS |
| WC-TOTAL-GOAL-06 | Six Goal Match | Correctly predict a match with exactly 6 total goals. | 0/1 | +300 CHS |
| WC-TOTAL-GOAL-07 | Seven Goal Match | Correctly predict a match with exactly 7 total goals. | 0/1 | +450 CHS |
| WC-TOTAL-GOAL-08 | Eight Goal Match | Correctly predict a match with exactly 8 total goals. | 0/1 | +650 CHS |

### Progress Rule

```text
Progress increases only when:
- The user predicts the exact total goals of a match.
- The final total goals equal the predicted number.

Example:
Prediction: Total goals = 3
Final result: Argentina 2 - 1 France
Total goals = 3
Challenge completed: Three Goal Match
```

### Important Rule

```text
Penalty shootout goals should not count as match goals.

Only goals from regular time and extra time should be counted,
depending on the betting result rules of the product.
```

---

## 4. Earned CHS Challenges

These challenges are about earning Chance Token through the betting game.

| ID | English Title | Description | Progress Target | Reward |
|---|---|---|---:|---:|
| WC-EARN-01 | First 1000 CHS | Earn 1,000 CHS from World Cup betting rewards. | 0/1000 CHS | +100 CHS |
| WC-EARN-02 | Rising Bettor | Earn 2,000 CHS from World Cup betting rewards. | 0/2000 CHS | +250 CHS |
| WC-EARN-03 | CHS Hunter | Earn 3,000 CHS from World Cup betting rewards. | 0/3000 CHS | +500 CHS |

### Progress Rule

```text
Progress increases when:
- The user earns CHS from successful bets.
- The reward comes from the World Cup betting event.

Progress should not increase from:
- Daily login rewards.
- Referral rewards.
- Manual admin rewards.
- Challenge rewards themselves.
- Other non-betting activities.
```

---

## 5. Special Completion Challenge

This is the final reward for finishing all World Cup betting challenges.

| ID | English Title | Description | Progress Target | Reward |
|---|---|---|---:|---:|
| WC-SPECIAL-01 | World Cup Champion | Complete all World Cup betting challenges. | 0/20 Challenges | +1500 CHS |

### Completion Rule

```text
This challenge is completed when:
- All 20 normal challenges are completed.
- The special challenge itself is not counted inside the 20 normal challenges.

Normal challenge count:
5 Winner Prediction Challenges
4 Team Goal Prediction Challenges
8 Total Match Goals Challenges
3 Earned CHS Challenges

Total normal challenges = 20
Special completion challenge = 1
Total event challenges = 21
```

---

# Final Challenge Count

| Category | Count |
|---|---:|
| Winner Prediction Challenges | 5 |
| Team Goal Prediction Challenges | 4 |
| Total Match Goals Prediction Challenges | 8 |
| Earned CHS Challenges | 3 |
| Special Completion Challenge | 1 |
| Total Challenges | 21 |

---

# Suggested Challenge Card Examples

## Example 1

```text
First Winner
Correctly predict the winning team for the first time.

Progress: 0 / 1
Reward: +50 CHS
Button: Claim Reward
```

## Example 2

```text
Three Goal Match
Correctly predict a match with exactly 3 total goals.

Progress: 0 / 1
Reward: +130 CHS
Button: Claim Reward
```

## Example 3

```text
CHS Hunter
Earn 3,000 CHS from World Cup betting rewards.

Progress: 0 / 3000 CHS
Reward: +500 CHS
Button: Claim Reward
```

## Example 4

```text
World Cup Champion
Complete all World Cup betting challenges.

Progress: 0 / 20 Challenges
Reward: +1500 CHS
Button: Claim Reward
```

---

# Developer Notes

## Challenge Progress Types

```ts
type ChallengeProgressType =
  | "correct_winner_count"
  | "exact_team_goals"
  | "exact_total_goals"
  | "earned_chs_from_betting"
  | "completed_challenge_count";
```

## Challenge Status

```ts
type ChallengeStatus =
  | "locked"
  | "in_progress"
  | "completed"
  | "claimed";
```

## Challenge Data Model

```ts
type WorldCupChallenge = {
  id: string;
  title: string;
  description: string;
  category:
    | "winner_prediction"
    | "team_goal_prediction"
    | "total_goal_prediction"
    | "earned_chs"
    | "special_completion";

  progressType:
    | "correct_winner_count"
    | "exact_team_goals"
    | "exact_total_goals"
    | "earned_chs_from_betting"
    | "completed_challenge_count";

  currentProgress: number;
  targetProgress: number;
  rewardChs: number;
  status: "locked" | "in_progress" | "completed" | "claimed";

  metadata?: {
    exactGoals?: number;
    requiredCompletedChallenges?: number;
  };
};
```

---

# Full Challenge Data

```json
[
  {
    "id": "WC-WIN-01",
    "title": "First Winner",
    "category": "winner_prediction",
    "progressType": "correct_winner_count",
    "targetProgress": 1,
    "rewardChs": 50
  },
  {
    "id": "WC-WIN-02",
    "title": "Winner Streak",
    "category": "winner_prediction",
    "progressType": "correct_winner_count",
    "targetProgress": 2,
    "rewardChs": 100
  },
  {
    "id": "WC-WIN-03",
    "title": "Sharp Winner",
    "category": "winner_prediction",
    "progressType": "correct_winner_count",
    "targetProgress": 3,
    "rewardChs": 150
  },
  {
    "id": "WC-WIN-04",
    "title": "Match Reader",
    "category": "winner_prediction",
    "progressType": "correct_winner_count",
    "targetProgress": 4,
    "rewardChs": 250
  },
  {
    "id": "WC-WIN-05",
    "title": "Winner Master",
    "category": "winner_prediction",
    "progressType": "correct_winner_count",
    "targetProgress": 5,
    "rewardChs": 400
  },
  {
    "id": "WC-TEAM-GOAL-01",
    "title": "One Goal Call",
    "category": "team_goal_prediction",
    "progressType": "exact_team_goals",
    "targetProgress": 1,
    "rewardChs": 80,
    "metadata": { "exactGoals": 1 }
  },
  {
    "id": "WC-TEAM-GOAL-02",
    "title": "Two Goal Call",
    "category": "team_goal_prediction",
    "progressType": "exact_team_goals",
    "targetProgress": 1,
    "rewardChs": 120,
    "metadata": { "exactGoals": 2 }
  },
  {
    "id": "WC-TEAM-GOAL-03",
    "title": "Three Goal Call",
    "category": "team_goal_prediction",
    "progressType": "exact_team_goals",
    "targetProgress": 1,
    "rewardChs": 180,
    "metadata": { "exactGoals": 3 }
  },
  {
    "id": "WC-TEAM-GOAL-04",
    "title": "Four Goal Call",
    "category": "team_goal_prediction",
    "progressType": "exact_team_goals",
    "targetProgress": 1,
    "rewardChs": 300,
    "metadata": { "exactGoals": 4 }
  },
  {
    "id": "WC-TOTAL-GOAL-01",
    "title": "One Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 80,
    "metadata": { "exactGoals": 1 }
  },
  {
    "id": "WC-TOTAL-GOAL-02",
    "title": "Two Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 100,
    "metadata": { "exactGoals": 2 }
  },
  {
    "id": "WC-TOTAL-GOAL-03",
    "title": "Three Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 130,
    "metadata": { "exactGoals": 3 }
  },
  {
    "id": "WC-TOTAL-GOAL-04",
    "title": "Four Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 170,
    "metadata": { "exactGoals": 4 }
  },
  {
    "id": "WC-TOTAL-GOAL-05",
    "title": "Five Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 220,
    "metadata": { "exactGoals": 5 }
  },
  {
    "id": "WC-TOTAL-GOAL-06",
    "title": "Six Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 300,
    "metadata": { "exactGoals": 6 }
  },
  {
    "id": "WC-TOTAL-GOAL-07",
    "title": "Seven Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 450,
    "metadata": { "exactGoals": 7 }
  },
  {
    "id": "WC-TOTAL-GOAL-08",
    "title": "Eight Goal Match",
    "category": "total_goal_prediction",
    "progressType": "exact_total_goals",
    "targetProgress": 1,
    "rewardChs": 650,
    "metadata": { "exactGoals": 8 }
  },
  {
    "id": "WC-EARN-01",
    "title": "First 1000 CHS",
    "category": "earned_chs",
    "progressType": "earned_chs_from_betting",
    "targetProgress": 1000,
    "rewardChs": 100
  },
  {
    "id": "WC-EARN-02",
    "title": "Rising Bettor",
    "category": "earned_chs",
    "progressType": "earned_chs_from_betting",
    "targetProgress": 2000,
    "rewardChs": 250
  },
  {
    "id": "WC-EARN-03",
    "title": "CHS Hunter",
    "category": "earned_chs",
    "progressType": "earned_chs_from_betting",
    "targetProgress": 3000,
    "rewardChs": 500
  },
  {
    "id": "WC-SPECIAL-01",
    "title": "World Cup Champion",
    "category": "special_completion",
    "progressType": "completed_challenge_count",
    "targetProgress": 20,
    "rewardChs": 1500,
    "metadata": { "requiredCompletedChallenges": 20 }
  }
]
```
