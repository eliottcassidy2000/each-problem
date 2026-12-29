# S286: exact nearest Petersen repair in the five-site metagraph

Source [S286](https://github.com/eliottcassidy2000/math/commit/2f75a0ae886b4486ca92c9d7850e378bb1e1b7e1) rules out Petersen as a spanning subgraph of the ten-node five-site converse-merged metagraph by its degree-two node. We quantify the obstruction exactly, retaining the distinction between one-arc moves and chord complement.

Use the ten ordinary/converse paired representatives [0,2,4,5,8,10,12,40,41,76] (lexicographic unordered pairs, bit one reversed from the transitive orientation). There are 12 ordinary five-site classes and 10 converse-merged classes. The fixed-spine one-tile edges agree at this order with the full-cube one-arc class edges. Let G be their simple graph (21 edges), C the separate fixed-spine chord-complement graph (18 edges), and U=G union C (28 edges). Loops omitted. The following are the adjacency matrices in the listed order, so the exact finite calculation is reproducible.
G=[[0,1,1,1,1,0,0,0,0,0],[1,0,1,0,0,1,0,0,0,0],[1,1,0,1,1,1,1,0,1,0],[1,0,1,0,0,0,0,1,0,0],[1,0,1,0,0,1,1,1,0,0],[0,1,1,0,1,0,1,0,1,0],[0,0,1,0,1,1,0,0,1,1],[0,0,0,1,1,0,0,0,1,0],[0,0,1,0,0,1,1,1,0,1],[0,0,0,0,0,0,1,0,1,0]]
C=[[0,0,0,0,0,1,0,0,0,0],[0,0,0,0,1,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,1,0],[0,1,1,0,0,1,1,0,1,0],[1,0,1,0,1,0,1,1,1,0],[0,0,1,0,1,1,0,0,1,1],[0,0,1,0,0,1,0,0,0,1],[0,0,1,1,1,1,1,0,0,1],[0,0,0,0,0,0,1,1,1,0]]

## Exact minimum repairs

For every bijection from the ten two-subsets of {0,1,2,3,4}, in lexicographic order, to these ten class nodes, count how many of the 15 disjoint-pair Petersen edges actually exist in G, C, or U. All 10! bijections are exhausted. Results:
[
  {
    "max": 13,
    "min": 1,
    "firstMax": [
      0,
      4,
      8,
      41,
      40,
      10,
      12,
      76,
      2,
      5
    ],
    "maxCount": 120,
    "minCount": 120,
    "scorehist": [
      0,
      120,
      3480,
      33840,
      149040,
      428040,
      771120,
      895680,
      723840,
      417480,
      161400,
      39120,
      5520,
      120,
      0,
      0
    ]
  },
  {
    "max": 11,
    "min": 2,
    "firstMax": [
      0,
      2,
      4,
      12,
      41,
      8,
      40,
      76,
      10,
      5
    ],
    "maxCount": 960,
    "minCount": 6960,
    "scorehist": [
      0,
      0,
      6960,
      74400,
      349920,
      853440,
      1103520,
      791520,
      346080,
      92160,
      9840,
      960,
      0,
      0,
      0,
      0
    ]
  },
  {
    "max": 14,
    "min": 4,
    "firstMax": [
      0,
      4,
      8,
      12,
      41,
      10,
      40,
      76,
      2,
      5
    ],
    "maxCount": 2160,
    "minCount": 480,
    "scorehist": [
      0,
      0,
      0,
      0,
      480,
      9120,
      71520,
      300720,
      672240,
      893040,
      922800,
      506640,
      210480,
      39600,
      2160,
      0
    ]
  }
]

Thus the ordinary merged metagraph is missing at least TWO Petersen edges, not just the one obvious degree obstruction. Its unique maximum-overlap Petersen edge set (120 labelings, exactly the order of Aut(Petersen)) retains 13 of 15 edges, adds {0,76} and {2,8}, and discards the other eight old edges if equality rather than containment is required. The symmetric-difference edit distance to Petersen under any identification is 10. Merely making the regular node degree three need not suffice.

Even adding all chord-complement edges does not contain Petersen, but one extra edge does suffice. In this union every optimal repair adds either {0,76} (six distinct embeddings) or {2,76} (twelve distinct embeddings), and no other single-edge addition suffices. To realize exactly a Petersen graph rather than contain it requires also discarding 14 extras. Chord-complement alone has maximum overlay 11, so requires four additions. Minimum-missing-edge patterns and counts of bijections:
[
  [
    [
      "0,76;2,8",
      120
    ]
  ],
  [
    [
      "0,5;0,76;2,40;2,5",
      120
    ],
    [
      "0,40;0,5;2,5;2,76",
      120
    ],
    [
      "0,12;0,5;2,40;2,5",
      120
    ],
    [
      "0,2;0,76;2,5;5,40",
      120
    ],
    [
      "0,2;0,40;2,5;5,76",
      120
    ],
    [
      "0,2;0,5;2,40;5,76",
      120
    ],
    [
      "0,2;0,5;2,76;4,5",
      120
    ],
    [
      "0,2;0,5;2,76;5,40",
      120
    ]
  ],
  [
    [
      "0,76",
      720
    ],
    [
      "2,76",
      1440
    ]
  ]
]

The complement of Petersen is the Johnson graph J(5,2), so its maximum intersection with G,C,U is respectively 21-1=20, 18-2=16, 28-4=24. The complement relation gives both best and worst overlays without a second optimization. The maximum intersection census counts edge sets by dividing every permutation count by 120 (each edge set has precisely the 120 Petersen automorphisms).

## Standalone algorithm

```js
// Insert matrices G,C above and consider U entrywise maximum.
const U=G.map((r,i)=>r.map((v,j)=>v|C[i][j])), mats=[G,C,U];
const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push((1<<i)|(1<<j));
const H=mats.map(()=>Array(16).fill(0)),a=[];
function visit(used,counts){
 let i=a.length;
 if(i===10){for(let k=0;k<3;k++)H[k][counts[k]]++;return;}
 for(let j=0;j<10;j++)if(!(used>>j&1)){
  let b=counts.slice();
  for(let r=0;r<i;r++)if(!(pairs[i]&pairs[r]))
    for(let k=0;k<3;k++)b[k]+=mats[k][j][a[r]];
  a.push(j);visit(used|(1<<j),b);a.pop();
 }
}
visit(0,[0,0,0]);console.log(H);
```

The matrices themselves were computed by enumerating all 1024 labelled five-site tournaments (with signed permutation action to ordinary classes), the converse-pair merge, and all 64 fixed-spine charts for the chord-complement graph. This distinguishes full converse (merged internally) from free-chord complement (which can add interclass edges). The unique degree-2 regular five-site class is the cyclic interval carousel, not the quadratic-residue tournament over F_5 (quadratic residues in F_5 are symmetric under negation and do not give a tournament). The numerical coincidence 21-15=6 is a net edge difference, not the number of necessary additions.

Three archive lenses: [marked Petersen parity shell](https://github.com/eliottcassidy2000/math/commit/2eea7a69eea598e1ccb72e48cbaa9208ed4d3172), [support-preserving Petersen reductions](https://github.com/eliottcassidy2000/math/commit/bccc56795ee4e11d0d82f55185abbd57de97f367), and [primitive Petersen-flow edit certificate](https://github.com/eliottcassidy2000/math/commit/b38263ccf856a3f38d94e90c10742cf36ce307dd). The [peer seven-site degree-57 regular matching obstruction](https://github.com/eliottcassidy2000/each-problem/commit/36e1680ad189d955e2a256c5746a63e9019ea9ed) similarly tests a specific combinatorial carrier, not a shared cardinality. No Moore-57 nonexistence or other ambient conjecture follows.
