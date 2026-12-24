# Transfer 246/5415 — S61 every optimal seven-coloring of the triangular-lattice square is affine

Source: [S61 Hadwiger–Nelson six/seven geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session61_hadwiger_six_seven_20261025/SYNTHESIS.md). It classifies the two index-seven lattice kernels and recovers two linear color maps for T². We now remove the periodicity/linearity assumption entirely. This is a theorem about the graph square T² of the triangular lattice, not the full unit-distance graph of the plane.

## The theorem
Choose triangular coordinates (x,y) with six unit steps
d_1=(1,0), d_2=(0,1), d_3=(-1,1), d_4=(-1,0), d_5=(0,-1), d_6=(1,-1).
Graph distance is max(|x|,|y|,|x+y|). Then every proper 7-coloring of T² has the form
c(x,y)=pi(x+3y mod7) or c(x,y)=pi(x+5y mod7)
for a single global permutation pi of the seven colors. The two families are distinct even after palette permutation. Exactly 2*7!=10080 labeled colorings exist on the fixed infinite marked lattice. (In the alternate Eisenstein basis reversing the second coordinate, the maps are x+4y and x+2y as in S61.) Rotations preserve the two types and reflections exchange them.

## Local rigidity on the radius-two flower
Fix the center color 0 and assign its six neighbors the distinct colors 1,2,...,6 counterclockwise, possible because the radius-one flower is a clique in T². Read all color subscripts cyclically mod6 in 1..6. The outer ring consists of six edge-sites E_i=d_i+d_(i+1) and six corners C_i=2d_i. Checking distances to the inner flower excludes all but:
E_i : {i+3,i+4};
C_i : {i+2,i+3,i+4}.
The edge-sites E_i,E_(i+1) have distance two, so they cannot use equal colors. Assign a binary bit to E_i, zero for its first listed color, one for its second. Adjacent bits 10 are forbidden, because those choices coincide in color i+4. Around a six-cycle, forbidding 10 forces every bit equal. Once this is fixed, C_i is adjacent to E_(i−1) and E_i; their two colors exclude two of its three possibilities. Thus the entire radius-two ball is forced by just one bit, and there are at most two patterns. Both arise from the two affine maps x+3y and x+5y, renumbered to the prescribed inner flower. Each is proper because its six step-values are all nonzero and distinct, so any nonzero distance≤2 displacement is a step or difference of distinct steps and cannot lie in the kernel. This proves exactly two local patterns with arbitrary fixed inner labeling.

The independently computed table records the inner-flower avoid lists and their two affine realizations:
```json
[
  {
    "name": "C1",
    "x": [
      2,
      0
    ],
    "allowed": [
      3,
      4,
      5
    ],
    "solutions": [
      3,
      5
    ]
  },
  {
    "name": "C2",
    "x": [
      0,
      2
    ],
    "allowed": [
      4,
      5,
      6
    ],
    "solutions": [
      4,
      6
    ]
  },
  {
    "name": "C3",
    "x": [
      -2,
      2
    ],
    "allowed": [
      1,
      5,
      6
    ],
    "solutions": [
      5,
      1
    ]
  },
  {
    "name": "C4",
    "x": [
      -2,
      0
    ],
    "allowed": [
      1,
      2,
      6
    ],
    "solutions": [
      6,
      2
    ]
  },
  {
    "name": "C5",
    "x": [
      0,
      -2
    ],
    "allowed": [
      1,
      2,
      3
    ],
    "solutions": [
      1,
      3
    ]
  },
  {
    "name": "C6",
    "x": [
      2,
      -2
    ],
    "allowed": [
      2,
      3,
      4
    ],
    "solutions": [
      2,
      4
    ]
  },
  {
    "name": "E1",
    "x": [
      1,
      1
    ],
    "allowed": [
      4,
      5
    ],
    "solutions": [
      5,
      4
    ]
  },
  {
    "name": "E2",
    "x": [
      -1,
      2
    ],
    "allowed": [
      5,
      6
    ],
    "solutions": [
      6,
      5
    ]
  },
  {
    "name": "E3",
    "x": [
      -2,
      1
    ],
    "allowed": [
      1,
      6
    ],
    "solutions": [
      1,
      6
    ]
  },
  {
    "name": "E4",
    "x": [
      -1,
      -1
    ],
    "allowed": [
      1,
      2
    ],
    "solutions": [
      2,
      1
    ]
  },
  {
    "name": "E5",
    "x": [
      1,
      -2
    ],
    "allowed": [
      2,
      3
    ],
    "solutions": [
      3,
      2
    ]
  },
  {
    "name": "E6",
    "x": [
      2,
      -1
    ],
    "allowed": [
      3,
      4
    ],
    "solutions": [
      4,
      3
    ]
  }
]
```

## Adjacent flowers agree in chirality and palette
Consider centers (0,0),(1,0). Their radius-two intersection contains u=(-1,0), v=(0,2). Their displacement (1,2) belongs to the x+3y kernel, not the x+5y kernel. Therefore they must have the same color in any local type-3 flower and different colors in any local type-5 flower. Since the intersection has literal shared sites, adjacent flowers cannot have different types. The rotation R(x,y)=(-y,x+y) scales each type-t linear form by t mod7 (t²=t−1 mod7 for 3,5), so rotates this witness to all six adjacency directions without exchanging types. Hence all flowers have one common type on the connected triangular lattice.

For a fixed type, the palette permutation at any flower (in global lattice coordinates, with the translation absorbed) is fixed by its values on the seven residues of its inner flower. The overlap of adjacent radius-two balls contains that inner flower, since each site at distance<=1 from one center is at distance<=2 from the other. Thus the two local palette maps coincide on all seven residues. Propagate over all centers to obtain one global permutation. The two kernel types yield inequivalent equality relations, witnessed by the same displacement, so the exact count follows. Reflection interchanges them, e.g. exchanging x and y sends t to its reciprocal mod7, and 3*5=1 mod7.

## Consequences for the archived Fano and metric bridge
All optimal T² colorings, even arbitrary nonperiodic candidates, are necessarily one of the two affine period lattices. Keeping their marked triangular faces recovers precisely the two two-face-design choices in S61, hence the same four specialized Fano codes after the palette is forgotten against the fixed geometric marking; arbitrary palette renaming cannot generate the other 12 free-code structures. This last statement requires the canonical pullback of face designs to the geometric flower: allowing an unrelated label permutation would be a different marking, not another coloring under the prescribed chart.

This is stronger than the earlier linear-index classification, but it does not force all 7-colorings of the Euclidean plane to respect a triangular tiling, nor does it settle whether six colors suffice for the full unit-distance graph. It also does not classify individual perfect dominating sets without a full seven-color partition.

## Three archived lenses and one peer
- [S61 synthesis, conjugate norm-seven ideals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session61_hadwiger_six_seven_20261025/SYNTHESIS.md): the two linear choices become a global theorem from the overlapping radius-two flower, not merely an index-seven kernel classification.
- [S60 Boolean reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session60_six_seven_geometry_20261025/reflection/BOOLEAN_REFLECTION.md): reflection exchanges marked Fano structures; our local bit exactly records which conjugate kernel is present.
- [S56 shared-assignment overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/correlated-gluing/THEOREM.md): adjacent local completions must agree on the named overlap; this time a single two-site equality distinguishes the two possible local types, and seven shared residues synchronize the palette.
- [Peer nine-site residue-only packing](https://github.com/eliottcassidy2000/each-problem/commit/ab95a69114a7df0af03b99e7c7072a7c19f7ad7f): an exact local residue tile by itself does not impose integer carries. Our positive rigidity requires all shared overlap constraints, rather than the residue law alone.
