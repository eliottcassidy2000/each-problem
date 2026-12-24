# S259b — Faithful cyclic-triple transfer requires gluing signs, not local H receipts

Source: [S259b archive entry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43765), [obstruction-transfer scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/tournament_obstruction_transfer_atlas_codex_s259.py). The archived scout ranks proof obligations but does not prove a transfer. Here is a literal legality precondition for using the tournament H=7/21 exclusions on a proposed incidence carrier.

## Exact sign compiler (all sizes)

For a labelled hypergraph X of cyclic triples, introduce one bit x_ab for a<b, value 1 meaning a→b. A triple a<b<c is cyclic iff x_ab=x_bc=1−x_ac. Therefore each demanded cyclic triple contributes two signed equality edges between arc-bit variables, x_ab⊕x_bc=0 and x_ab⊕x_ac=1. A negative XOR loop is an immediate obstruction. Otherwise choose a representative b_j per connected component, and write x_e=b_j⊕s_e by graph traversal. Each **absent** triple now requires NAE(x_ab,x_bc,1−x_ac). A clause with two equal-component opposite signs is automatically satisfied; three equal-component equal signs is a forced extra cyclic triple; two equal literals reduce to a binary signed inequality. Retain every other NAE clause. Realizability iff this residual finite signed NAE instance is satisfiable, by substitution both directions. All arc variables, including unmentioned singleton components, are retained. This is an exact compiler, not a claim that a local NAE solution automatically lifts.

This is a direct analogue of the earlier #151 signed NAE selector ledger, with the legal carrier now a complete tournament. It separates forced expansion, parity and global capacity obstructions into different debts.

## A closed all-order subclass: one apex

Assume all marked cyclic triples contain v. Form the graph L on V−v with edge ij iff vij is marked. There is a tournament realizing exactly X iff L is a chain graph (bipartite, no induced 2K2). Proof: the rim must be transitive, since absence of all directed triangles implies transitivity. Let A be the outneighbors of v and B its inneighbors. An edge ij of L requires i∈A,j∈B and i preceding j in the rim's total order. Consequently the A-neighborhoods in B are nested. Conversely choose a bipartition with nested neighborhoods; order A by decreasing neighborhoods, insert each b∈B just after the initial segment of A in its neighborhood, and orient the rim forward, v→A and B→v. This realizes exactly L. Isolates can be inserted consistently. Bipartite 2K2-free is equivalent to nested neighborhoods: incomparable neighborhoods give an induced 2K2 and vice versa.

Equivalent forbidden induced tests on L are K3, 2K2, C5. Necessity follows from bipartiteness and nestedness. For sufficiency, a shortest odd cycle in a triangle-free nonbipartite graph is induced; if length≥7 it contains an induced 2K2 (vertices 0,1,3,4), hence only C5 remains. Thus this special transfer is decidable from cards containing v of size at most six, and six is sharp: the cone over C5 has all five-vertex cards realizable, but no global lift. The cone over 2K2 is a five-vertex failure invisible on four cards. The cone over P4 is legal (and P4 is exactly the archived H=21 OCF skeleton, but here its role is a **link**, not an OCF conflict graph; the predicate must not be silently changed). These are infinite-size local-to-global results for one-apex carriers, not general tournament reconstruction.

## Complete minimal obstruction census at orders five and six

Enumerate every possible tournament orientation, retain its labelled cyclic-triple mask; then enumerate every 3-uniform mask and retain those whose every one-vertex deletion restriction lies in the actual smaller realization deck. Size four has 11 legal masks, size five 208, size six 8563. By heredity all proper cards are then legal. Counts below are exact labelled masks (first column local, second global failure), grouped by number of demanded triples:

```json
[
  {
    "n": 5,
    "counts": {
      "0": [
        1,
        0
      ],
      "1": [
        10,
        0
      ],
      "2": [
        45,
        15
      ],
      "3": [
        100,
        30
      ],
      "4": [
        85,
        0
      ],
      "5": [
        12,
        0
      ]
    },
    "badCount": 45,
    "cat": {
      "global-NAE": 45
    },
    "orbits": [
      {
        "m": 12,
        "size": 15,
        "k": 2,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            2,
            3
          ]
        ]
      },
      {
        "m": 76,
        "size": 30,
        "k": 3,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            2,
            3
          ],
          [
            1,
            2,
            3
          ]
        ]
      }
    ]
  },
  {
    "n": 6,
    "counts": {
      "0": [
        1,
        0
      ],
      "1": [
        20,
        0
      ],
      "2": [
        100,
        0
      ],
      "3": [
        420,
        0
      ],
      "4": [
        1365,
        120
      ],
      "5": [
        2004,
        792
      ],
      "6": [
        3930,
        1260
      ],
      "7": [
        3780,
        1920
      ],
      "8": [
        1305,
        270
      ],
      "9": [
        120,
        120
      ],
      "10": [
        12,
        12
      ]
    },
    "badCount": 4494,
    "cat": {
      "parity": 2394,
      "global-NAE": 1560,
      "forced-extra": 540
    },
    "orbits": [
      {
        "m": 220,
        "size": 72,
        "k": 5,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ]
        ]
      },
      {
        "m": 1065,
        "size": 120,
        "k": 4,
        "T": [
          [
            0,
            1,
            2
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            4
          ],
          [
            1,
            2,
            3
          ]
        ]
      },
      {
        "m": 1070,
        "size": 360,
        "k": 5,
        "T": [
          [
            0,
            1,
            3
          ],
          [
            0,
            1,
            4
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            4
          ],
          [
            1,
            2,
            3
          ]
        ]
      },
      {
        "m": 1244,
        "size": 360,
        "k": 6,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ],
          [
            1,
            2,
            3
          ]
        ]
      },
      {
        "m": 1577,
        "size": 360,
        "k": 5,
        "T": [
          [
            0,
            1,
            2
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            4
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            3
          ]
        ]
      },
      {
        "m": 3164,
        "size": 120,
        "k": 6,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ]
        ]
      },
      {
        "m": 3292,
        "size": 360,
        "k": 7,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ]
        ]
      },
      {
        "m": 3476,
        "size": 360,
        "k": 6,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            3,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ]
        ]
      },
      {
        "m": 3860,
        "size": 360,
        "k": 6,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            3,
            5
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ]
        ]
      },
      {
        "m": 7572,
        "size": 360,
        "k": 7,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            3,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ],
          [
            1,
            2,
            5
          ]
        ]
      },
      {
        "m": 7592,
        "size": 360,
        "k": 7,
        "T": [
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            4
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            3,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ],
          [
            1,
            2,
            5
          ]
        ]
      },
      {
        "m": 13628,
        "size": 180,
        "k": 8,
        "T": [
          [
            0,
            1,
            4
          ],
          [
            0,
            1,
            5
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            4
          ],
          [
            0,
            3,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ]
        ]
      },
      {
        "m": 13666,
        "size": 360,
        "k": 7,
        "T": [
          [
            0,
            1,
            3
          ],
          [
            0,
            2,
            4
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ]
        ]
      },
      {
        "m": 13792,
        "size": 360,
        "k": 7,
        "T": [
          [
            0,
            2,
            4
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            3,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ]
        ]
      },
      {
        "m": 14016,
        "size": 60,
        "k": 6,
        "T": [
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ]
        ]
      },
      {
        "m": 14032,
        "size": 120,
        "k": 7,
        "T": [
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ]
        ]
      },
      {
        "m": 31440,
        "size": 90,
        "k": 8,
        "T": [
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            3,
            4
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            4
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ],
          [
            1,
            3,
            5
          ]
        ]
      },
      {
        "m": 88662,
        "size": 120,
        "k": 9,
        "T": [
          [
            0,
            1,
            3
          ],
          [
            0,
            1,
            4
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            2,
            5
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            4
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            5
          ],
          [
            2,
            3,
            4
          ]
        ]
      },
      {
        "m": 242467,
        "size": 12,
        "k": 10,
        "T": [
          [
            0,
            1,
            2
          ],
          [
            0,
            1,
            3
          ],
          [
            0,
            2,
            4
          ],
          [
            0,
            3,
            5
          ],
          [
            0,
            4,
            5
          ],
          [
            1,
            2,
            5
          ],
          [
            1,
            3,
            4
          ],
          [
            1,
            4,
            5
          ],
          [
            2,
            3,
            4
          ],
          [
            2,
            3,
            5
          ]
        ]
      }
    ]
  }
]
```

Hence at n=5 there are 253 locally legal masks, 45 false positives, two relabelling types (15 two-triple, 30 three-triple). Both are residual NAE debts, not parity contradictions or forced extras. At n=6 there are 13057 locally legal masks, 4494 failures in 19 types, with 2394 parity defects, 540 consistent equality systems forcing an extra triple, and 1560 genuine residual NAE failures. The four-triple type already fails, so a search only for long odd XOR loops misses real obstructions. This finite census does not assert a universal six-card criterion for arbitrary hypergraphs.

## Fresh structural transfers

- [March 3-uniform incidence census](https://github.com/eliottcassidy2000/math/blob/8c33d8d9df1f5629767ef4dbc23d0d58fb629c40/04-computation/b_3uniform_v2.txt) supplies the correct labelled incidence domain, rather than a scalar c3.
- [May 31 S430 incidence core](https://github.com/eliottcassidy2000/math/blob/10d88cbf0016e20d4b1585ce1a75edb8c0bba589/05-knowledge/hypotheses/HYP-1900-lrc-tournament-incidence-core.md) supplies observer owners; retaining components of signed arc variables is stronger than retaining counts of marked triples.
- [Cyclic-triple modular decomposition](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/session80_tournament_symmetry_20261027/C3_FAMILIES.md) gives a different route after realizability, not a substitute for checking it.
- Peer [named return checkerboard](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) hides a primitive H3 generator from both marginals. Our obstruction hides in joint arc-bit consistency despite every proper card being real. In either case the common object, not separately feasible projections, is the missing register. This is an analogy of gluing predicates, not a claim about path homology.

## Replay (plain JS, all finite masks)

```js
function comb(n,k){let a=[];function f(i,x){if(x.length===k){a.push(x);return}for(let j=i;j<n;j++)f(j+1,[...x,j])}f(0,[]);return a}
function deck(n){let E=comb(n,2),T=comb(n,3),I=new Map(E.map((e,i)=>[e.join(),i])),P=T.map(([a,b,c])=>[I.get([a,b].join()),I.get([b,c].join()),I.get([a,c].join())]);let set=new Set();for(let m=0;m<2**E.length;m++){let h=0;for(let i=0;i<T.length;i++){let [a,b,c]=P[i];if(((m>>a)&1)===((m>>b)&1)&&((m>>a)&1)!==((m>>c)&1))h|=1<<i}set.add(h)}return {T,E,P,set}}
for(let n of [5,6]){let d=deck(n),sub=deck(n-1),I=new Map(d.T.map((x,i)=>[x.join(),i])),maps=comb(n,n-1).map(S=>sub.T.map(t=>I.get(t.map(i=>S[i]).join()))),counts={},bad=[],cat={};for(let m=0;m<2**d.T.length;m++){if(!maps.every(map=>{let q=0;for(let i=0;i<map.length;i++)if(m>>map[i]&1)q|=1<<i;return sub.set.has(q)}))continue;let k=m.toString(2).replace(/0/g,"").length;counts[k]??=[0,0];counts[k][0]++;if(d.set.has(m))continue;counts[k][1]++;bad.push(m);let adj=d.E.map(()=>[]);for(let i=0;i<d.P.length;i++)if(m>>i&1){let [a,b,c]=d.P[i];for(let [u,v,s] of [[a,b,0],[a,c,1]]){adj[u].push([v,s]);adj[v].push([u,s])}}let C=d.E.map(()=>-1),S=d.E.map(()=>0),ok=true,cc=0;for(let a=0;a<d.E.length;a++)if(C[a]<0){let Q=[a];C[a]=cc++;for(let u of Q)for(let [v,s] of adj[u]){if(C[v]<0){C[v]=C[u];S[v]=S[u]^s;Q.push(v)}else if(S[u]^S[v]^s)ok=false}}let label="parity";if(ok){let forced=false;for(let i=0;i<d.P.length;i++)if(!(m>>i&1)){let [a,b,c]=d.P[i];if(C[a]===C[b]&&C[a]===C[c]&&S[a]===S[b]&&S[a]!==S[c])forced=true}label=forced?"forced-extra":"global-NAE"}cat[label]=(cat[label]??0)+1}
let perms=[];function f(p){if(p.length===n){perms.push(d.T.map(t=>I.get(t.map(x=>p[x]).sort((a,b)=>a-b).join())));return}for(let v=0;v<n;v++)if(!p.includes(v))f([...p,v])}f([]);let rem=new Set(bad),orbits=[];while(rem.size){let m=rem.values().next().value,orb=new Set();for(let map of perms){let z=0;for(let i=0;i<d.T.length;i++)if(m>>i&1)z|=1<<map[i];orb.add(z)}for(let z of orb)rem.delete(z);orbits.push([m,orb.size])}console.log({n,real:d.set.size,counts,cat,orbits})}
```

Next: for an actual LRC contradiction transfer, determine which observer triplets are *required cyclic*, *required transitive*, or *unobserved*. Equality compression continues to work with unobserved triples simply omitted from both sets; absence from the ledger must not be interpreted as required transitivity. Neither this result nor the atlas solves the general LRC or #151.
