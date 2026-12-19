# 2026-12-19 19:51 Asia/Baku — deal-clustered urgent defense audit

Engine qosha-research-0.5.3 / qosa-1.0.0. Source [runner](../simulator/urgent-seat-strata-20261219-1853.js), blob d495be17c139e671d73dd7b1ed197b27d9638671. Reanalysis of 2000 fresh attempted seeds 61949100..61951099, 1778 eligible deals, 128016 existing continuations; no new deals or rollouts. Six matched arms, 12 pass-consistent snapshot draws per eligible deal, random legal continuation opponents. Excludes overlapping first 100 seeds. Each deal is the uncertainty unit, not each rollout. Approximate unadjusted normal 95% intervals; exploratory strata and multiple comparisons, not independent replication. First finish not match win. Global-ever-open provisional, no choice likelihood, native gates or block allocation. Cumulative recent subtotal remains 202688, legacy 180000 separate. Median/length not available by stratum from paired rows.

## Practical candidate — «Не подставь дальнему»
When far seat has one tile and next seat has more than one, inspect what next seat can legally play after your move, and whether that exposes a finish for the far seat. Prefer avoiding this over next-seat-only defense; immediate own finish overrides. No specific own tile required beyond multiple legal choices. Use public unseen tiles and pass history; exact probabilities require allocation enumeration. If no safer action, fall back to baseline. This is empirical, not forced defense; simple proxy and worst-case mobile alternatives are compared below. Next: independent holdout against nonrandom opponents, and alternate branch semantics; then catalog only if robust. No live files or Actions changed.

## Results
```json
{
  "next": {
    "deals": 208,
    "safe": {
      "finish": {
        "baseline": 0.3185096153846155,
        "alternative": 0.33854166666666663,
        "delta": 0.020032051282051284,
        "ci95": [
          0.0016393016923539686,
          0.0384248008717486
        ],
        "positive": 13,
        "negative": 3
      },
      "ownMinusPoints": {
        "baseline": -2.063301282051282,
        "alternative": -2.0713141025641026,
        "delta": -0.008012820512820514,
        "ci95": [
          -0.023717948717948675,
          0.007692307692307646
        ],
        "positive": 0,
        "negative": 1
      },
      "pips": {
        "baseline": 4.018830128205128,
        "alternative": 3.9827724358974352,
        "delta": -0.036057692307692304,
        "ci95": [
          -0.19725853925232456,
          0.12514315463693992
        ],
        "positive": 14,
        "negative": 18
      },
      "opponentMinus": {
        "baseline": 0.0028044871794871795,
        "alternative": 0.0028044871794871795,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "both": {
      "finish": {
        "baseline": 0.3185096153846155,
        "alternative": 0.33854166666666663,
        "delta": 0.020032051282051284,
        "ci95": [
          0.0016393016923539686,
          0.0384248008717486
        ],
        "positive": 13,
        "negative": 3
      },
      "ownMinusPoints": {
        "baseline": -2.063301282051282,
        "alternative": -2.0713141025641026,
        "delta": -0.008012820512820514,
        "ci95": [
          -0.023717948717948675,
          0.007692307692307646
        ],
        "positive": 0,
        "negative": 1
      },
      "pips": {
        "baseline": 4.018830128205128,
        "alternative": 3.9827724358974352,
        "delta": -0.036057692307692304,
        "ci95": [
          -0.19725853925232456,
          0.12514315463693992
        ],
        "positive": 14,
        "negative": 18
      },
      "opponentMinus": {
        "baseline": 0.0028044871794871795,
        "alternative": 0.0028044871794871795,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "mobile": {
      "finish": {
        "baseline": 0.3185096153846155,
        "alternative": 0.3417467948717948,
        "delta": 0.023237179487179484,
        "ci95": [
          0.0038626006832795934,
          0.042611758291079375
        ],
        "positive": 14,
        "negative": 3
      },
      "ownMinusPoints": {
        "baseline": -2.063301282051282,
        "alternative": -2.0713141025641026,
        "delta": -0.008012820512820514,
        "ci95": [
          -0.023717948717948675,
          0.007692307692307646
        ],
        "positive": 0,
        "negative": 1
      },
      "pips": {
        "baseline": 4.018830128205128,
        "alternative": 3.9811698717948714,
        "delta": -0.037660256410256415,
        "ci95": [
          -0.1988850507378916,
          0.12356453791737876
        ],
        "positive": 14,
        "negative": 19
      },
      "opponentMinus": {
        "baseline": 0.0028044871794871795,
        "alternative": 0.0028044871794871795,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "minusSpecific": {
      "finish": {
        "baseline": 0.3185096153846155,
        "alternative": 0.3417467948717948,
        "delta": 0.023237179487179484,
        "ci95": [
          0.0038626006832795934,
          0.042611758291079375
        ],
        "positive": 14,
        "negative": 3
      },
      "ownMinusPoints": {
        "baseline": -2.063301282051282,
        "alternative": -2.0713141025641026,
        "delta": -0.008012820512820514,
        "ci95": [
          -0.023717948717948675,
          0.007692307692307646
        ],
        "positive": 0,
        "negative": 1
      },
      "pips": {
        "baseline": 4.018830128205128,
        "alternative": 3.9811698717948714,
        "delta": -0.037660256410256415,
        "ci95": [
          -0.1988850507378916,
          0.12356453791737876
        ],
        "positive": 14,
        "negative": 19
      },
      "opponentMinus": {
        "baseline": 0.0028044871794871795,
        "alternative": 0.0028044871794871795,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "simple": {
      "finish": {
        "baseline": 0.3185096153846155,
        "alternative": 0.3245192307692308,
        "delta": 0.006009615384615382,
        "ci95": [
          -0.007439342166493843,
          0.01945857293572461
        ],
        "positive": 6,
        "negative": 3
      },
      "ownMinusPoints": {
        "baseline": -2.063301282051282,
        "alternative": -2.063301282051282,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 4.018830128205128,
        "alternative": 4.042467948717948,
        "delta": 0.02363782051282052,
        "ci95": [
          -0.08756591373520906,
          0.1348415547608501
        ],
        "positive": 11,
        "negative": 11
      },
      "opponentMinus": {
        "baseline": 0.0028044871794871795,
        "alternative": 0.0028044871794871795,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    }
  },
  "far": {
    "deals": 1371,
    "safe": {
      "finish": {
        "baseline": 0.1644176999756869,
        "alternative": 0.1644176999756869,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "ownMinusPoints": {
        "baseline": -0.6406515925115488,
        "alternative": -0.6406515925115488,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 5.117736445416972,
        "alternative": 5.13232433746657,
        "delta": 0.014587892049598834,
        "ci95": [
          -0.00008115638610399316,
          0.029256940485301662
        ],
        "positive": 6,
        "negative": 1
      },
      "opponentMinus": {
        "baseline": 0.016836858740578654,
        "alternative": 0.015378069535618774,
        "delta": -0.0014587892049598833,
        "ci95": [
          -0.0028154290931445133,
          -0.00010214931677525311
        ],
        "positive": 0,
        "negative": 5
      }
    },
    "both": {
      "finish": {
        "baseline": 0.1644176999756869,
        "alternative": 0.2040481400437637,
        "delta": 0.039630440068076825,
        "ci95": [
          0.03052448905945008,
          0.04873639107670357
        ],
        "positive": 138,
        "negative": 26
      },
      "ownMinusPoints": {
        "baseline": -0.6406515925115488,
        "alternative": -0.6673960612691466,
        "delta": -0.02674446875759786,
        "ci95": [
          -0.05585385387231706,
          0.0023649163571213376
        ],
        "positive": 1,
        "negative": 5
      },
      "pips": {
        "baseline": 5.117736445416972,
        "alternative": 5.079807926088015,
        "delta": -0.037928519328956974,
        "ci95": [
          -0.13205765396821204,
          0.05620061531029808
        ],
        "positive": 164,
        "negative": 168
      },
      "opponentMinus": {
        "baseline": 0.016836858740578654,
        "alternative": 0.01604668125455872,
        "delta": -0.0007901774860199368,
        "ci95": [
          -0.001888146641515591,
          0.0003077916694757171
        ],
        "positive": 0,
        "negative": 2
      }
    },
    "mobile": {
      "finish": {
        "baseline": 0.1644176999756869,
        "alternative": 0.20331874544128378,
        "delta": 0.03890104546559688,
        "ci95": [
          0.02978627925097408,
          0.048015811680219685
        ],
        "positive": 137,
        "negative": 28
      },
      "ownMinusPoints": {
        "baseline": -0.6406515925115488,
        "alternative": -0.6673960612691466,
        "delta": -0.02674446875759786,
        "ci95": [
          -0.05585385387231706,
          0.0023649163571213376
        ],
        "positive": 1,
        "negative": 5
      },
      "pips": {
        "baseline": 5.117736445416972,
        "alternative": 5.085035254072454,
        "delta": -0.03270119134451737,
        "ci95": [
          -0.1302598698371678,
          0.06485748714813305
        ],
        "positive": 179,
        "negative": 178
      },
      "opponentMinus": {
        "baseline": 0.016836858740578654,
        "alternative": 0.01604668125455872,
        "delta": -0.0007901774860199368,
        "ci95": [
          -0.001888146641515591,
          0.0003077916694757171
        ],
        "positive": 0,
        "negative": 2
      }
    },
    "minusSpecific": {
      "finish": {
        "baseline": 0.1644176999756869,
        "alternative": 0.20331874544128378,
        "delta": 0.03890104546559688,
        "ci95": [
          0.02978627925097408,
          0.048015811680219685
        ],
        "positive": 137,
        "negative": 28
      },
      "ownMinusPoints": {
        "baseline": -0.6406515925115488,
        "alternative": -0.6673960612691466,
        "delta": -0.02674446875759786,
        "ci95": [
          -0.05585385387231706,
          0.0023649163571213376
        ],
        "positive": 1,
        "negative": 5
      },
      "pips": {
        "baseline": 5.117736445416972,
        "alternative": 5.098893751519573,
        "delta": -0.01884269389739849,
        "ci95": [
          -0.11731928340029185,
          0.07963389560549489
        ],
        "positive": 184,
        "negative": 178
      },
      "opponentMinus": {
        "baseline": 0.016836858740578654,
        "alternative": 0.015378069535618774,
        "delta": -0.0014587892049598833,
        "ci95": [
          -0.0028154290931445133,
          -0.00010214931677525311
        ],
        "positive": 0,
        "negative": 5
      }
    },
    "simple": {
      "finish": {
        "baseline": 0.1644176999756869,
        "alternative": 0.18076829564794555,
        "delta": 0.01635059567225869,
        "ci95": [
          0.009211628870361033,
          0.023489562474156345
        ],
        "positive": 87,
        "negative": 30
      },
      "ownMinusPoints": {
        "baseline": -0.6406515925115488,
        "alternative": -0.6388281060053489,
        "delta": 0.0018234865061998542,
        "ci95": [
          -0.019924229361601934,
          0.023571202374001645
        ],
        "positive": 2,
        "negative": 2
      },
      "pips": {
        "baseline": 5.117736445416972,
        "alternative": 5.086433260393873,
        "delta": -0.0313031850230975,
        "ci95": [
          -0.1107975889438422,
          0.048191218897647194
        ],
        "positive": 169,
        "negative": 131
      },
      "opponentMinus": {
        "baseline": 0.016836858740578654,
        "alternative": 0.01604668125455872,
        "delta": -0.0007901774860199367,
        "ci95": [
          -0.0017792589928200412,
          0.0001989040207801677
        ],
        "positive": 0,
        "negative": 3
      }
    }
  },
  "both": {
    "deals": 199,
    "safe": {
      "finish": {
        "baseline": 0.15577889447236182,
        "alternative": 0.15577889447236182,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "ownMinusPoints": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 4.4120603015075375,
        "alternative": 4.678391959798995,
        "delta": 0.2663316582914573,
        "ci95": [
          0.09677187480453892,
          0.43589144177837563
        ],
        "positive": 24,
        "negative": 4
      },
      "opponentMinus": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "both": {
      "finish": {
        "baseline": 0.15577889447236182,
        "alternative": 0.15577889447236182,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "ownMinusPoints": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 4.4120603015075375,
        "alternative": 4.36180904522613,
        "delta": -0.05025125628140704,
        "ci95": [
          -0.13604649506117036,
          0.035543982498356295
        ],
        "positive": 2,
        "negative": 4
      },
      "opponentMinus": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "mobile": {
      "finish": {
        "baseline": 0.15577889447236182,
        "alternative": 0.15577889447236182,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "ownMinusPoints": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 4.4120603015075375,
        "alternative": 4.36180904522613,
        "delta": -0.05025125628140704,
        "ci95": [
          -0.13604649506117036,
          0.035543982498356295
        ],
        "positive": 2,
        "negative": 4
      },
      "opponentMinus": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "minusSpecific": {
      "finish": {
        "baseline": 0.15577889447236182,
        "alternative": 0.15577889447236182,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "ownMinusPoints": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 4.4120603015075375,
        "alternative": 4.36180904522613,
        "delta": -0.05025125628140704,
        "ci95": [
          -0.13604649506117036,
          0.035543982498356295
        ],
        "positive": 2,
        "negative": 4
      },
      "opponentMinus": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    },
    "simple": {
      "finish": {
        "baseline": 0.15577889447236182,
        "alternative": 0.15577889447236182,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "ownMinusPoints": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      },
      "pips": {
        "baseline": 4.4120603015075375,
        "alternative": 4.457286432160804,
        "delta": 0.04522613065326633,
        "ci95": [
          -0.05281761651229552,
          0.1432698778188282
        ],
        "positive": 16,
        "negative": 3
      },
      "opponentMinus": {
        "baseline": 0,
        "alternative": 0,
        "delta": 0,
        "ci95": [
          0,
          0
        ],
        "positive": 0,
        "negative": 0
      }
    }
  }
}
```

Reproduce from source output JSON:
```js
function audit(data){const rows=data.paired.filter(r=>r[0]>=61949100&&r[0]<=61951099);if(new Set(rows.map(r=>r[0])).size!==rows.length||rows.some(r=>r.length!==27||r[1]!==12))throw Error("invalid rows");const out={};for(const g of ["next","far","both"]){let rs=rows.filter(r=>r[26]===g);out[g]={deals:rs.length};for(const [name,j] of [["safe",6],["both",10],["mobile",14],["minusSpecific",18],["simple",22]]){let a={};for(const [metric,k] of [["finish",0],["ownMinusPoints",1],["pips",2],["opponentMinus",3]]){let ds=rs.map(r=>(r[j+k]-r[2+k])/r[1]),n=ds.length,m=ds.reduce((a,b)=>a+b,0)/n,se=Math.sqrt(ds.reduce((a,b)=>a+(b-m)**2,0)/(n-1)/n);a[metric]={baseline:rs.reduce((s,r)=>s+r[2+k]/r[1],0)/n,alternative:rs.reduce((s,r)=>s+r[j+k]/r[1],0)/n,delta:m,ci95:[m-1.96*se,m+1.96*se],positive:ds.filter(x=>x>0).length,negative:ds.filter(x=>x<0).length};}out[g][name]=a;}}return out}
```
