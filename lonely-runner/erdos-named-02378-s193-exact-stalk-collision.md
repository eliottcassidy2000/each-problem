# S193 — exact largest-stalk descent fails outside the 639-row bank

Source [S193 commit](https://github.com/eliottcassidy2000/math/commit/9bb65e70a60f1303e2d34078171496fc7071083c), [source script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_safe_component_stalk_codex_s193.py). The target word MFCMMCCFFFCCC has no mixed-route fibers among 639 archived rows with the exact stalk key. That empirical purity does not extend to unrestricted rows of the target word.

## One literal exact key, two theorem routes and two global peaks

Take
A=(1,2,3,4,5,6,7,8,9,10,26,123,1512);
B=(1,2,3,4,5,6,7,8,9,10,39,110,1512).

Both use the same target automatic word, sorted multiset of (speed mod14, automatic letter), and ordered terminal F/M flags. Indeed each replaces the last two core values by two C-letter numbers with residues 11 and 12, and the common tail is C-letter with residue 0. Both have exactly 132 full-circle strict components. The largest component selected by S193's (length,-left) tie-break is literally the same interval:
(1513/21168,1525/21168), length 1/1764. The physical endpoint owner is 1512 in both, + on the left, - on the right. The maximum on this interval is 109/1513 attained at t=109/1513, with physical active speeds 1 and 1512. No hidden multiplicity or phase translation is involved.

S193 exact_key agrees in every field (open, count132, exact length, residue owner word 0+ -> {0-,1+} -> 0-, exact local peak height). Even retaining actual coordinates and names of all three active owners does not split it. But:

* A has q_threshold=11 (no speed multiple of11) and M=1/11, reached at every nonzero j/11, Q-WITNESS by the archived classifier.
* B has q_threshold=15 (all 2..14 have a multiple; 11 is carried by110, 12/14 by1512, 13 by39), and M=10/111, attained at 10/111 and its reflection. B is strictly open but not Q-WITNESS under the archive's rule.
* Total strict-safe measures differ: A 1819487/28206360, B 416/6615. Thus barcode mass and global height do not descend from the exact largest stalk either.

Exact certification: for any row, sort danger arc endpoints (14k±1)/(14w) and subtract their closed bands from [0,1/2], then reflect (speed2 forbids 1/2). An exact global maximum of the distance lower envelope occurs at a/(u+v) or a/|u−v|, including u=v for cusps. Both calculations use integer cross-products. The largest bar is full fast safe width 6/(7w), hence no bar can be longer. Speed1 forbids t<=1/14; the first complete fast bar starts at (k+1/14)/w, k=ceil((w−1)/14). On it the lower envelope is <=min(t,||wt||), whose largest possible value is (k+1)/(w+1), reached by the actual slow row since all other speeds have strict larger distance there. Endpoints are strictly inside the first slow safe component, so tail ownership is unique.

The two coarse residual pairs in the original bank are closed individually with the S192/S188 one-hole formula: 13→159 and 118 use t=1/13; 13→117 and104 have K=9,8, use t=K/(13K+1) (9/118 and 8/105). All are strict. This does not rescue a universal route-pure stalk.

## Exact finite collision span at fixed slow cores

Fix slow cores A0=1..10 plus 26,123 and B0=1..10 plus 39,110. For any tail w>123, each half-circle slow safe interval (l,h) meets exactly
ceil(wh−1/14) − floor(wl−13/14) − 1
fast safe components, since lower endpoint must be <h and upper endpoint >l. The integer count differs from w(h−l) by a number between −1/7 and 13/7. This preserves actual count rather than a histogram approximation.

A0 has 11 half-gap components and full safe measure 58957/783510, B0 13 half gaps and 1583/21560. Difference delta>0. Equal full component count forces w*delta <= (2*11+26*13)/7=360/7, hence w<=28191. No larger tail can have the same count for these cores. Checking that full finite range for common tails w=0 mod14 of C-letter type, requiring first full bar strictly inside both first slow gaps and the same actual two active peak owners, and q(A)=11 versus q(B)>=14 yields exactly eight tails:

[{"w":1512,"C":132,"qa":11,"qb":15},{"w":1596,"C":138,"qa":11,"qb":15},{"w":1680,"C":142,"qa":11,"qb":17},{"w":1932,"C":166,"qa":11,"qb":15},{"w":2100,"C":172,"qa":11,"qb":16},{"w":2436,"C":202,"qa":11,"qb":15},{"w":3192,"C":256,"qa":11,"qb":15},{"w":4788,"C":378,"qa":11,"qb":15}]

This is an all-height classification for these additional explicit promises, not a global minimal stalk counterexample. Among them w=1512 is the first. Mere component-count equality (before local and route tests) occurs for 55 C-letter tails in that residue class.

Two more independently found examples: w1386, q12 vs15 but global M agrees; w1456, q11 vs12 and global M differs. The w1512 pair combines both distinctions. No conjecture disproof is asserted, just the failure of the proposed exact local quotient.

## Archive/peer bridges

* [S179 actual persistence peak](https://github.com/eliottcassidy2000/each-problem/commit/0cf7bbda2b713d3126ce23212e414e8f0d6b3d9d) distinguishes width-selected and height-selected bars; here the same physical local max leaves different remote maxima.
* [S189 two-scale fragment count](https://github.com/eliottcassidy2000/each-problem/commit/b37dc9e6a12de1a8e37a29f9e8172c3636655891) retains slow endpoint fragments; the affine count with exact floor/ceil gives an absolute finite collision horizon.
* [S190 common-clock repair](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a) shows equality of scalar peaks need not imply common time; this pair goes in the opposite direction, same marked local time need not determine global peak or route.
* Peer [Euclid S18 joint determinant law](https://github.com/eliottcassidy2000/each-problem/commit/9c8845a8c3a43e61d9be2682b4583bb467f25469) distinguishes formal ranks and actual named projections. [Shannon S304-S306](https://github.com/eliottcassidy2000/each-problem/commit/897c9756449ff0aea3af5f401fbac89b6d5b8b92) reverses dominance when discarding run weights; here equal bar counts also discard critical weighting. [Klein's blind moment order](https://github.com/eliottcassidy2000/each-problem/commit/0a026dcff16a9c249b10d6d905f5d60cc6208be5) is a different exact observer obstruction.

## Exact controls

Three discovered pairs and independent full-interval and full-peak controls:
```json
[
  {
    "hit": {
      "cores": 132,
      "checked": 11056,
      "hit": {
        "w": 1386,
        "k": 99,
        "l": [
          1387,
          19404
        ],
        "h": [
          1399,
          19404
        ],
        "t": [
          100,
          1387
        ],
        "C": 128,
        "A": [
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
          26,
          193,
          1386
        ],
        "QA": 12,
        "B": [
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
          39,
          96,
          1386
        ],
        "QB": 15
      }
    },
    "verification": [
      {
        "count": 128,
        "max": "1/1617",
        "first": [
          "1387/19404",
          "1399/19404"
        ],
        "mu": "33130997/486846360",
        "P": "973692720",
        "M": "126/1387",
        "T": [
          "126/1387"
        ],
        "firstCoreG": [
          [
            "1387/19404",
            "1399/19404"
          ],
          [
            "1415/19404",
            "1427/19404"
          ],
          [
            "1429/19404",
            "27/364"
          ],
          [
            "29/364",
            "1553/19404"
          ],
          [
            "1555/19404",
            "1567/19404"
          ],
          [
            "523/6468",
            "527/6468"
          ],
          [
            "1583/19404",
            "145/1764"
          ],
          [
            "1597/19404",
            "223/2702"
          ],
          [
            "225/2702",
            "541/6468"
          ],
          [
            "1625/19404",
            "1637/19404"
          ]
        ]
      },
      {
        "count": 128,
        "max": "1/1617",
        "first": [
          "1387/19404",
          "1399/19404"
        ],
        "mu": "668849/10090080",
        "P": "20180160",
        "M": "126/1387",
        "T": [
          "126/1387"
        ],
        "firstCoreG": [
          [
            "1387/19404",
            "1399/19404"
          ],
          [
            "33/448",
            "131/1764"
          ],
          [
            "481/6468",
            "485/6468"
          ],
          [
            "1457/19404",
            "41/546"
          ],
          [
            "43/546",
            "171/2156"
          ],
          [
            "1541/19404",
            "1553/19404"
          ],
          [
            "1555/19404",
            "1567/19404"
          ],
          [
            "523/6468",
            "527/6468"
          ],
          [
            "1583/19404",
            "145/1764"
          ],
          [
            "1597/19404",
            "37/448"
          ]
        ]
      },
      {
        "count": 28,
        "max": "6/1351",
        "first": [
          "225/2702",
          "237/2702"
        ],
        "mu": "1165949/14752920",
        "P": "29505840",
        "M": "1/11",
        "T": [
          "1/11",
          "2/11",
          "3/11",
          "4/11",
          "5/11"
        ],
        "firstCoreG": [
          [
            "1/14",
            "195/2702"
          ],
          [
            "197/2702",
            "27/364"
          ],
          [
            "29/364",
            "223/2702"
          ],
          [
            "225/2702",
            "237/2702"
          ],
          [
            "239/2702",
            "13/140"
          ],
          [
            "5/28",
            "489/2702"
          ],
          [
            "491/2702",
            "13/70"
          ],
          [
            "99/364",
            "741/2702"
          ],
          [
            "743/2702",
            "27/98"
          ],
          [
            "967/2702",
            "979/2702"
          ]
        ]
      },
      {
        "count": 28,
        "max": "59/6720",
        "first": [
          "113/1344",
          "13/140"
        ],
        "mu": "2941/38220",
        "P": "611520",
        "M": "1/11",
        "T": [
          "1/11",
          "2/11",
          "3/11",
          "4/11",
          "5/11"
        ],
        "firstCoreG": [
          [
            "1/14",
            "97/1344"
          ],
          [
            "33/448",
            "41/546"
          ],
          [
            "43/546",
            "37/448"
          ],
          [
            "113/1344",
            "13/140"
          ],
          [
            "33/182",
            "13/70"
          ],
          [
            "15/56",
            "121/448"
          ],
          [
            "365/1344",
            "27/98"
          ],
          [
            "197/546",
            "163/448"
          ],
          [
            "491/1344",
            "41/112"
          ],
          [
            "29/70",
            "559/1344"
          ]
        ]
      }
    ]
  },
  {
    "hit": {
      "cores": 132,
      "checked": 12868,
      "hit": {
        "w": 1456,
        "k": 104,
        "l": [
          1457,
          20384
        ],
        "h": [
          1469,
          20384
        ],
        "t": [
          105,
          1457
        ],
        "C": 162,
        "A": [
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
          12,
          193,
          1456
        ],
        "QA": 11,
        "B": [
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
          25,
          110,
          1456
        ],
        "QB": 12
      }
    },
    "verification": [
      {
        "count": 162,
        "max": "3/5096",
        "first": [
          "1457/20384",
          "113/1568"
        ],
        "mu": "203857/2529072",
        "P": "177035040",
        "M": "1/11",
        "T": [
          "1/11",
          "2/11",
          "3/11",
          "4/11",
          "5/11"
        ],
        "firstCoreG": [
          [
            "1457/20384",
            "113/1568"
          ],
          [
            "1471/20384",
            "195/2702"
          ],
          [
            "197/2702",
            "1497/20384"
          ],
          [
            "1499/20384",
            "1511/20384"
          ],
          [
            "1513/20384",
            "1525/20384"
          ],
          [
            "1527/20384",
            "1539/20384"
          ],
          [
            "1541/20384",
            "1553/20384"
          ],
          [
            "1555/20384",
            "1567/20384"
          ],
          [
            "1569/20384",
            "209/2702"
          ],
          [
            "1821/20384",
            "141/1568"
          ]
        ]
      },
      {
        "count": 162,
        "max": "3/5096",
        "first": [
          "1457/20384",
          "113/1568"
        ],
        "mu": "75829/970200",
        "P": "50450400",
        "M": "10/111",
        "T": [
          "10/111"
        ],
        "firstCoreG": [
          [
            "1457/20384",
            "113/1568"
          ],
          [
            "113/1540",
            "1497/20384"
          ],
          [
            "1499/20384",
            "1511/20384"
          ],
          [
            "1513/20384",
            "1525/20384"
          ],
          [
            "1527/20384",
            "1539/20384"
          ],
          [
            "1541/20384",
            "1553/20384"
          ],
          [
            "1555/20384",
            "1567/20384"
          ],
          [
            "1569/20384",
            "27/350"
          ],
          [
            "29/350",
            "1693/20384"
          ],
          [
            "1695/20384",
            "1707/20384"
          ]
        ]
      },
      {
        "count": 34,
        "max": "6/1351",
        "first": [
          "197/2702",
          "209/2702"
        ],
        "mu": "83/882",
        "P": "6809040",
        "M": "1/11",
        "T": [
          "1/11",
          "2/11",
          "3/11",
          "4/11",
          "5/11"
        ],
        "firstCoreG": [
          [
            "1/14",
            "195/2702"
          ],
          [
            "197/2702",
            "209/2702"
          ],
          [
            "5/56",
            "13/140"
          ],
          [
            "15/98",
            "13/84"
          ],
          [
            "5/28",
            "489/2702"
          ],
          [
            "491/2702",
            "13/70"
          ],
          [
            "29/126",
            "13/56"
          ],
          [
            "15/56",
            "727/2702"
          ],
          [
            "729/2702",
            "741/2702"
          ],
          [
            "743/2702",
            "27/98"
          ]
        ]
      },
      {
        "count": 34,
        "max": "3/385",
        "first": [
          "701/1540",
          "713/1540"
        ],
        "mu": "44327/485100",
        "P": "1940400",
        "M": "10/111",
        "T": [
          "10/111"
        ],
        "firstCoreG": [
          [
            "1/14",
            "111/1540"
          ],
          [
            "113/1540",
            "27/350"
          ],
          [
            "29/350",
            "139/1540"
          ],
          [
            "141/1540",
            "13/140"
          ],
          [
            "15/98",
            "237/1540"
          ],
          [
            "5/28",
            "279/1540"
          ],
          [
            "281/1540",
            "13/70"
          ],
          [
            "29/126",
            "13/56"
          ],
          [
            "15/56",
            "419/1540"
          ],
          [
            "421/1540",
            "27/98"
          ]
        ]
      }
    ]
  },
  {
    "hit": {
      "cores": 132,
      "checked": 14488,
      "hit": {
        "w": 1512,
        "k": 108,
        "l": [
          1513,
          21168
        ],
        "h": [
          1525,
          21168
        ],
        "t": [
          109,
          1513
        ],
        "C": 132,
        "A": [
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
          26,
          123,
          1512
        ],
        "QA": 11,
        "B": [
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
          39,
          110,
          1512
        ],
        "QB": 15
      }
    },
    "verification": [
      {
        "count": 132,
        "max": "1/1764",
        "first": [
          "1513/21168",
          "1525/21168"
        ],
        "mu": "1819487/28206360",
        "P": "56412720",
        "M": "1/11",
        "T": [
          "1/11",
          "2/11",
          "3/11",
          "4/11",
          "5/11"
        ],
        "firstCoreG": [
          [
            "1513/21168",
            "1525/21168"
          ],
          [
            "509/7056",
            "125/1722"
          ],
          [
            "127/1722",
            "1567/21168"
          ],
          [
            "523/7056",
            "27/364"
          ],
          [
            "29/364",
            "1693/21168"
          ],
          [
            "565/7056",
            "569/7056"
          ],
          [
            "47/574",
            "1735/21168"
          ],
          [
            "193/2352",
            "583/7056"
          ],
          [
            "1751/21168",
            "1763/21168"
          ],
          [
            "1765/21168",
            "1777/21168"
          ]
        ]
      },
      {
        "count": 132,
        "max": "1/1764",
        "first": [
          "1513/21168",
          "1525/21168"
        ],
        "mu": "416/6615",
        "P": "15135120",
        "M": "10/111",
        "T": [
          "10/111"
        ],
        "firstCoreG": [
          [
            "1513/21168",
            "1525/21168"
          ],
          [
            "1555/21168",
            "1567/21168"
          ],
          [
            "523/7056",
            "527/7056"
          ],
          [
            "1583/21168",
            "41/546"
          ],
          [
            "43/546",
            "1679/21168"
          ],
          [
            "1681/21168",
            "1693/21168"
          ],
          [
            "565/7056",
            "569/7056"
          ],
          [
            "1709/21168",
            "25/308"
          ],
          [
            "127/1540",
            "583/7056"
          ],
          [
            "1751/21168",
            "1763/21168"
          ]
        ]
      },
      {
        "count": 22,
        "max": "2/287",
        "first": [
          "47/574",
          "51/574"
        ],
        "mu": "58957/783510",
        "P": "1567020",
        "M": "1/11",
        "T": [
          "1/11",
          "2/11",
          "3/11",
          "4/11",
          "5/11"
        ],
        "firstCoreG": [
          [
            "1/14",
            "125/1722"
          ],
          [
            "127/1722",
            "27/364"
          ],
          [
            "29/364",
            "139/1722"
          ],
          [
            "47/574",
            "51/574"
          ],
          [
            "155/1722",
            "13/140"
          ],
          [
            "103/574",
            "13/70"
          ],
          [
            "99/364",
            "27/98"
          ],
          [
            "617/1722",
            "629/1722"
          ],
          [
            "715/1722",
            "41/98"
          ],
          [
            "19/42",
            "261/574"
          ]
        ]
      },
      {
        "count": 26,
        "max": "3/385",
        "first": [
          "127/1540",
          "139/1540"
        ],
        "mu": "1583/21560",
        "P": "1681680",
        "M": "10/111",
        "T": [
          "10/111"
        ],
        "firstCoreG": [
          [
            "1/14",
            "111/1540"
          ],
          [
            "113/1540",
            "41/546"
          ],
          [
            "43/546",
            "25/308"
          ],
          [
            "127/1540",
            "139/1540"
          ],
          [
            "141/1540",
            "13/140"
          ],
          [
            "281/1540",
            "13/70"
          ],
          [
            "15/56",
            "419/1540"
          ],
          [
            "421/1540",
            "27/98"
          ],
          [
            "197/546",
            "559/1540"
          ],
          [
            "51/140",
            "41/112"
          ]
        ]
      }
    ]
  }
]
```
Runnable exact verification (ordinary JS Number arithmetic only for bounded safely integral cross-products, BigInt for rational total measure):
```js
// S191 dynamic normalized multi-gap replay. CLI first and exclusive last indices, default 6 27.
const ROOTMENUS=[];
// S189 partitioned search, exact finite gap menus.
// Base S186: https://github.com/eliottcassidy2000/each-problem/commit/2ee7d35b3d7f780e42fd8464af4fdcf49283e99e
// Completed checks: k10 all 2084 inventories / 41988 nodes; k12 r<=5 all 4283 inventories / 247536 nodes; zero hits/unresolved. r6 separate.
// Optional CLI args: k minR maxR.
// Independent optimized S186 replay (10 and 11 defects).
// Primary proof: https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244
// Counts: [{"k":10,"nodes":282229,"bound":260,"hits":0,"unresolved":0,"maxSpeed":173},{"k":11,"nodes":861092,"bound":292,"hits":0,"unresolved":0,"maxSpeed":195}]

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
function subtract(G,z){let out=[];for(let [l,h] of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(compare(b,h)>=0)break;if(compare(b,a)>0)out.push([a,b]);if(compare(c,a)>0)a=c;if(compare(a,h)>=0)break;}if(compare(a,h)<0)out.push([a,h]);}return out;}
function gap(G){let L=[0,1],X=[[],[]];for(let [l,h]of G){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[l,h];}}return [L,X];}

const gB=(a,b)=>b?gB(b,a%b):a<0n?-a:a;function add(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],g=gB(n,d);return[n/g,d/g]}
const rat=(a,b)=>{let g=gcd(Math.abs(a),b);return[a/g,b/g]};
function exact(W){let G=[[[0,1],[1,2]]];for(let z of W)G=subtract(G,z);let lens=G.map(([l,h])=>rat(h[0]*l[1]-l[0]*h[1],h[1]*l[1])),max=lens.reduce((a,b)=>compare(a,b)>=0?a:b,[0,1]),i=lens.findIndex(x=>compare(x,max)===0);let mu=lens.map(([a,b])=>[2n*BigInt(a),BigInt(b)]).reduce(add,[0n,1n]).map(String);let P=G.flat(1).reduce((p,[a,b])=>{let d=BigInt(rat(a,b)[1]);return p/gB(p,d)*d},1n);
let M=[0,1],T=[];for(let u of W)for(let v of W)for(let d of new Set([u+v,Math.abs(u-v)]))if(d)for(let a=1;2*a<=d;a++){let h=rat(Math.min(...W.map(w=>Math.min(w*a%d,d-w*a%d))),d);if(compare(h,M)>0){M=h;T=[]}if(compare(h,M)===0){let t=rat(a,d).join('/');if(!T.includes(t))T.push(t)}}return{count:2*G.length,max:max.join('/'),first:G[i]?.map(x=>rat(...x).join('/')),mu:mu.join('/'),P:String(P),M:M.join('/'),T,firstCoreG:G.slice(0,10).map(x=>x.map(y=>rat(...y).join('/')))}}

const rows=[[1,2,3,4,5,6,7,8,9,10,26,193,1386],[1,2,3,4,5,6,7,8,9,10,39,96,1386],[1,2,3,4,5,6,7,8,9,10,12,193,1456],[1,2,3,4,5,6,7,8,9,10,25,110,1456],[1,2,3,4,5,6,7,8,9,10,26,123,1512],[1,2,3,4,5,6,7,8,9,10,39,110,1512]];
console.log(rows.map(exact));
```
Finite all-height promised ray check (exact count and local support):
```js
// S191 dynamic normalized multi-gap replay. CLI first and exclusive last indices, default 6 27.
const ROOTMENUS=[];
// S189 partitioned search, exact finite gap menus.
// Base S186: https://github.com/eliottcassidy2000/each-problem/commit/2ee7d35b3d7f780e42fd8464af4fdcf49283e99e
// Completed checks: k10 all 2084 inventories / 41988 nodes; k12 r<=5 all 4283 inventories / 247536 nodes; zero hits/unresolved. r6 separate.
// Optional CLI args: k minR maxR.
// Independent optimized S186 replay (10 and 11 defects).
// Primary proof: https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244
// Counts: [{"k":10,"nodes":282229,"bound":260,"hits":0,"unresolved":0,"maxSpeed":173},{"k":11,"nodes":861092,"bound":292,"hits":0,"unresolved":0,"maxSpeed":195}]

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
function subtract(G,z){let out=[];for(let [l,h] of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(compare(b,h)>=0)break;if(compare(b,a)>0)out.push([a,b]);if(compare(c,a)>0)a=c;if(compare(a,h)>=0)break;}if(compare(a,h)<0)out.push([a,h]);}return out;}
function gap(G){let L=[0,1],X=[[],[]];for(let [l,h]of G){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[l,h];}}return [L,X];}

function coreG(W){let G=[[[0,1],[1,2]]];for(let z of W)G=subtract(G,z);return G}
function count(G,w){let c=0;for(let[l,h]of G){let hi=Math.ceil((14*w*h[0]-h[1])/(14*h[1])),lo=Math.floor((14*w*l[0]-13*l[1])/(14*l[1]));c+=Math.max(0,hi-lo-1)}return 2*c}
function q(W){for(let q=2;;q++)if(W.every(w=>w%q))return q}
function label(n){let m=(n&0xAAAAAAAA)===0,f=(n&(n>>1))===0;return m?"M":f?"F":"C"}
function distNum(w,[a,b]){let x=w*a%b;return Math.min(x,b-x)}
function local(W,G,w){let k=Math.ceil((w-1)/14),l=[14*k+1,14*w],h=[14*k+13,14*w],t=[k+1,w+1];return compare(G[0][0],l)<0&&compare(G[0][1],h)>0&&!W.slice(1).some(z=>distNum(z,t)<=t[0])}

let A=[1,2,3,4,5,6,7,8,9,10,26,123],B=[1,2,3,4,5,6,7,8,9,10,39,110],GA=coreG(A),GB=coreG(B),out=[],all=0;for(let w=126;w<=28191;w+=14){if(w<=Math.max(...A,...B)||label(w)!=="C")continue;let a=count(GA,w),b=count(GB,w);if(a!==b)continue;all++;if(!local(A,GA,w)||!local(B,GB,w))continue;let qa=q(A.concat(w)),qb=q(B.concat(w));if(qa===11&&qb>=14)out.push({w,C:a,qa,qb});}({limit:28191,all,out})
```

Next: S194; thirteen-defect gap search separately ongoing. This is not proof of LRC14 or Erdős conjecture.
