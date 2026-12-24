# S250: exact common K33 interval and all two-speed obstructions

Source: [actual 21,913 packet-bank audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_branch_kernel_orientation_codex_s250.out), [named rows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_adversarial_counterexample_gauntlet_codex_s148.py), and [classifier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_labelled_packet_counterexample_classifier_codex_20260624.py).

The archived three K33-state-lift rows are not hypothetical: AP13 with swaps 12→36, (10,12)→(20,36), (12,13)→(26,36). Their exact union U is the 15-speed set {1..11,13,20,26,36}. At fixed threshold 1/14 the common strict set is I union (1−I), I=(29/70,209/504), width 1/2520 each. Its maximum is exactly 3/41 at 17/41 and 24/41, first strict rational denominator 41. Thus all three named debts have a common literal positive-time certificate, rather than mere declared discharges. The near/K33 row already forces the same interval and maximum. This does not close THM-572 for arbitrary state-lift rows.

Replay exact endpoint and pair-apex enumeration: every linear piece of the lower envelope of distance-to-integer tents has extrema at a single tent peak or intersection of oppositely sloped pieces, hence denominator divides v+w (including v=w). Safe components use the sorted endpoints (14j±1)/(14v).
```json
{
  "out": [
    {
      "name": "near/K33",
      "s": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        13,
        36
      ],
      "M": [
        3,
        41
      ],
      "peaks": [
        "17/41",
        "24/41"
      ],
      "safe": [
        [
          [
            29,
            70
          ],
          [
            209,
            504
          ]
        ],
        [
          [
            295,
            504
          ],
          [
            41,
            70
          ]
        ]
      ],
      "first": {
        "q": 41,
        "ps": [
          17,
          24
        ]
      }
    },
    {
      "name": "P10+K33",
      "s": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        11,
        13,
        20,
        36
      ],
      "M": [
        2,
        27
      ],
      "peaks": [
        "8/27",
        "19/27"
      ],
      "safe": [
        [
          [
            29,
            98
          ],
          [
            83,
            280
          ]
        ],
        [
          [
            29,
            70
          ],
          [
            209,
            504
          ]
        ],
        [
          [
            295,
            504
          ],
          [
            41,
            70
          ]
        ],
        [
          [
            197,
            280
          ],
          [
            69,
            98
          ]
        ]
      ],
      "first": {
        "q": 27,
        "ps": [
          8,
          19
        ]
      }
    },
    {
      "name": "two-drop",
      "s": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        26,
        36
      ],
      "M": [
        3,
        37
      ],
      "peaks": [
        "3/37",
        "34/37"
      ],
      "safe": [
        [
          [
            1,
            14
          ],
          [
            27,
            364
          ]
        ],
        [
          [
            29,
            364
          ],
          [
            41,
            504
          ]
        ],
        [
          [
            29,
            70
          ],
          [
            209,
            504
          ]
        ],
        [
          [
            295,
            504
          ],
          [
            41,
            70
          ]
        ],
        [
          [
            463,
            504
          ],
          [
            335,
            364
          ]
        ],
        [
          [
            337,
            364
          ],
          [
            13,
            14
          ]
        ]
      ],
      "first": {
        "q": 25,
        "ps": [
          2,
          23
        ]
      }
    }
  ],
  "all": {
    "U": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      20,
      26,
      36
    ],
    "M": [
      3,
      41
    ],
    "peaks": [
      "17/41",
      "24/41"
    ],
    "safe": [
      [
        [
          29,
          70
        ],
        [
          209,
          504
        ]
      ],
      [
        [
          295,
          504
        ],
        [
          41,
          70
        ]
      ]
    ],
    "first": {
      "q": 41,
      "ps": [
        17,
        24
      ]
    }
  }
}
```

## Unbounded single extension classification
For v positive, full common I is preserved iff for an integer j,
(14j+1)/(14v) ≤ 29/70 < 209/504 ≤ (14j+13)/(14v).
This forces v≤2160 by interval length, and exactly 943 integers satisfy it, largest2105 (including the existing 15 speeds, so 928 novel). A single v kills the common strict set iff I lies in one danger band [(14j−1)/(14v),(14j+1)/(14v)], forcing v≤360. Exactly 27:
[12,17,24,29,41,53,58,65,70,82,94,99,111,123,135,140,152,164,181,193,205,222,234,263,275,304,345].
Every other v leaves a nonempty strict set. Any number of added speeds retains the exact maximum 3/41 iff each added v avoids residues {0,±29,±17} mod41: 17 is a unit, 17⁻¹=29, and the common maximum has only two symmetric times. This is an infinite arbitrary-cardinality extension family at the *fixed* threshold, not a higher-order LRC statement.

## The complete two-speed minimal obstruction atlas
Take distinct new speeds v<w outside U, neither killing I individually. Their union destroys the common strict set exactly when their open safe subintervals of I do not intersect. There are exactly **3397** pairs. Min sum 152 at (46,106), min maximum106 attained only by (46,106),(87,106), largest possible w=3845 uniquely (386,3845). Thus the genuine two-speed obstruction is bounded even though speeds were unrestricted.

Proof of finite enumeration: let L=|I|=1/2520. For 720<v≤2520, one period contains I and danger measure is at most 1/(7v)<L/2. For v>2520, partition I into floor(vL) whole periods and a remainder; danger mass ≤(floor(vL)+1)/(7v)≤2L/7<L/2. Thus two speeds both >720 cannot cover I. Enumerate v≤720. For each surviving safe component J of v, w must cover its entire interior by a single closed danger band. Consequently w≤floor(1/(7 max |J|)). Max finite bound over examined v was3860. Test all remaining integers via exact interval intersection. No heuristic height cutoff. 125472 candidates after excluding already killing singles; independent danger containment and interval intersection implementations agree. For (386,3845), v leaves (29/70,2239/5404); it is disjoint from the latter's two surviving intervals.

```js
const I=[[29,70],[209,504]], U=new Set([1,2,3,4,5,6,7,8,9,10,11,13,20,26,36]), cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function safe(v) {
  let out=[];
  for(let k=Math.floor(29*v/70)-1;k<=Math.floor(209*v/504)+1;k++){
    let a=[14*k+1,14*v],b=[14*k+13,14*v];
    if(cmp(a,I[0])<0)a=I[0]; if(cmp(b,I[1])>0)b=I[1];
    if(cmp(a,b)<0)out.push([a,b]);
  } return out;
}
let pairs=[],tests=0,Bmax=0;
for(let v=1;v<=720;v++){
 if(U.has(v))continue;
 let S=safe(v); if(!S.length)continue;
 let B=Math.min(...S.map(([a,b])=>Math.floor(a[1]*b[1]/(7*(b[0]*a[1]-a[0]*b[1])))));
 Bmax=Math.max(Bmax,B);
 for(let w=v+1;w<=B;w++){
   if(U.has(w))continue;let T=safe(w);if(!T.length)continue;tests++;
   if(!S.some(([a,b])=>T.some(([c,d])=>cmp(a,d)<0&&cmp(c,b)<0)))pairs.push([v,w]);
 }
}
console.log(pairs.length,tests,Bmax,Math.max(...pairs.map(p=>p[1])));
```
All arithmetic in this replay is exact integer within safe IEEE range (largest endpoint denominator 54040); the division for bounds is flooring a ratio of small positive integers.

Roots: S32 Farey cusp width, S45 divisor coverage budget, S52 critical outsider speed separation. Peer [Klein S267](https://github.com/eliottcassidy2000/each-problem/commit/0d6efff3e4591f440581943cd9962828e4d07353) uses actual open-interval lengths to reduce an unbounded two-hole family. Our K33 exact common interval also bounds every possible minimal two-speed attack, but here both rows and threshold are held fixed. [S249](https://github.com/eliottcassidy2000/each-problem/commit/b02a50ca036d01682412256d2bf38a159163026a) says literal certificates, not named debts, are needed. This supplies them for three actual finite states plus an exact perturbation bound.
