# S265 — exact finite exchange saddles versus root-radius traps

[Source S265](https://github.com/eliottcassidy2000/math/commit/fe74158fe8131603720d37f395c1fe50ee63f301) asks whether one-swap exchange traps coincide with PGF root collisions, small Lee–Yang margin, or atypical ear/Bravais sidecars. We close the literal finite exchange question over the complete 4096-row physical anchored sector bank, separately at each k=8..14.

## Definitions and theorem

For E={0} plus k−1 of {1,...,13}, use the seven-sector miss-count PGF G_E and coverage q0=P(no empty sector). Let J(13,k−1) be the exact exchange graph, one nonzero member swapped for another; anchor zero is never moved. All coverage values are integers h(E)=D q0 with D=2522520. A strict-ascent trap is a row having no one-swap neighbor with greater h. For such E define best saddle height to the global maximizing row E* as

```
b(E)=max over exchange paths E→E* min_{F on path} h(F).
debt(E)=h(E)−b(E).
```

The **full exact results** (including upper-bound certificate by the maximum-bottleneck algorithm, lower certificate by a displayed path) follow. Root brackets have denominator 100000 and are exact open-lower/closed-upper intervals using S262's integer Schur recursion.

```json
[
  {
    "k": 8,
    "n": 1716,
    "top": 825396,
    "topRows": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ]
    ],
    "topRho": [
      148858,
      148859
    ],
    "localMaxRows": 5,
    "terminalPlateauComponents": 5,
    "plateauSizes": [
      1,
      1,
      1,
      1,
      1
    ],
    "traps": [
      {
        "x": [
          0,
          1,
          3,
          5,
          6,
          8,
          10,
          12
        ],
        "q": [
          246246,
          534534,
          1087086,
          411411,
          123123,
          90090,
          30030
        ],
        "q0": 246246,
        "barrier": 24024,
        "saddle": 222222,
        "dist": 2,
        "path": [
          [
            [
              0,
              1,
              3,
              5,
              6,
              8,
              10,
              12
            ],
            246246
          ],
          [
            [
              0,
              1,
              3,
              4,
              5,
              6,
              8,
              10
            ],
            222222
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              8
            ],
            525525
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ],
            825396
          ]
        ],
        "rho": [
          52512,
          52513
        ],
        "pathRho": [
          [
            52512,
            52513
          ],
          [
            35476,
            35477
          ],
          [
            65666,
            65667
          ],
          [
            148858,
            148859
          ]
        ],
        "barrierFrac": "1/105"
      },
      {
        "x": [
          0,
          2,
          4,
          6,
          7,
          8,
          10,
          12
        ],
        "q": [
          645216,
          768768,
          522522,
          282711,
          183183,
          90090,
          30030
        ],
        "q0": 645216,
        "barrier": 103389,
        "saddle": 541827,
        "dist": 2,
        "path": [
          [
            [
              0,
              2,
              4,
              6,
              7,
              8,
              10,
              12
            ],
            645216
          ],
          [
            [
              0,
              2,
              4,
              5,
              6,
              7,
              8,
              10
            ],
            541827
          ],
          [
            [
              0,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ],
            690261
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ],
            825396
          ]
        ],
        "rho": [
          155620,
          155621
        ],
        "pathRho": [
          [
            155620,
            155621
          ],
          [
            119109,
            119110
          ],
          [
            144431,
            144432
          ],
          [
            148858,
            148859
          ]
        ],
        "barrierFrac": "241/5880"
      },
      {
        "x": [
          0,
          3,
          4,
          6,
          7,
          9,
          10,
          13
        ],
        "q": [
          305404,
          740278,
          790614,
          377146,
          177408,
          103950,
          27720
        ],
        "q0": 305404,
        "barrier": 30184,
        "saddle": 275220,
        "dist": 2,
        "path": [
          [
            [
              0,
              3,
              4,
              6,
              7,
              9,
              10,
              13
            ],
            305404
          ],
          [
            [
              0,
              1,
              3,
              4,
              6,
              7,
              10,
              13
            ],
            275220
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              6,
              7,
              10
            ],
            276276
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ],
            825396
          ]
        ],
        "rho": [
          85184,
          85185
        ],
        "pathRho": [
          [
            85184,
            85185
          ],
          [
            64201,
            64202
          ],
          [
            26528,
            26529
          ],
          [
            148858,
            148859
          ]
        ],
        "barrierFrac": "7/585"
      },
      {
        "x": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13
        ],
        "q": [
          600248,
          657888,
          568904,
          404392,
          180208,
          83160,
          27720
        ],
        "q0": 600248,
        "barrier": 80040,
        "saddle": 520208,
        "dist": 3,
        "path": [
          [
            [
              0,
              1,
              3,
              5,
              7,
              9,
              11,
              13
            ],
            600248
          ],
          [
            [
              0,
              1,
              3,
              5,
              6,
              7,
              9,
              11
            ],
            520208
          ],
          [
            [
              0,
              1,
              3,
              4,
              5,
              6,
              7,
              9
            ],
            598026
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ],
            825396
          ]
        ],
        "rho": [
          152048,
          152049
        ],
        "pathRho": [
          [
            152048,
            152049
          ],
          [
            103833,
            103834
          ],
          [
            119285,
            119286
          ],
          [
            148858,
            148859
          ]
        ],
        "barrierFrac": "667/21021"
      }
    ]
  },
  {
    "k": 9,
    "n": 1287,
    "top": 1049763,
    "topRows": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ]
    ],
    "topRho": [
      153062,
      153063
    ],
    "localMaxRows": 5,
    "terminalPlateauComponents": 5,
    "plateauSizes": [
      1,
      1,
      1,
      1,
      1
    ],
    "traps": [
      {
        "x": [
          0,
          1,
          2,
          5,
          6,
          7,
          10,
          11,
          12
        ],
        "q": [
          753246,
          582504,
          593424,
          324168,
          162708,
          76440,
          30030
        ],
        "q0": 753246,
        "barrier": 8502,
        "saddle": 744744,
        "dist": 2,
        "path": [
          [
            [
              0,
              1,
              2,
              5,
              6,
              7,
              10,
              11,
              12
            ],
            753246
          ],
          [
            [
              0,
              1,
              2,
              4,
              5,
              6,
              7,
              10,
              12
            ],
            744744
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              10
            ],
            960960
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ],
            1049763
          ]
        ],
        "rho": [
          145763,
          145764
        ],
        "pathRho": [
          [
            145763,
            145764
          ],
          [
            125996,
            125997
          ],
          [
            164135,
            164136
          ],
          [
            153062,
            153063
          ]
        ],
        "barrierFrac": "109/32340"
      },
      {
        "x": [
          0,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "q": [
          762619,
          728065,
          551005,
          225537,
          148824,
          76440,
          30030
        ],
        "q0": 762619,
        "barrier": 1287,
        "saddle": 761332,
        "dist": 2,
        "path": [
          [
            [
              0,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
            ],
            762619
          ],
          [
            [
              0,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              12
            ],
            761332
          ],
          [
            [
              0,
              2,
              4,
              5,
              6,
              7,
              8,
              10,
              12
            ],
            867867
          ],
          [
            [
              0,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              10
            ],
            906906
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ],
            1049763
          ]
        ],
        "rho": [
          153760,
          153761
        ],
        "pathRho": [
          [
            153760,
            153761
          ],
          [
            155471,
            155472
          ],
          [
            165133,
            165134
          ],
          [
            165685,
            165686
          ],
          [
            153062,
            153063
          ]
        ],
        "barrierFrac": "1/1960"
      },
      {
        "x": [
          0,
          1,
          3,
          5,
          6,
          7,
          9,
          11,
          13
        ],
        "q": [
          788728,
          748520,
          541880,
          229192,
          117180,
          69300,
          27720
        ],
        "q0": 788728,
        "barrier": 17334,
        "saddle": 771394,
        "dist": 2,
        "path": [
          [
            [
              0,
              1,
              3,
              5,
              6,
              7,
              9,
              11,
              13
            ],
            788728
          ],
          [
            [
              0,
              1,
              3,
              4,
              5,
              6,
              7,
              9,
              11
            ],
            771394
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              9
            ],
            1013298
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ],
            1049763
          ]
        ],
        "rho": [
          151220,
          151221
        ],
        "pathRho": [
          [
            151220,
            151221
          ],
          [
            146338,
            146339
          ],
          [
            156501,
            156502
          ],
          [
            153062,
            153063
          ]
        ],
        "barrierFrac": "963/140140"
      },
      {
        "x": [
          0,
          1,
          2,
          3,
          4,
          10,
          11,
          12,
          13
        ],
        "q": [
          599340,
          713664,
          591570,
          376488,
          133350,
          80388,
          27720
        ],
        "q0": 599340,
        "barrier": 23394,
        "saddle": 575946,
        "dist": 2,
        "path": [
          [
            [
              0,
              1,
              2,
              3,
              4,
              10,
              11,
              12,
              13
            ],
            599340
          ],
          [
            [
              0,
              1,
              2,
              3,
              9,
              10,
              11,
              12,
              13
            ],
            575946
          ],
          [
            [
              0,
              1,
              3,
              7,
              9,
              10,
              11,
              12,
              13
            ],
            597618
          ],
          [
            [
              0,
              1,
              3,
              5,
              7,
              9,
              10,
              11,
              13
            ],
            699256
          ],
          [
            [
              0,
              1,
              3,
              5,
              6,
              7,
              9,
              11,
              13
            ],
            788728
          ],
          [
            [
              0,
              1,
              3,
              4,
              5,
              6,
              7,
              9,
              11
            ],
            771394
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              9
            ],
            1013298
          ],
          [
            [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ],
            1049763
          ]
        ],
        "rho": [
          135314,
          135315
        ],
        "pathRho": [
          [
            135314,
            135315
          ],
          [
            99449,
            99450
          ],
          [
            110041,
            110042
          ],
          [
            127886,
            127887
          ],
          [
            151220,
            151221
          ],
          [
            146338,
            146339
          ],
          [
            156501,
            156502
          ],
          [
            153062,
            153063
          ]
        ],
        "barrierFrac": "557/60060"
      }
    ]
  },
  {
    "k": 10,
    "n": 715,
    "top": 1272557,
    "topRows": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "topRho": [
      155562,
      155563
    ],
    "localMaxRows": 1,
    "terminalPlateauComponents": 1,
    "plateauSizes": [
      1
    ],
    "traps": []
  },
  {
    "k": 11,
    "n": 286,
    "top": 1466751,
    "topRows": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ]
    ],
    "topRho": [
      158896,
      158897
    ],
    "localMaxRows": 1,
    "terminalPlateauComponents": 1,
    "plateauSizes": [
      1
    ],
    "traps": []
  },
  {
    "k": 12,
    "n": 78,
    "top": 1627483,
    "topRows": [
      [
        0,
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
        12
      ]
    ],
    "topRho": [
      163803,
      163804
    ],
    "localMaxRows": 1,
    "terminalPlateauComponents": 1,
    "plateauSizes": [
      1
    ],
    "traps": []
  },
  {
    "k": 13,
    "n": 13,
    "top": 1715296,
    "topRows": [
      [
        0,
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
        13
      ]
    ],
    "topRho": [
      168412,
      168413
    ],
    "localMaxRows": 1,
    "terminalPlateauComponents": 1,
    "plateauSizes": [
      1
    ],
    "traps": []
  },
  {
    "k": 14,
    "n": 1,
    "top": 1777734,
    "topRows": [
      [
        0,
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
        12,
        13
      ]
    ],
    "topRho": [
      168936,
      168937
    ],
    "localMaxRows": 1,
    "terminalPlateauComponents": 1,
    "plateauSizes": [
      1
    ],
    "traps": []
  }
]
```

At k=8 and9 there are each exactly five local maxima; four are nonglobal. All terminal plateaus are singleton. For k≥10 there is exactly ONE local maximum, global, so strict one-swap ascent from any row terminates at it. The k=12 and13 winners are NOT consecutive (omit 11 in the former from 0..12 and in the latter from 0..13). The k8 and k9 maxima are consecutive. These facts are about sector coverage in the stated anchored bank, not every LRC row.

Every nonglobal trapped row of k=8 is improved by exchanging at most three nonzero members, with exactly one needing three. At k9 exactly two suffice for all four traps. Thus the minimum uniformly sufficient monotone exchange radii over the whole finite graph are **3,2,1** at k8,9,10..13 (k14 has one vertex and needs zero). If one insists on single swaps, unavoidable max coverage loss is 241/5880 at k8, and 557/60060 at k9. These are exact maximin barriers, not merely greedy descent failures.

## Root-sidecar diagnosis

S263 already proved all 4096 of these PGFs simple and no nontrivial root-of-unity ratios; actual collisions cannot explain ANY of these traps. Small root radius is also not necessary. In k8 the greatest-debt hybrid {0,2,4,6,7,8,10,12} has radius (1.55620,1.55621], strictly above the global AP's (1.48858,1.48859]. The odd-spread trap also has larger root radius than the global winner. In k9 a third trap {0,5,6,7,8,9,10,11,12} similarly has larger root radius. Therefore moving monotonically upward in root margin cannot discharge those three actual coverage traps; their target has smaller radius. The other traps may have lower root radius, so the sign of the debt is not fixed by that scalar. This verifies the source's two-map distinction with actual certificates.

The widest-path algorithm initializes b(E*)=h(E*), b(other)=-1; choose unsettled maximum b and update its neighbors b'←max(b',min(b,h')). Correctness is the standard greedy cut proof: any still-unsettled path from E* crosses a last settled vertex, whose already-certified bottleneck provides an upper bound on the first unsettled vertex and hence on the whole path. Recording the predecessor on each strict update gives a path attaining equality. Exhaustively computing neighbor distances to all higher h certifies two/three-swap minimality independently. Because monotone steps always strictly raise an integer h in a finite graph, the stated local radii produce a terminating constructive ascent.

## Replay

```js
const D=2522520;let cuts=[0,D];for(let e=1;e<=13;e++)for(let i=0;i<=7*e;i++)cuts.push(i*D/(7*e));cuts=[...new Set(cuts)].sort((a,b)=>a-b);let cells=cuts.slice(1).map((hi,i)=>({w:hi-cuts[i],bits:Array.from({length:14},(_,e)=>1<<(Math.floor(7*e*(hi+cuts[i])/(2*D))%7))}));let groups={};
for(let id=0;id<8192;id++){let x=[0];for(let j=0;j<13;j++)if(id>>j&1)x.push(j+1);if(x.length<8)continue;let q=Array(7).fill(0);for(let c of cells){let s=0;for(let e of x)s|=c.bits[e];q[7-s.toString(2).replace(/0/g,"").length]+=c.w}(groups[x.length]??=[]).push({x,id,q,q0:q[0]})}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function schur(q,a,b){let n=q.length-1,A=BigInt(a),B=BigInt(b);let p=q.map((v,i)=>BigInt(v)*A**BigInt(i)*B**BigInt(n-i)).reverse();while(p.length>1){let x=p[0],y=p.at(-1);if(x*x>=y*y)return false;let z=p.slice(1).map((v,i)=>y*v-x*p[p.length-2-i]);let g=z.reduce(gcd,0n);if(!g)return false;p=z.map(v=>v/g)}return true}
function bracket(q){let lo=0,hi=1000000;while(hi-lo>1){let m=(lo+hi)>>1;if(schur(q,m,100000))lo=m;else hi=m}return [lo,hi]}
for(let [k,L] of Object.entries(groups)){let map=new Map(L.map((r,i)=>[r.id,i])),adj=L.map(r=>{let a=[];for(let i=0;i<13;i++)if(r.id>>i&1)for(let j=0;j<13;j++)if(!(r.id>>j&1))a.push(map.get(r.id^(1<<i)^(1<<j)));return a}),top=Math.max(...L.map(r=>r.q0)),start=L.map((r,i)=>r.q0===top?i:-1).filter(i=>i>=0),best=L.map(()=>-1),par=L.map(()=>-1),used=new Set();for(let i of start)best[i]=top;for(let it=0;it<L.length;it++){let v=-1;for(let i=0;i<L.length;i++)if(!used.has(i)&&(v<0||best[i]>best[v]))v=i;used.add(v);for(let z of adj[v]){let b=Math.min(best[v],L[z].q0);if(b>best[z]){best[z]=b;par[z]=v}}}let loc=L.map((r,i)=>adj[i].every(j=>L[j].q0<=r.q0)?i:-1).filter(i=>i>=0),seen=new Set(),plateau=[];for(let i of loc)if(!seen.has(i)){let Q=[i],exit=false;seen.add(i);for(let v of Q)for(let z of adj[v]){if(L[z].q0>L[i].q0)exit=true;if(L[z].q0===L[i].q0&&!seen.has(z)){seen.add(z);Q.push(z)}}if(!exit)plateau.push(Q)}let traps=loc.filter(i=>L[i].q0!==top).map(i=>{let r=L[i],dist=99;for(let s of L)if(s.q0>r.q0)dist=Math.min(dist,((s.id^r.id).toString(2).replace(/0/g,"").length)/2);let path=[];for(let j=i;j>=0;j=par[j])path.push([L[j].x,L[j].q0,bracket(L[j].q)]);return {x:r.x,q:r.q,q0:r.q0,barrier:r.q0-best[i],saddle:best[i],dist,path}});console.log({k,n:L.length,top,topRows:start.map(i=>L[i].x),rho:bracket(L[start[0]].q),loc:loc.length,plateau:plateau.length,traps})}
```

## Fresh structural cross-links

* [S39 defect-five exact finite descent](https://github.com/eliottcassidy2000/each-problem/blob/c7587d5a5bc9f05104b60001cdfb4327dadb9f86/lonely-runner/erdos-named-02294-s39-defect-five-strict-locus-closure.md): a finite hierarchy clears a named shell only after its explicit tail is controlled. Here the exact three-swap horizon is for the bank, not all integer speeds.
* [S130 Farey mutation homogeneity](https://github.com/eliottcassidy2000/each-problem/blob/8eaa8f7dedf8a5ad83ac7e0bc7023a0d5fba2334/lonely-runner/erdos-named-02316-s130-homogeneous-farey-mutation-classification.md): a scalar comparison can reverse the objective order if it drops the required scale. The exact root radius reversal is analogous.
* [S264b Ising support obstruction](https://github.com/eliottcassidy2000/each-problem/commit/83ece39bf8ecea3389979a9c3781feb912001cc5): all states obstruct ferromagnetic support despite positive pair marginals; no universal attractive-coupling ascent can be assumed.
* Peer [minimum-triangle interval recursion](https://github.com/eliottcassidy2000/each-problem/commit/35014f3132b35729960723a9314c6d366ab25f1f) has an actual interval recurrence because every cut constrains its one backward edge. The present graph uses an actual exchange path and charges the bottleneck instead of relying on local score order. Peer [first-creator Fourier typicality](https://github.com/eliottcassidy2000/each-problem/commit/5290a34fdf4bb26e90a89b268e114d71d7ff8245) similarly isolates a finite rare stratum without eliminating it by an aggregate tendency.

No general LRC clearance. Next extend the graph to wider source grids with interval-equivalent compression; root margin alone cannot provide the monotone certificate.
