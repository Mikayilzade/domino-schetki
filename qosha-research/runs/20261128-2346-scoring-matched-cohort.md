# 2026-11-28 23:46 Asia/Baku — scoring replay and matched tournament

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. GitHub source fetched from main; executed in isolated V8 CommonJS adapter, not native Node checkout. Read README, RULES, EXPERIMENTS, RESULTS and STATUS, gameplay and hidden-world gates. Native gates remain unexecuted; branch unlock, block allocation and loneZero remain provisional.

## Scoring regression replay

30265 assertion calls; strict scalar equality, JSON structural equality, truthiness and exception adapter. Existing fixtures, not independent gameplay. Results:

```json
{
  "score-minus-regression.js": {
    "passed": true,
    "engine": "qosha-research-0.5.3",
    "deals": 0,
    "minusCases": 8,
    "floorCases": 4,
    "terminalCases": 3,
    "minusValues": [
      -10,
      -20,
      -30,
      -40
    ],
    "blockWinner": "unassigned/provisional"
  },
  "pure-scoring-exhaustive-test.js": {
    "passed": true,
    "schema": "qosha-pure-scoring-exhaustive/v1",
    "engine": "qosha-research-0.5.3",
    "minusCases": 98,
    "nonDoubleCases": 7609,
    "floorCases": 11211,
    "deals": 0,
    "seeds": [],
    "strategies": [],
    "limitation": "Pure arithmetic only; no branch legality, block allocation, or physical score-event order is inferred."
  },
  "block-boundary-regression.js": {
    "passed": true,
    "schema": "qosha-block-boundary-regression/v1",
    "engine": "qosha-research-0.5.3",
    "deals": 0,
    "playersChecked": [
      3,
      5
    ],
    "checks": 41,
    "blockWinner": "unassigned",
    "limitation": "coded pass threshold and pip remainders only; no physical block winner/tie/scoring authentication"
  }
}
```

## Provisional matched strategy cohort

600 deterministic deal seeds 28114600..28115199, three seat rotations each; later-round initializer previousWinnerIndex=seed%3, canonical branch tie-break, default coded branch model. No block winner assigned; finish rate is not match first-place rate. Historical 180,000 rounds excluded. No confidence interval calculated; rotations are correlated, no pooling with prior cohorts. Starting/ending doubles and regret not measured in this runner. No new physical rule claims.

```json
{
  "engine": "qosa-research-0.5.3",
  "startSeed": 28114600,
  "count": 600,
  "maxTurns": 200,
  "seeds": "28114600..28115199",
  "strategies": [
    "moderate-double-hold",
    "min-hand-pips",
    "fast-doubles"
  ],
  "rounds": 1800,
  "finishes": 1737,
  "blocks": 63,
  "unresolved": 0,
  "turnTotal": 43557,
  "openingPolicy": "initializer default; same deal/opening across rotations",
  "blockWinnerPolicy": "not assigned",
  "byStrategy": {
    "moderate-double-hold": {
      "appearances": 1800,
      "finishWins": 742,
      "choicePoints": 11389,
      "actions": 13303,
      "actionTypes": {
        "single": 10402,
        "double-sequence": 2768,
        "mixed-finish": 133
      },
      "minusWins": {
        "0": 607,
        "-10": 131,
        "-20": 4,
        "-30": 0,
        "-40": 0
      },
      "finishWinRate": 0.4122222222222222,
      "meanFinalPips": 2.9227777777777777,
      "medianFinalPips": 2,
      "choiceRate": 0.856122679094941
    },
    "min-hand-pips": {
      "appearances": 1800,
      "finishWins": 615,
      "choicePoints": 11096,
      "actions": 13050,
      "actionTypes": {
        "single": 10077,
        "double-sequence": 2860,
        "mixed-finish": 113
      },
      "minusWins": {
        "0": 502,
        "-10": 112,
        "-20": 1,
        "-30": 0,
        "-40": 0
      },
      "finishWinRate": 0.3416666666666667,
      "meanFinalPips": 3.9,
      "medianFinalPips": 3,
      "choiceRate": 0.8502681992337164
    },
    "fast-doubles": {
      "appearances": 1800,
      "finishWins": 380,
      "choicePoints": 11085,
      "actions": 12834,
      "actionTypes": {
        "single": 9634,
        "double-sequence": 3184,
        "mixed-finish": 16
      },
      "minusWins": {
        "0": 364,
        "-10": 16,
        "-20": 0,
        "-30": 0,
        "-40": 0
      },
      "finishWinRate": 0.2111111111111111,
      "meanFinalPips": 5.252222222222223,
      "medianFinalPips": 4,
      "choiceRate": 0.8637213651238896
    }
  },
  "meanTurns": 24.198333333333334
}
```

Next: complete native checkout preflight and both gates; test alternate branch model on identical seeds, with deal-clustered contrasts. No live PWA or Actions changes.