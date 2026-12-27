# Pass 964 — Cyclic faces, frustration, and the two Fano shores of the Klein quartic

Source: [Kind-Pasteur March 21 S18o](https://github.com/eliottcassidy2000/math/commit/1d98b0e2fae094ce52082900ef2c5fd42b6f9d98). Pinned chronological index 700 (raw 701). This is an extension of the archive's Schläfli/Platonic/Fermat comparison, not a proof about the number of Fermat primes.

## Exact orientation problem

Given a connected closed orientable triangular map with simple dual, orient every primal edge. Call a face good when its boundary is a directed cycle. Use coherent boundary traversals. Each triangle has a unique majority sign relative to its boundary traversal: all three edges agree for a cyclic face, and exactly one disagrees for a transitive face. Across an edge joining equal majority signs exactly one face dissents; across an edge joining opposite signs either neither or both dissent. Therefore the number of nongood faces is at least the number of monochromatic edges of the dual coloring, hence at least E−MaxCut.

Conversely, take any maximum cut of the cubic dual. Its monochromatic edges are a matching (otherwise flipping a vertex improves the cut). For each monochromatic edge choose either endpoint face to dissent, and orient all other edges to agree with both incident face signs. This realizes exactly one nongood face per monochromatic edge. Consequently the minimum number of nongood faces equals E−MaxCut. Every optimum arises this way: any extra pair of dissents would violate equality.

At a primal vertex, the number of changes in radial direction along its cyclic link is even. Every good triangle changes direction at every corner; a transitive triangle fails to change direction at its two extreme corners. Therefore the number of bad faces is at least half the number of odd-valent vertices.

More precisely write E for the all-edge mod-two chain and J for the monochromatic edges (as primal edges). Then E+J is the boundary of one sign class of faces. Conversely any J with E+J a boundary corresponds to two opposite dual colorings. In particular, when all primal degrees are odd, the lower bound V/2 is attained exactly by perfect matchings J with [E+J]=0 in H_1(surface; F_2). On the sphere the homology condition is automatic. Each qualifying matching contributes exactly 2^(V/2+1) orientations, since choices of dissent are independent. This is an actual homological selection of matchings, not a scalar parity analogy.

For a polygon map the general maximum is the largest induced bipartite vertex set in its dual: coherent signs on any selected good adjacent faces must oppose, and any such sign assignment can be realized. For a maximum subset with c induced connected components and e edges entirely in its complement, exactly 2^(c+e) edge orientations realize that set (no unselected face can become good, by maximal cardinality).

## Five solids and one compact hyperbolic map

|Map|Faces|Maximum cyclic faces|Optimal labeled edge orientations|
|---|---:|---:|---:|
|Tetrahedron|4|2|24|
|Cube|6|4|6|
|Octahedron|8|8|2|
|Dodecahedron|12|6|8960|
|Icosahedron|20|14|16000|
|Klein quartic triangulation {3,7}|56|44|88137728|

For octahedron use its bipartite dual cube. For cube, dual K_(2,2,2) has exactly three largest induced bipartite sets, each connected with edgeless complement. For dodecahedron enumerate the 4096 subsets of the icosahedral vertex graph, testing induced bipartiteness. Exactly 100 maximal-cardinality six-sets, all connected; 40 have six complement edges and 60 have five. For the three odd-valent triangular maps enumerate perfect matchings: tetrahedron 3 of 3 qualify, icosahedron 125 of 125, Klein 10759 of 346689.

## Reproducible exact census

For p=3,5,7 take the darts of PSL(2,p). Generate by S=(0,-1;1,0), R=(0,-1;1,1), BFS from identity appending S then R by right multiplication. Reduce mod p and identify ± matrices (choose the representative whose first nonzero coefficient is in 1..floor(p/2)). Darts in right cycles of R give faces, S give edges, SR give vertices. Number cycles in least unseen dart order. Each S-edge gives the two face and vertex indices of its two darts. Thus the numbers (V,E,F) are (4,6,4),(12,30,20),(24,84,56) with genus 0,0,3. Tables below give explicit graph data to avoid reliance on labeling conventions.

For a supplied dual edge list, BFS spanning tree starting at face 0, adjacency in increasing edge order. For each nontree edge, in edge order, set one bit on that edge and on each edge in the unique tree path between its endpoints. XOR incident bit masks to define syn(J). A dual edge set is a cut exactly if all its fundamental cycle sums vanish. Thus J is valid iff syn(J)=syn(E); syn(J) XOR syn(E) is the homology label for an all-odd-valent perfect matching. Recursively pair the least unmatched primal vertex with every unmatched neighbor; accumulate matching count at that label. No randomized estimate enters the census.

Replay pseudocode:

```
enum(unmatched, syndrome):
    if unmatched == 0:
        histogram[syndrome XOR target] += 1
        return
    u = least set bit(unmatched)
    for e=(u,v) incident with u:
        if v is unmatched:
            enum(unmatched without u,v, syndrome XOR syn[e])
enum(all_vertices,0)
```

For dodecahedron use the primal p=5 graph as dual and enumerate subsets; two-color each connected component, reject a same-color edge, then count complement edges. Here are the graph arrays (indexing is zero-based; each position is a common primal/dual edge index):
```json
[
 {
  "p": 3,
  "primal": [
   [
    0,
    1
   ],
   [
    1,
    2
   ],
   [
    0,
    3
   ],
   [
    2,
    0
   ],
   [
    3,
    1
   ],
   [
    3,
    2
   ]
  ],
  "dual": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    1,
    3
   ],
   [
    0,
    3
   ],
   [
    1,
    2
   ],
   [
    2,
    3
   ]
  ]
 },
 {
  "p": 5,
  "primal": [
   [
    0,
    1
   ],
   [
    1,
    2
   ],
   [
    0,
    3
   ],
   [
    2,
    0
   ],
   [
    3,
    1
   ],
   [
    1,
    4
   ],
   [
    0,
    5
   ],
   [
    4,
    2
   ],
   [
    2,
    6
   ],
   [
    5,
    3
   ],
   [
    3,
    7
   ],
   [
    1,
    7
   ],
   [
    6,
    0
   ],
   [
    7,
    4
   ],
   [
    4,
    8
   ],
   [
    2,
    8
   ],
   [
    6,
    5
   ],
   [
    5,
    9
   ],
   [
    3,
    9
   ],
   [
    8,
    6
   ],
   [
    9,
    7
   ],
   [
    7,
    10
   ],
   [
    4,
    10
   ],
   [
    6,
    11
   ],
   [
    5,
    11
   ],
   [
    10,
    8
   ],
   [
    8,
    11
   ],
   [
    11,
    9
   ],
   [
    9,
    10
   ],
   [
    10,
    11
   ]
  ],
  "dual": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    1,
    3
   ],
   [
    0,
    4
   ],
   [
    1,
    5
   ],
   [
    2,
    6
   ],
   [
    3,
    7
   ],
   [
    2,
    8
   ],
   [
    4,
    9
   ],
   [
    3,
    10
   ],
   [
    5,
    11
   ],
   [
    6,
    5
   ],
   [
    4,
    7
   ],
   [
    6,
    12
   ],
   [
    8,
    13
   ],
   [
    9,
    8
   ],
   [
    7,
    14
   ],
   [
    10,
    15
   ],
   [
    11,
    10
   ],
   [
    9,
    16
   ],
   [
    11,
    17
   ],
   [
    12,
    17
   ],
   [
    13,
    12
   ],
   [
    14,
    16
   ],
   [
    15,
    14
   ],
   [
    13,
    18
   ],
   [
    16,
    18
   ],
   [
    15,
    19
   ],
   [
    17,
    19
   ],
   [
    18,
    19
   ]
  ]
 },
 {
  "p": 7,
  "primal": [
   [
    0,
    1
   ],
   [
    1,
    2
   ],
   [
    0,
    3
   ],
   [
    2,
    0
   ],
   [
    3,
    1
   ],
   [
    1,
    4
   ],
   [
    0,
    5
   ],
   [
    4,
    2
   ],
   [
    2,
    6
   ],
   [
    5,
    3
   ],
   [
    3,
    7
   ],
   [
    1,
    8
   ],
   [
    6,
    0
   ],
   [
    0,
    9
   ],
   [
    7,
    1
   ],
   [
    8,
    4
   ],
   [
    4,
    10
   ],
   [
    2,
    11
   ],
   [
    9,
    5
   ],
   [
    5,
    12
   ],
   [
    3,
    13
   ],
   [
    1,
    14
   ],
   [
    10,
    2
   ],
   [
    11,
    6
   ],
   [
    6,
    15
   ],
   [
    0,
    15
   ],
   [
    12,
    3
   ],
   [
    13,
    7
   ],
   [
    7,
    14
   ],
   [
    14,
    8
   ],
   [
    8,
    16
   ],
   [
    4,
    12
   ],
   [
    2,
    17
   ],
   [
    15,
    9
   ],
   [
    9,
    18
   ],
   [
    5,
    10
   ],
   [
    3,
    19
   ],
   [
    16,
    4
   ],
   [
    12,
    10
   ],
   [
    10,
    17
   ],
   [
    17,
    11
   ],
   [
    11,
    13
   ],
   [
    6,
    16
   ],
   [
    18,
    5
   ],
   [
    12,
    19
   ],
   [
    19,
    13
   ],
   [
    7,
    18
   ],
   [
    14,
    20
   ],
   [
    8,
    15
   ],
   [
    4,
    21
   ],
   [
    13,
    6
   ],
   [
    16,
    15
   ],
   [
    15,
    22
   ],
   [
    9,
    14
   ],
   [
    5,
    23
   ],
   [
    11,
    7
   ],
   [
    18,
    14
   ],
   [
    20,
    8
   ],
   [
    16,
    21
   ],
   [
    21,
    12
   ],
   [
    10,
    20
   ],
   [
    17,
    22
   ],
   [
    6,
    23
   ],
   [
    22,
    9
   ],
   [
    18,
    23
   ],
   [
    23,
    10
   ],
   [
    12,
    22
   ],
   [
    19,
    20
   ],
   [
    7,
    21
   ],
   [
    14,
    17
   ],
   [
    8,
    19
   ],
   [
    20,
    17
   ],
   [
    22,
    11
   ],
   [
    13,
    23
   ],
   [
    23,
    16
   ],
   [
    15,
    19
   ],
   [
    9,
    17
   ],
   [
    22,
    19
   ],
   [
    20,
    13
   ],
   [
    11,
    21
   ],
   [
    21,
    18
   ],
   [
    16,
    18
   ],
   [
    21,
    22
   ],
   [
    23,
    20
   ]
  ],
  "dual": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    1,
    3
   ],
   [
    0,
    4
   ],
   [
    1,
    5
   ],
   [
    2,
    6
   ],
   [
    3,
    7
   ],
   [
    2,
    8
   ],
   [
    4,
    9
   ],
   [
    3,
    10
   ],
   [
    5,
    11
   ],
   [
    6,
    12
   ],
   [
    4,
    13
   ],
   [
    7,
    14
   ],
   [
    5,
    15
   ],
   [
    6,
    16
   ],
   [
    8,
    17
   ],
   [
    9,
    18
   ],
   [
    7,
    19
   ],
   [
    10,
    20
   ],
   [
    11,
    21
   ],
   [
    12,
    15
   ],
   [
    8,
    22
   ],
   [
    9,
    23
   ],
   [
    13,
    24
   ],
   [
    14,
    13
   ],
   [
    10,
    25
   ],
   [
    11,
    26
   ],
   [
    15,
    27
   ],
   [
    12,
    28
   ],
   [
    16,
    29
   ],
   [
    17,
    30
   ],
   [
    18,
    22
   ],
   [
    14,
    31
   ],
   [
    19,
    32
   ],
   [
    20,
    33
   ],
   [
    21,
    25
   ],
   [
    16,
    34
   ],
   [
    17,
    20
   ],
   [
    22,
    35
   ],
   [
    18,
    36
   ],
   [
    23,
    26
   ],
   [
    24,
    37
   ],
   [
    19,
    38
   ],
   [
    25,
    39
   ],
   [
    21,
    40
   ],
   [
    27,
    41
   ],
   [
    28,
    42
   ],
   [
    29,
    43
   ],
   [
    30,
    34
   ],
   [
    23,
    44
   ],
   [
    24,
    29
   ],
   [
    31,
    45
   ],
   [
    32,
    46
   ],
   [
    33,
    38
   ],
   [
    26,
    47
   ],
   [
    27,
    32
   ],
   [
    28,
    48
   ],
   [
    34,
    49
   ],
   [
    30,
    50
   ],
   [
    35,
    51
   ],
   [
    36,
    52
   ],
   [
    37,
    44
   ],
   [
    31,
    52
   ],
   [
    38,
    53
   ],
   [
    33,
    51
   ],
   [
    39,
    50
   ],
   [
    40,
    48
   ],
   [
    41,
    47
   ],
   [
    42,
    46
   ],
   [
    43,
    48
   ],
   [
    35,
    42
   ],
   [
    36,
    54
   ],
   [
    44,
    55
   ],
   [
    37,
    53
   ],
   [
    45,
    43
   ],
   [
    46,
    52
   ],
   [
    39,
    45
   ],
   [
    40,
    55
   ],
   [
    47,
    54
   ],
   [
    41,
    49
   ],
   [
    49,
    53
   ],
   [
    50,
    54
   ],
   [
    51,
    55
   ]
  ]
 }
]
```

The exact checks:
```json
{
 "matching": [
  {
   "p": 3,
   "total": 3,
   "valid": 3,
   "nodes": 7,
   "nc": 3,
   "target": "7",
   "w": [
    [
     0,
     5
    ],
    [
     2,
     1
    ],
    [
     3,
     4
    ]
   ]
  },
  {
   "p": 5,
   "total": 125,
   "valid": 125,
   "nodes": 391,
   "nc": 11,
   "target": "111",
   "w": [
    [
     0,
     7,
     9,
     19,
     20,
     29
    ],
    [
     0,
     7,
     9,
     19,
     21,
     27
    ],
    [
     0,
     7,
     9,
     23,
     25,
     20
    ],
    [
     0,
     7,
     10,
     16,
     25,
     27
    ],
    [
     0,
     7,
     10,
     16,
     26,
     28
    ]
   ]
  },
  {
   "p": 7,
   "total": 346689,
   "valid": 10759,
   "nodes": 1152226,
   "nc": 29,
   "target": "534115663",
   "w": [
    [
     0,
     7,
     9,
     38,
     23,
     28,
     73,
     71,
     48,
     77,
     34,
     58
    ],
    [
     0,
     7,
     9,
     38,
     23,
     28,
     73,
     71,
     70,
     34,
     52,
     58
    ],
    [
     0,
     7,
     9,
     38,
     23,
     46,
     58,
     73,
     29,
     67,
     33,
     61
    ],
    [
     0,
     7,
     9,
     38,
     23,
     46,
     58,
     73,
     29,
     67,
     52,
     76
    ],
    [
     0,
     7,
     9,
     38,
     23,
     46,
     58,
     73,
     48,
     77,
     53,
     71
    ]
   ]
  }
 ],
 "dodeca": {
  "h": {
   "1,6": 40,
   "1,5": 60
  },
  "count": 8960,
  "masks": 100
 },
 "cuts": [
  {
   "p": 3,
   "G": 12,
   "F": 4,
   "V": 4,
   "E": 6,
   "faceLens": [
    3,
    3
   ],
   "deg": 6,
   "best": 2,
   "sol": [
    -1,
    -1,
    1,
    1
   ],
   "moves": 3,
   "attempt": 0,
   "mono": [
    [
     0,
     [
      0,
      1
     ]
    ],
    [
     5,
     [
      3,
      2
     ]
    ]
   ]
  },
  {
   "p": 5,
   "G": 60,
   "F": 20,
   "V": 12,
   "E": 30,
   "faceLens": [
    3,
    5
   ],
   "deg": 30,
   "best": 6,
   "sol": [
    1,
    -1,
    -1,
    -1,
    -1,
    1,
    1,
    1,
    -1,
    1,
    1,
    -1,
    -1,
    1,
    -1,
    1,
    1,
    1,
    -1,
    -1
   ],
   "moves": 258,
   "attempt": 0,
   "mono": [
    [
     2,
     [
      0,
      3
     ]
    ],
    [
     7,
     [
      4,
      2
     ]
    ],
    [
     11,
     [
      1,
      7
     ]
    ],
    [
     17,
     [
      5,
      9
     ]
    ],
    [
     19,
     [
      8,
      6
     ]
    ],
    [
     29,
     [
      10,
      11
     ]
    ]
   ]
  },
  {
   "p": 7,
   "G": 168,
   "F": 56,
   "V": 24,
   "E": 84,
   "faceLens": [
    3,
    7
   ],
   "deg": 84,
   "best": 12,
   "sol": [
    -1,
    -1,
    1,
    1,
    1,
    1,
    -1,
    -1,
    -1,
    -1,
    -1,
    1,
    1,
    -1,
    1,
    -1,
    1,
    1,
    -1,
    1,
    1,
    -1,
    1,
    1,
    1,
    1,
    -1,
    1,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    1,
    -1,
    1,
    -1,
    -1,
    -1,
    1,
    -1,
    1,
    1,
    1,
    1,
    -1,
    1,
    -1,
    -1,
    1,
    1,
    1,
    1,
    -1,
    -1
   ],
   "moves": 7277,
   "attempt": 0,
   "mono": [
    [
     0,
     [
      0,
      1
     ]
    ],
    [
     10,
     [
      3,
      7
     ]
    ],
    [
     17,
     [
      2,
      11
     ]
    ],
    [
     37,
     [
      16,
      4
     ]
    ],
    [
     38,
     [
      12,
      10
     ]
    ],
    [
     50,
     [
      13,
      6
     ]
    ],
    [
     53,
     [
      9,
      14
     ]
    ],
    [
     54,
     [
      5,
      23
     ]
    ],
    [
     57,
     [
      20,
      8
     ]
    ],
    [
     61,
     [
      17,
      22
     ]
    ],
    [
     75,
     [
      15,
      19
     ]
    ],
    [
     80,
     [
      21,
      18
     ]
    ]
   ]
  }
 ],
 "kleinHistogram": {
  "0": 10759,
  "2259472": 7038,
  "4911632": 4090,
  "6850560": 7038,
  "59376160": 7038,
  "61372464": 7038,
  "62976048": 7038,
  "65178144": 4090,
  "68846208": 7038,
  "70842512": 5258,
  "72380560": 4090,
  "74582656": 7038,
  "126910624": 4090,
  "129170096": 4090,
  "131756720": 4090,
  "133695648": 5258,
  "160068144": 5258,
  "162007072": 7038,
  "163610656": 7038,
  "165870128": 4090,
  "167800848": 7038,
  "170002944": 7038,
  "172655104": 4090,
  "174651408": 5258,
  "227602608": 5258,
  "229804704": 5258,
  "232391328": 7038,
  "234387632": 4090,
  "236647056": 4090,
  "238585984": 4090,
  "240124032": 7038,
  "242383504": 4090,
  "269095424": 7038,
  "271083536": 7038,
  "272687120": 7038,
  "274897408": 4090,
  "327159840": 7038,
  "329411120": 5258,
  "332063280": 4090,
  "334010400": 5258,
  "336629888": 7038,
  "338881168": 7038,
  "341467792": 5258,
  "343414912": 4090,
  "396006048": 4090,
  "397994160": 4090,
  "399532208": 5258,
  "401742496": 4090,
  "427843632": 4090,
  "430053920": 4090,
  "432706080": 5258,
  "434694192": 4090,
  "436888080": 4090,
  "438835200": 4090,
  "440438784": 4090,
  "442690064": 5258,
  "496689840": 4090,
  "498636960": 4090,
  "500175008": 7038,
  "502426288": 4090,
  "504422544": 7038,
  "506632832": 5258,
  "509219456": 5258,
  "511207568": 4090
 }
}
```

## The genus-three Fano split

The 64 labels of the Klein histogram have counts: one zero class 10759; fourteen nonzero classes 5258; twenty-one classes 7038; twenty-eight classes 4090. Total 346689. Left multiplication by S and R commutes with all right dart cycles and therefore permutes primal matchings and homology classes. Under these two actions the orbit sizes are 1,7,7,21,28; the two 7-orbits each become a three-dimensional F2 subspace after adjoining zero. Direct sums give all 64 labels. The sum of nonzero vectors from opposite subspaces belongs to the 21-orbit if their bilinear pairing is zero and the 28-orbit if one. The table below records the edge-syndrome labels, all addition and bilinearity checks were exact, and the first Fano action has permutation group order 168.

```json
{
 "homology": {
  "orbs": [
   {
    "size": 1,
    "count": 10759,
    "first": 0
   },
   {
    "size": 21,
    "count": 7038,
    "first": 2259472
   },
   {
    "size": 28,
    "count": 4090,
    "first": 4911632
   },
   {
    "size": 7,
    "count": 5258,
    "first": 70842512,
    "elements": [
     70842512,
     442690064,
     229804704,
     509219456,
     160068144,
     334010400,
     399532208
    ]
   },
   {
    "size": 7,
    "count": 5258,
    "first": 133695648,
    "elements": [
     133695648,
     432706080,
     329411120,
     174651408,
     227602608,
     341467792,
     506632832
    ]
   }
  ],
  "isSub": [
   true,
   true
  ],
  "direct": 64,
  "bilin": true,
  "nondeg": true,
  "U": [
   70842512,
   442690064,
   229804704,
   509219456,
   160068144,
   334010400,
   399532208
  ],
  "V": [
   133695648,
   432706080,
   329411120,
   174651408,
   227602608,
   341467792,
   506632832
  ]
 },
 "firstFanoAction": {
  "gens": [
   [
    1,
    0,
    2,
    3,
    6,
    5,
    4
   ],
   [
    2,
    3,
    4,
    5,
    0,
    1,
    6
   ]
  ],
  "image": 168
 }
}
```

Indeed each invariant three-dimensional summand is isotropic for the topological mod-two intersection pairing: its radical is nonzero by odd dimension, and the action is transitive on nonzero vectors, so the restriction vanishes. The cross pairing is nondegenerate. Because the first summand has full GL(3,2) image, any invariant nondegenerate cross pairing is unique (its ratio with another commutes with GL(3,2), whose centralizer consists of scalars). Hence the computed pairing is precisely the topological intersection pairing. The resulting counts distinguish the zero sector, the two Fano shores, the 21 orthogonal mixed pairs and 28 nonorthogonal mixed pairs. This realizes a 3+3 duality on a concrete genus-three edge-orientation model.

## Audit and cross-index

The source's triangle hierarchy has the three triangular Platonic types {3,3},{3,4},{3,5}; cube and dodecahedron are dual to two. For a closed equivelar triangulation Euler characteristic is F(3/q−1/2); the infinite hyperbolic plane is simply connected, not an infinite-genus compact surface. The compactified modular curve X(1) has genus zero. Polygon constructibility and curvature impose different gates (e.g. constructible 17-gon vs hyperbolic {3,17}); no conclusion about additional Fermat primes.

Connections to [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [metagraph adjacency and named flips](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): the relevant transition from local cyclicity to global closure is the actual dual cut, and in genus three perfect matchings split into genuine homology sectors. Search of the supporting repositories for Klein quartic directed faces did not produce an exact prior match. Peer follow-up: can twists/reflections act across the two Fano shores, and can the next hyperbolic triangular map attain the odd-valence matching lower bound?

