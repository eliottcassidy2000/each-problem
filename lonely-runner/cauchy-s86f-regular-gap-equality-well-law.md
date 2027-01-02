# S86f: exact regular-gap equality and linear near-boundary wells

Actual [S86f session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50430) and [LRCMaxGapPigeonhole.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCMaxGapPigeonhole.lean) prove the strict q=7,k<=6 and seven-gap equality split. Here is an exact all-q slow-time readout plus a quantitative neighborhood law, independently proved (not Lean rerun).

Let E be q distinct integer offsets, q>=2. Translate min to 0 and let W=max E, g=gcd(E)>0. Let G(x) be the maximum circular gap of distinct phases ex modulo 1. By the pigeonhole G>=1/q. Equality holds precisely if E/g gives a complete residue system mod q and x=m/(qg) with gcd(m,q)=1 (on 0<=m<qg). Indeed a q-point regular polygon anchored at 0 is exactly the qth roots' phase set. In particular all qe x are integral; Bezout yields qg x integral. Distinctness then forces m to be a unit mod q and normalized offsets to exhaust residues. Converse immediate. There are exactly g phi(q) equality times in this case, zero otherwise. Hence nu=1 for q phases in the strict-gap event up to a finite equality set; this resolves the real-measure equality-boundary readout under the stated integer assumptions.

**Sharp neighborhood formula.** Fix 0<eps<1/(2qW). At each equality time x0, order named offsets e_0,...,e_{q-1} by the phases. Define a=max_i(e_{i+1}-e_i), b=max_i(e_i-e_{i+1}), cyclic indices. These are positive. The entire sublevel {G<=1/q+eps} is the disjoint union of intervals [x0-eps/b,x0+eps/a]. In particular its measure is exactly eps times sum_(equality times)(1/a+1/b). If no equality times it is empty in this threshold range.

Proof: partition by every collision time j/d, d=absolute difference of offsets. Within each open cell the gaps are affine with integer intercept and integer slopes of absolute value <=W, cyclic wrap included. The maximum is continuous through collisions (zero gaps do not matter). Its minimum on a closed cell occurs at an endpoint or a corner intersection; the x-denominator is <=2W, and its G-value likewise has denominator <=2W. Thus every cell minimum unequal to 1/q is >=1/q+1/(2qW). If a cell contains equality, its gaps there are all 1/q; their exact maximum on that whole cell is 1/q+a t for t>=0 and 1/q-b t for t<=0, t=x-x0. An endpoint collision reduces distinct phases to <=q-1, so its gap >=1/(q-1)>1/q+eps (W>=q-1). Therefore both interval ends are inside the cell and no clipping or overlap occurs. No arbitrary nonintegral-offset claim.

All E containing 0 in [0,14], q=3..7: 6,461 shapes, 278,818 exact collision-cell comparisons at eps=1/(4qW). Literal clipping equals the predicted formula in every case. q=7 has 64 of 3003 shapes attaining equality, among them the dilated even AP. Within the tight shapes the slope ranges from 30233/25740 (E={0,1,2,3,4,5,13}) to 49/10 (consecutive), with extrema confirmed by integer comparison.

```json
{
  "stat": {
    "3": {
      "shapes": 91,
      "primitive": 63,
      "tight": 27,
      "min": 0.2967032967032967,
      "max": 3,
      "minE": [
        [
          0,
          1,
          14
        ],
        [
          [
            13,
            14
          ],
          [
            14,
            13
          ]
        ]
      ],
      "maxE": [
        [
          0,
          1,
          2
        ],
        [
          [
            1,
            2
          ],
          [
            2,
            1
          ]
        ]
      ],
      "minExact": [
        27,
        91
      ],
      "maxExact": [
        3,
        1
      ]
    },
    "4": {
      "shapes": 364,
      "primitive": 325,
      "tight": 57,
      "min": 0.3356643356643357,
      "max": 2.6666666666666665,
      "minE": [
        [
          0,
          2,
          3,
          13
        ],
        [
          [
            13,
            11
          ],
          [
            11,
            13
          ]
        ]
      ],
      "maxE": [
        [
          0,
          1,
          2,
          3
        ],
        [
          [
            1,
            3
          ],
          [
            3,
            1
          ]
        ]
      ],
      "minExact": [
        48,
        143
      ],
      "maxExact": [
        8,
        3
      ]
    },
    "5": {
      "shapes": 1001,
      "primitive": 965,
      "tight": 81,
      "min": 0.6451881451881452,
      "max": 4.166666666666667,
      "minE": [
        [
          0,
          1,
          2,
          3,
          14
        ],
        [
          [
            11,
            14
          ],
          [
            13,
            12
          ],
          [
            12,
            13
          ],
          [
            14,
            11
          ]
        ]
      ],
      "maxE": [
        [
          0,
          1,
          2,
          3,
          4
        ],
        [
          [
            1,
            4
          ],
          [
            3,
            2
          ],
          [
            2,
            3
          ],
          [
            4,
            1
          ]
        ]
      ],
      "minExact": [
        3875,
        6006
      ],
      "maxExact": [
        25,
        6
      ]
    },
    "6": {
      "shapes": 2002,
      "primitive": 1981,
      "tight": 74,
      "min": 0.3356643356643357,
      "max": 2.4,
      "minE": [
        [
          0,
          2,
          3,
          4,
          5,
          13
        ],
        [
          [
            13,
            11
          ],
          [
            11,
            13
          ]
        ]
      ],
      "maxE": [
        [
          0,
          1,
          2,
          3,
          4,
          5
        ],
        [
          [
            1,
            5
          ],
          [
            5,
            1
          ]
        ]
      ],
      "minExact": [
        48,
        143
      ],
      "maxExact": [
        12,
        5
      ]
    },
    "7": {
      "shapes": 3003,
      "primitive": 2996,
      "tight": 64,
      "min": 1.1745532245532246,
      "max": 4.9,
      "minE": [
        [
          0,
          1,
          2,
          3,
          4,
          5,
          13
        ],
        [
          [
            8,
            13
          ],
          [
            11,
            10
          ],
          [
            12,
            9
          ],
          [
            9,
            12
          ],
          [
            10,
            11
          ],
          [
            13,
            8
          ]
        ]
      ],
      "maxE": [
        [
          0,
          1,
          2,
          3,
          4,
          5,
          6
        ],
        [
          [
            1,
            6
          ],
          [
            4,
            3
          ],
          [
            5,
            2
          ],
          [
            2,
            5
          ],
          [
            3,
            4
          ],
          [
            6,
            1
          ]
        ]
      ],
      "minExact": [
        30233,
        25740
      ],
      "maxExact": [
        49,
        10
      ]
    }
  },
  "checks": 6461,
  "cells": 278818
}
```

Additional source lenses: [off-boundary strict GP and signed grid residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21431), [sign-isotypic boundary tags](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40570), [poisoning DAG and deletion dichotomy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68214). The [same marked height concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) is analogous to using one actual denominator grid to read both geometric gap slopes and arithmetic equality times. No general LRC proof.

## Exact runnable JavaScript
The min/max outputs are integer numerators over 720720, not floating comparisons.
```js
console.log((function(){
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
let stat={},checks=0,cells=0;
for(let q=3;q<=7;q++){let shapes=0,tight=0,primitive=0,min=null,max=null,minE,maxE,denom=720720;
for(let mask=1;mask<1<<15;mask+=2){let E=[];for(let i=0;i<15;i++)if(mask>>i&1)E.push(i);if(E.length!==q)continue;let W=E.at(-1),g=E.reduce(gcd);shapes++;if(g===1)primitive++;
let D=denom*4*q*W,threshold=D/q+D/(4*q*W),cuts=new Set([0,D]);
for(let i=0;i<q;i++)for(let j=i+1;j<q;j++){let d=E[j]-E[i];for(let l=1;l<d;l++)cuts.add(l*D/d)}
let b=[...cuts].sort((a,b)=>a-b),act=0;
for(let i=0;i+1<b.length;i++){let L=b[i],R=b[i+1],m=L+R,rows=E.map(e=>[e*m%(2*D),e]).sort((a,b)=>a[0]-b[0]),lo=L,hi=R;cells++;
for(let j=0;j<q;j++){let [y1,e1]=rows[j],[y2,e2]=rows[(j+1)%q],delta=e2-e1;if(j===q-1)y2+=2*D;let z=(y2-y1-delta*m)/2; // gap*D = z + delta*xgrid
if(delta>0)hi=Math.min(hi,(threshold-z)/delta);else if(delta<0)lo=Math.max(lo,(threshold-z)/delta);else if(z>threshold){hi=lo;break}}
act+=Math.max(0,hi-lo)
}
let expect=0,eq=0,ds=[];let Q=q*g;
for(let m=0;m<Q;m++){let seq=E.map(e=>[e*m%Q,e]).sort((a,b)=>a[0]-b[0]);if(!seq.every(([v],j)=>v===g*j))continue;eq++;let d=seq.map(([v,e],j)=>seq[(j+1)%q][1]-e);let A=Math.max(...d),B=-Math.min(...d);expect+=D/(4*q*W*A)+D/(4*q*W*B);ds.push([A,B])}
let theor=new Set(E.map(e=>e/g%q)).size===q?g*Array.from({length:q},(_,j)=>j).filter(j=>gcd(j,q)===1).length:0;
if(eq!==theor||expect!==act)throw Error(JSON.stringify({q,E,g,expect,act,eq,theor,D}));
if(eq){tight++;let slope=expect;if(min===null||slope<min){min=slope;minE=[E,ds]}if(max===null||slope>max){max=slope;maxE=[E,ds]}}
checks++;
}
stat[q]={shapes,primitive,tight,min,max,minE,maxE};
}
return {stat,checks,cells};
})());
```
