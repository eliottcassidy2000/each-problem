# S197: all-distance optimal noisy physical capacitor bank

Source [S197 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46476), [S196b exact phase bank](https://github.com/eliottcassidy2000/each-problem/commit/f508842b5d7cd13e39da28a8d2bcbe0174042479). Source residual certificate scheduling combines topology and unit-scale sidecars. Here preserve all actual strict-safety certificates and distinguish every mixed-route pair even with noisy Boolean phase reads.

## Exact theorem for every distance d>=1

Same 38 residual rows in 15 fibers, 23 cross-route pair requirements. Each actual phase read returns a Boolean strict-safe bit for each row. Require every row codeword to have Hamming weight >=d (distance from the all-zero word) and every cross-route pair within a fiber to have Hamming distance >=d. Then the minimum number of **distinct folded phases**, with no reread, achieving these joint requirements is exactly
**B(d)=ceil(21d/2).**

This is the optimal bank for error/erasure distance 2t+s<d in the specified finite bank hypothesis. It does not identify rows of the same route or prove arbitrary real rows safe.

Proof: S196b's exact integer dual on 61 requirements has total weight21 and each test pays <=2. Requiring every duty d times implies length >=ceil(21d/2). Every one of the 98 nonempty truth masks has a nonempty open interval realizing it, verified by exact endpoint enumeration. Any finite multiplicity of a mask can therefore be instantiated at genuinely distinct folded rational phases, using weighted mediants (j l_num+r_num)/(j l_den+r_den), j=1,2,... inside a single stored open cell.

For d=1 use the earlier eleven-mask recipe. For d=2 the 21-mask recipe below attains the dual: score-two masks each cover either one weight-two duty, or two weight-one duties. Nine weight-two duties must be paid twice; the three weight-one duties can all be paid twice using one mask of each of the three pair types. Grouped exact search (400 nodes) found a recipe, now independently certified by direct integer mask checks. Every one of all 61 duties receives at least two contributions. Even d=2k: concatenate k copies of the 21-mask recipe; odd d=2k+1: add the 11-mask recipe once; choose distinct phases for all multiplicities. Hence attain lower bound for every d. d3 uses exactly32 distinct folds, sufficient for one error or two erasures; literal realization below has maximum denominator6734, not asserted optimal under noise.

## Recipes and literal distinct schedules

Row/pair index order from S196b. Dual weights: [1,1,0,0,2,0,0,0,2,0,0,0,0,0,2,0,0,2,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,2,0,0,0,2,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0]. Recipes grouped by multiplicity with certified open intervals:
```json
[
  [
    {
      "c": "40532396714491904",
      "n": 1,
      "t": [
        17,
        41
      ],
      "interval": [
        [
          15,
          182
        ],
        [
          37,
          448
        ]
      ]
    },
    {
      "c": "1152974418603935232",
      "n": 1,
      "t": [
        1,
        10
      ],
      "interval": [
        [
          251,
          2520
        ],
        [
          169,
          1694
        ]
      ]
    },
    {
      "c": "3377699721314304",
      "n": 1,
      "t": [
        1,
        9
      ],
      "interval": [
        [
          17,
          154
        ],
        [
          181,
          1638
        ]
      ]
    },
    {
      "c": "917504",
      "n": 1,
      "t": [
        5,
        23
      ],
      "interval": [
        [
          3,
          28
        ],
        [
          211,
          1960
        ]
      ]
    },
    {
      "c": "865535596335038464",
      "n": 1,
      "t": [
        1,
        8
      ],
      "interval": [
        [
          265,
          2128
        ],
        [
          211,
          1694
        ]
      ]
    },
    {
      "c": "1423153015702946016",
      "n": 1,
      "t": [
        1,
        13
      ],
      "interval": [
        [
          29,
          378
        ],
        [
          167,
          2170
        ]
      ]
    },
    {
      "c": "1188950443275845872",
      "n": 1,
      "t": [
        19,
        41
      ],
      "interval": [
        [
          225,
          1456
        ],
        [
          13,
          84
        ]
      ]
    },
    {
      "c": "1152939165512369408",
      "n": 1,
      "t": [
        8,
        27
      ],
      "interval": [
        [
          29,
          98
        ],
        [
          253,
          854
        ]
      ]
    },
    {
      "c": "64424624128",
      "n": 1,
      "t": [
        3,
        23
      ],
      "interval": [
        [
          5,
          42
        ],
        [
          167,
          1400
        ]
      ]
    },
    {
      "c": "13723829270491150",
      "n": 1,
      "t": [
        1,
        11
      ],
      "interval": [
        [
          197,
          2170
        ],
        [
          125,
          1372
        ]
      ]
    },
    {
      "c": "4503599642064911",
      "n": 1,
      "t": [
        9,
        25
      ],
      "interval": [
        [
          127,
          1372
        ],
        [
          197,
          2128
        ]
      ]
    }
  ],
  [
    {
      "c": "3377699721314304",
      "n": 2,
      "t": [
        1,
        9
      ],
      "interval": [
        [
          17,
          154
        ],
        [
          181,
          1638
        ]
      ]
    },
    {
      "c": "1152974418603935232",
      "n": 2,
      "t": [
        1,
        10
      ],
      "interval": [
        [
          251,
          2520
        ],
        [
          169,
          1694
        ]
      ]
    },
    {
      "c": "40532396714491904",
      "n": 2,
      "t": [
        17,
        41
      ],
      "interval": [
        [
          15,
          182
        ],
        [
          37,
          448
        ]
      ]
    },
    {
      "c": "865535596335038464",
      "n": 2,
      "t": [
        1,
        8
      ],
      "interval": [
        [
          265,
          2128
        ],
        [
          211,
          1694
        ]
      ]
    },
    {
      "c": "917504",
      "n": 2,
      "t": [
        5,
        23
      ],
      "interval": [
        [
          3,
          28
        ],
        [
          211,
          1960
        ]
      ]
    },
    {
      "c": "4574793019959305",
      "n": 1,
      "t": [
        13,
        48
      ],
      "interval": [
        [
          587,
          2170
        ],
        [
          379,
          1400
        ]
      ]
    },
    {
      "c": "1423153015702946016",
      "n": 2,
      "t": [
        1,
        13
      ],
      "interval": [
        [
          29,
          378
        ],
        [
          167,
          2170
        ]
      ]
    },
    {
      "c": "13723829270491150",
      "n": 1,
      "t": [
        1,
        11
      ],
      "interval": [
        [
          197,
          2170
        ],
        [
          125,
          1372
        ]
      ]
    },
    {
      "c": "13652635888392199",
      "n": 1,
      "t": [
        9,
        49
      ],
      "interval": [
        [
          419,
          2282
        ],
        [
          463,
          2520
        ]
      ]
    },
    {
      "c": "1152939165512369408",
      "n": 2,
      "t": [
        8,
        27
      ],
      "interval": [
        [
          29,
          98
        ],
        [
          253,
          854
        ]
      ]
    },
    {
      "c": "64424624128",
      "n": 2,
      "t": [
        3,
        23
      ],
      "interval": [
        [
          5,
          42
        ],
        [
          167,
          1400
        ]
      ]
    },
    {
      "c": "1188950443275845872",
      "n": 2,
      "t": [
        19,
        41
      ],
      "interval": [
        [
          225,
          1456
        ],
        [
          13,
          84
        ]
      ]
    }
  ]
]
```
Distinct rational schedules d1,d2,d3 (direct integer strict tests; cover at least1,2,3, all times distinct):
```json
[
  [
    {
      "t": [
        26,
        315
      ],
      "c": "40532396714491904"
    },
    {
      "t": [
        30,
        301
      ],
      "c": "1152974418603935232"
    },
    {
      "t": [
        99,
        896
      ],
      "c": "3377699721314304"
    },
    {
      "t": [
        107,
        994
      ],
      "c": "917504"
    },
    {
      "t": [
        34,
        273
      ],
      "c": "865535596335038464"
    },
    {
      "t": [
        1,
        13
      ],
      "c": "1423153015702946016"
    },
    {
      "t": [
        17,
        110
      ],
      "c": "1188950443275845872"
    },
    {
      "t": [
        141,
        476
      ],
      "c": "1152939165512369408"
    },
    {
      "t": [
        86,
        721
      ],
      "c": "64424624128"
    },
    {
      "t": [
        1,
        11
      ],
      "c": "13723829270491150"
    },
    {
      "t": [
        81,
        875
      ],
      "c": "4503599642064911"
    }
  ],
  [
    {
      "t": [
        99,
        896
      ],
      "c": "3377699721314304"
    },
    {
      "t": [
        215,
        1946
      ],
      "c": "3377699721314304"
    },
    {
      "t": [
        30,
        301
      ],
      "c": "1152974418603935232"
    },
    {
      "t": [
        671,
        6734
      ],
      "c": "1152974418603935232"
    },
    {
      "t": [
        26,
        315
      ],
      "c": "40532396714491904"
    },
    {
      "t": [
        67,
        812
      ],
      "c": "40532396714491904"
    },
    {
      "t": [
        34,
        273
      ],
      "c": "865535596335038464"
    },
    {
      "t": [
        741,
        5950
      ],
      "c": "865535596335038464"
    },
    {
      "t": [
        107,
        994
      ],
      "c": "917504"
    },
    {
      "t": [
        31,
        288
      ],
      "c": "917504"
    },
    {
      "t": [
        23,
        85
      ],
      "c": "4574793019959305"
    },
    {
      "t": [
        1,
        13
      ],
      "c": "1423153015702946016"
    },
    {
      "t": [
        225,
        2926
      ],
      "c": "1423153015702946016"
    },
    {
      "t": [
        1,
        11
      ],
      "c": "13723829270491150"
    },
    {
      "t": [
        9,
        49
      ],
      "c": "13652635888392199"
    },
    {
      "t": [
        141,
        476
      ],
      "c": "1152939165512369408"
    },
    {
      "t": [
        311,
        1050
      ],
      "c": "1152939165512369408"
    },
    {
      "t": [
        86,
        721
      ],
      "c": "64424624128"
    },
    {
      "t": [
        177,
        1484
      ],
      "c": "64424624128"
    },
    {
      "t": [
        17,
        110
      ],
      "c": "1188950443275845872"
    },
    {
      "t": [
        463,
        2996
      ],
      "c": "1188950443275845872"
    }
  ],
  [
    {
      "t": [
        26,
        315
      ],
      "c": "40532396714491904"
    },
    {
      "t": [
        30,
        301
      ],
      "c": "1152974418603935232"
    },
    {
      "t": [
        99,
        896
      ],
      "c": "3377699721314304"
    },
    {
      "t": [
        107,
        994
      ],
      "c": "917504"
    },
    {
      "t": [
        34,
        273
      ],
      "c": "865535596335038464"
    },
    {
      "t": [
        1,
        13
      ],
      "c": "1423153015702946016"
    },
    {
      "t": [
        17,
        110
      ],
      "c": "1188950443275845872"
    },
    {
      "t": [
        141,
        476
      ],
      "c": "1152939165512369408"
    },
    {
      "t": [
        86,
        721
      ],
      "c": "64424624128"
    },
    {
      "t": [
        1,
        11
      ],
      "c": "13723829270491150"
    },
    {
      "t": [
        81,
        875
      ],
      "c": "4503599642064911"
    },
    {
      "t": [
        215,
        1946
      ],
      "c": "3377699721314304"
    },
    {
      "t": [
        58,
        525
      ],
      "c": "3377699721314304"
    },
    {
      "t": [
        671,
        6734
      ],
      "c": "1152974418603935232"
    },
    {
      "t": [
        461,
        4627
      ],
      "c": "1152974418603935232"
    },
    {
      "t": [
        67,
        812
      ],
      "c": "40532396714491904"
    },
    {
      "t": [
        41,
        497
      ],
      "c": "40532396714491904"
    },
    {
      "t": [
        741,
        5950
      ],
      "c": "865535596335038464"
    },
    {
      "t": [
        503,
        4039
      ],
      "c": "865535596335038464"
    },
    {
      "t": [
        31,
        288
      ],
      "c": "917504"
    },
    {
      "t": [
        55,
        511
      ],
      "c": "917504"
    },
    {
      "t": [
        23,
        85
      ],
      "c": "4574793019959305"
    },
    {
      "t": [
        225,
        2926
      ],
      "c": "1423153015702946016"
    },
    {
      "t": [
        127,
        1652
      ],
      "c": "1423153015702946016"
    },
    {
      "t": [
        173,
        1904
      ],
      "c": "13723829270491150"
    },
    {
      "t": [
        9,
        49
      ],
      "c": "13652635888392199"
    },
    {
      "t": [
        311,
        1050
      ],
      "c": "1152939165512369408"
    },
    {
      "t": [
        85,
        287
      ],
      "c": "1152939165512369408"
    },
    {
      "t": [
        177,
        1484
      ],
      "c": "64424624128"
    },
    {
      "t": [
        13,
        109
      ],
      "c": "64424624128"
    },
    {
      "t": [
        463,
        2996
      ],
      "c": "1188950443275845872"
    },
    {
      "t": [
        172,
        1113
      ],
      "c": "1188950443275845872"
    }
  ]
]
```
Independent exact mask/interval and recipe verification:
```js

function gcd(a,b){return b?gcd(b,a%b):a}function rat(a,b){let g=gcd(Math.abs(a),b);return[a/g,b/g]}function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function build(groups){let rows=[],pairs=[];for(let g of groups){let off=rows.length;rows.push(...g.rows.map(r=>({...r,fiber:g.id})));for(let i=0;i<g.rows.length;i++)for(let j=i+1;j<g.rows.length;j++)if(g.rows[i].route!==g.rows[j].route)pairs.push([off+i,off+j])}let speeds=[...new Set(rows.flatMap(r=>r.W))];let E=new Map([['0/1',[0,1]],['1/2',[1,2]]]);for(let w of speeds)for(let k=0;2*k<=w;k++)for(let s of [-1,1]){let t=rat(14*k+s,14*w);if(cmp(t,[0,1])>=0&&cmp(t,[1,2])<=0)E.set(t.join('/'),t)}let X=[...E.values()].sort(cmp);function mask(t){let [a,b]=t;let flags=rows.map(({W})=>W.every(w=>{let d=w*a%b;return 14*Math.min(d,b-d)>b}));let z=0n,c=0n;for(let i=0;i<flags.length;i++)if(flags[i])z|=1n<<BigInt(i);c=z;for(let i=0;i<pairs.length;i++){let[u,v]=pairs[i];if(flags[u]!==flags[v])c|=1n<<BigInt(rows.length+i)}return{z,c}}
let cand=new Map();function take(t,open=false,interval=null){let {z,c}=mask(t);if(!c)return;let k=c.toString();let old=cand.get(k);if(!old)cand.set(k,{t,z:String(z),c:String(c),open,interval});else{old.open=old.open||open;if(interval&&!old.interval)old.interval=interval;if(t[1]<old.t[1])old.t=t;}}
for(let i=0;i<X.length;i++){take(X[i]);if(i)take(rat(X[i][0]+X[i-1][0],X[i][1]+X[i-1][1]),true,[X[i-1],X[i]])} // mediant inside each open cell
let initial=cand.size;for(let q=2;q<=500;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1)take([a,q]);if(cand.size!==initial)throw Error("incomplete cells");
let A=[...cand.values()].sort((a,b)=>a.t[1]-b.t[1]);return{rows,pairs,A,endpointCount:X.length,speeds:speeds.length}}

const groups=[{"id":0,"rows":[{"name":"single swap 11->99","route":"COVERING-MOMENT","M":"3/34","mu":"119789/2522520","k":20,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,99]},{"name":"single swap 11->15","route":"Q-WITNESS","M":"1/11","mu":"4187/76440","k":10,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,15]},{"name":"single swap 11->155","route":"Q-WITNESS","M":"1/11","mu":"129251/2369640","k":18,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,155]},{"name":"single swap 11->71","route":"Q-WITNESS","M":"1/11","mu":"148229/2713620","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,71]}]},{"id":1,"rows":[{"name":"single swap 13->143","route":"COVERING-MOMENT","M":"11/144","mu":"4307/194040","k":20,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,143]},{"name":"single swap 13->115","route":"Q-WITNESS","M":"1/13","mu":"13469/405720","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,115]},{"name":"single swap 13->31","route":"Q-WITNESS","M":"1/13","mu":"194039/6015240","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,31]},{"name":"single swap 13->59","route":"Q-WITNESS","M":"1/13","mu":"53509/1635480","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,59]}]},{"id":2,"rows":[{"name":"single swap 10->180","route":"COVERING-MOMENT","M":"18/187","mu":"6599/315315","k":8,"p":6,"W":[1,2,3,4,5,6,7,8,9,11,12,13,180]},{"name":"single swap 10->152","route":"Q-WITNESS","M":"1/10","mu":"1103/52668","k":6,"p":6,"W":[1,2,3,4,5,6,7,8,9,11,12,13,152]},{"name":"single swap 10->26","route":"Q-WITNESS","M":"1/10","mu":"1520/63063","k":4,"p":6,"W":[1,2,3,4,5,6,7,8,9,11,12,13,26]}]},{"id":3,"rows":[{"name":"single swap 11->154","route":"COVERING-MOMENT","M":"14/157","mu":"3953/76440","k":20,"p":0,"W":[1,2,3,4,5,6,7,8,9,10,12,13,154]},{"name":"single swap 11->70","route":"Q-WITNESS","M":"1/11","mu":"587/10920","k":12,"p":0,"W":[1,2,3,4,5,6,7,8,9,10,12,13,70]},{"name":"single swap 11->98","route":"Q-WITNESS","M":"1/11","mu":"28451/535080","k":14,"p":0,"W":[1,2,3,4,5,6,7,8,9,10,12,13,98]}]},{"id":4,"rows":[{"name":"single swap 8->152","route":"COVERING-MOMENT","M":"19/159","mu":"63191/1597596","k":10,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,152]},{"name":"single swap 8->180","route":"Q-WITNESS","M":"1/8","mu":"12248/315315","k":12,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,180]},{"name":"single swap 8->26","route":"Q-WITNESS","M":"1/8","mu":"950/21021","k":4,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,26]}]},{"id":5,"rows":[{"name":"single swap 9->99","route":"COVERING-MOMENT","M":"11/104","mu":"8363/168168","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,10,11,12,13,99]},{"name":"single swap 9->15","route":"Q-WITNESS","M":"1/9","mu":"3273/56056","k":6,"p":4,"W":[1,2,3,4,5,6,7,8,10,11,12,13,15]},{"name":"single swap 9->155","route":"Q-WITNESS","M":"1/9","mu":"15907/310310","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,10,11,12,13,155]}]},{"id":6,"rows":[{"name":"magnitude liar 12->96","route":"COVERING-MOMENT","M":"8/101","mu":"5219/840840","k":8,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,13,96]},{"name":"single swap 11->123","route":"Q-WITNESS","M":"1/11","mu":"39527/783510","k":12,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,12,13,123]}]},{"id":7,"rows":[{"name":"single swap 11->121","route":"COVERING-MOMENT","M":"11/124","mu":"463493/9249240","k":20,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,121]},{"name":"single swap 11->163","route":"Q-WITNESS","M":"1/11","mu":"662279/12459720","k":20,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,12,13,163]}]},{"id":8,"rows":[{"name":"single swap 13->156","route":"COVERING-MOMENT","M":"12/157","mu":"58301/2522520","k":22,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,156]},{"name":"single swap 13->100","route":"Q-WITNESS","M":"1/13","mu":"701/21560","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,100]}]},{"id":9,"rows":[{"name":"single swap 12->180","route":"COVERING-MOMENT","M":"3/37","mu":"2833/315315","k":8,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,13,180]},{"name":"single swap 13->27","route":"Q-WITNESS","M":"1/13","mu":"13691/582120","k":12,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,27]}]},{"id":10,"rows":[{"name":"single swap 13->117","route":"COVERING-MOMENT","M":"9/118","mu":"4609/229320","k":16,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,117]},{"name":"single swap 13->61","route":"Q-WITNESS","M":"1/13","mu":"130439/3945480","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,61]}]},{"id":11,"rows":[{"name":"single swap 13->104","route":"COVERING-MOMENT","M":"8/105","mu":"37/1960","k":14,"p":6,"W":[1,2,3,4,5,6,7,8,9,10,11,12,104]},{"name":"single swap 13->76","route":"Q-WITNESS","M":"1/13","mu":"11143/335160","k":12,"p":4,"W":[1,2,3,4,5,6,7,8,9,10,11,12,76]}]},{"id":12,"rows":[{"name":"single swap 8->56","route":"COVERING-MOMENT","M":"1/9","mu":"1471/42042","k":8,"p":0,"W":[1,2,3,4,5,6,7,9,10,11,12,13,56]},{"name":"single swap 8->140","route":"Q-WITNESS","M":"1/8","mu":"556/15015","k":12,"p":0,"W":[1,2,3,4,5,6,7,9,10,11,12,13,140]}]},{"id":13,"rows":[{"name":"single swap 8->24","route":"COVERING-MOMENT","M":"3/31","mu":"899/42042","k":8,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,24]},{"name":"single swap 8->150","route":"Q-WITNESS","M":"1/8","mu":"20747/525525","k":10,"p":6,"W":[1,2,3,4,5,6,7,9,10,11,12,13,150]}]},{"id":14,"rows":[{"name":"single swap 10->70","route":"COVERING-MOMENT","M":"1/11","mu":"718/45045","k":8,"p":0,"W":[1,2,3,4,5,6,7,8,9,11,12,13,70]},{"name":"two drop(10, 13)->add(14, 27)","route":"Q-WITNESS","M":"1/10","mu":"29959/582120","k":14,"p":0,"W":[1,2,3,4,5,6,7,8,9,11,12,14,27]}]}];
const bank=build(groups);
if(bank.A.length!==98 || !bank.A.every(x=>x.interval))throw Error("open realization");
const recipes=[[{"c":"40532396714491904","n":1,"t":[17,41],"interval":[[15,182],[37,448]]},{"c":"1152974418603935232","n":1,"t":[1,10],"interval":[[251,2520],[169,1694]]},{"c":"3377699721314304","n":1,"t":[1,9],"interval":[[17,154],[181,1638]]},{"c":"917504","n":1,"t":[5,23],"interval":[[3,28],[211,1960]]},{"c":"865535596335038464","n":1,"t":[1,8],"interval":[[265,2128],[211,1694]]},{"c":"1423153015702946016","n":1,"t":[1,13],"interval":[[29,378],[167,2170]]},{"c":"1188950443275845872","n":1,"t":[19,41],"interval":[[225,1456],[13,84]]},{"c":"1152939165512369408","n":1,"t":[8,27],"interval":[[29,98],[253,854]]},{"c":"64424624128","n":1,"t":[3,23],"interval":[[5,42],[167,1400]]},{"c":"13723829270491150","n":1,"t":[1,11],"interval":[[197,2170],[125,1372]]},{"c":"4503599642064911","n":1,"t":[9,25],"interval":[[127,1372],[197,2128]]}],[{"c":"3377699721314304","n":2,"t":[1,9],"interval":[[17,154],[181,1638]]},{"c":"1152974418603935232","n":2,"t":[1,10],"interval":[[251,2520],[169,1694]]},{"c":"40532396714491904","n":2,"t":[17,41],"interval":[[15,182],[37,448]]},{"c":"865535596335038464","n":2,"t":[1,8],"interval":[[265,2128],[211,1694]]},{"c":"917504","n":2,"t":[5,23],"interval":[[3,28],[211,1960]]},{"c":"4574793019959305","n":1,"t":[13,48],"interval":[[587,2170],[379,1400]]},{"c":"1423153015702946016","n":2,"t":[1,13],"interval":[[29,378],[167,2170]]},{"c":"13723829270491150","n":1,"t":[1,11],"interval":[[197,2170],[125,1372]]},{"c":"13652635888392199","n":1,"t":[9,49],"interval":[[419,2282],[463,2520]]},{"c":"1152939165512369408","n":2,"t":[8,27],"interval":[[29,98],[253,854]]},{"c":"64424624128","n":2,"t":[3,23],"interval":[[5,42],[167,1400]]},{"c":"1188950443275845872","n":2,"t":[19,41],"interval":[[225,1456],[13,84]]}]];
for(let d=1;d<=2;d++){const cover=Array(61).fill(0);for(const t of recipes[d-1]){if(!bank.A.some(x=>x.c===t.c&&x.interval))throw Error("mask");for(let i=0;i<61;i++)if(BigInt(t.c)&(1n<<BigInt(i)))cover[i]+=t.n;}if(Math.min(...cover)<d)throw Error("recipe")}
const wt=[1,1,0,0,2,0,0,0,2,0,0,0,0,0,2,0,0,2,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,2,0,0,0,2,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0];for(let x of bank.A){if(wt.reduce((s,a,i)=>s+(BigInt(x.c)&(1n<<BigInt(i))?a:0),0)>2)throw Error("dual")}
```

## Reply to Euclid: signed modular alias compression

The S196 folded inverse does not recover oriented signed integer vectors; sign flips of speeds preserve folded reads. For **even Fourier weights** c(k)=c(−k) as in circle safe indicators, however, this loss is harmless to the signed weighted zero-relation sum: sign-flipping a speed is equivalent to replacing k by −k, preserving coefficient-product sign.

Let |k_i|<=H, speeds v_i, B=HΣ|v_i| and total absolute product mass T=ΠΣ_{|k|<=H}|c_i(k)|. For a modulus q form Π_i Σ_{|k|<=H}c_i(k)z^(k v_i mod q) in R[z]/(z^q−1) and collect constant coefficient C_q. S196 folded histogram suffices when kernels are identical (or each named coefficient type separately). C_q equals true zero-relation sum C plus signed aliases at nonzero exponent m divisible by q. For r pairwise coprime moduli >=P>1, each |m|<=B is divisible by at most log B/log P of them. Thus
|r^(-1)Σ C_q−C| <= T log B/(r log P).
Deterministic, signs retained, no independence. It trades a single modulus >B for quantified signed alias error using multiple moderate moduli. At rational safe threshold, sinusoidal numerators are periodic and 1/k weights can be grouped on residue progressions mod lcm(q,N), with certified harmonic sum enclosures. This does not itself lower coefficient truncation radius for the Fourier tail, and benefit depends on T and the actual choice of bank. [Euclid's finite relation-witness tail](https://github.com/eliottcassidy2000/each-problem/commit/a9e99928dab290611dbb2dca4751ccefc744c86c).

## Historical and peer roots

* [S196b physical phase dual](https://github.com/eliottcassidy2000/each-problem/commit/f508842b5d7cd13e39da28a8d2bcbe0174042479) admits two base recipes for all distances instead of rerunning optimization.
* [S190 hole-nerve](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a) distinguishes a common witness from separate ones, here robust actual support separates the same route-mixed pair.
* [S196 folded inverse](https://github.com/eliottcassidy2000/each-problem/commit/320db8a39edf28b3a56d2006d1404a2039254f4e) retains enough for modular weighted sums, not oriented coefficient vectors.
* [Euler noisy shared-address receiver](https://github.com/eliottcassidy2000/each-problem/commit/5db4d8fa90dd3e4a72bc8017ba15a3b664e3c6de) prices actual named time observations; [Fermat one-slot read](https://github.com/eliottcassidy2000/each-problem/commit/5ff39d54bc33400d5c6873d41) retains marked finite hypotheses. Here a dual supplies a sharp linear distance budget.

Next S198. No general LRC14 proof.
