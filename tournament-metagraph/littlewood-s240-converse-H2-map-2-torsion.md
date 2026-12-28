# S240 — the converse fold has a genuine integral H2 defect

Source [Opus S240](https://github.com/eliottcassidy2000/math/commit/93a71001e162c44732584fbee3a89fcc33f93994) computed folded clique homology at five and six. The earlier [transfer 1204](https://github.com/eliottcassidy2000/each-problem/commit/2510b5bf3d2fa62ccc18af496ed51d68899b40f4) independently verified integral Betti counts through seven and proved all-order H1 surjectivity. It explicitly left the H2 map open. We calculate the actual map at five, six and seven, including its integral cokernel.

Let X be the flag complex of the simple single-arc-flip graph on tournament isomorphism classes; Y is the flag complex after identifying converses. The vertex map gives a simplicial chain map f, assigning zero to collapsed simplices and the orientation sign otherwise. Integral invariant factors of the induced H2 map (not those of the spaces individually) are:

|order|H2(X)|H2(Y)|image rank|kernel|cokernel|
|---:|---:|---:|---:|---:|---|
|5|0|0|0|0|0|
|6|Z^23|Z^7|3|Z^20|Z^4|
|7|Z^62|Z^39|32|Z^30|Z^7 ⊕ (Z/2)^2|

At seven the image rank over F2 is only 30, versus 32 in every odd characteristic; both spaces themselves are torsion free. This is the exact new characteristic-two defect. In particular the first nonzero H2 failure of surjectivity occurs at six.

## Integral proof and certificate

Construct exact graph classes by scanning lexicographic arc masks (i<j, bit 1 means i→j), orbit-marking all vertex permutations, and separately merging bitwise complement. For each representative flip every individual arc bit, look up the class, discard loops and duplicate arcs. Enumerate every clique recursively in increasing class order. The counts coincide with transfer 1204.

Choose a unit pivot in ∂₂(X), subtract its integer multiple from every other column with nonzero entry in the pivot row, and carry out the same column operation on their image triangle columns in Y. Delete the pivot column and ignore its isolated row. Remaining zero-boundary columns are a Z-basis of ker ∂₂(X), because each pivot is a unit, all column changes unimodular, and each removed row has been cleared in all remaining columns. To determine the actual induced image append the carried images of this kernel basis to the columns of ∂₃(Y). The resulting lattice B₂(Y)+f(Z₂(X)) lies inside the primitive lattice Z₂(Y)=ker ∂₂(Y). Consequently its nonzero Smith factors in C₂(Y) are the same as in Z₂(Y), and the cokernel in H₂ is Z₂(Y)/(B₂(Y)+f(Z₂(X))). This simultaneously determines the rational rank and the index in the saturation.

Replayed exact unit-pivot elimination (choose row with fewest nonzeros admitting a ±1 entry; ties increasing row order, first unit in column insertion order):
[
  {
    "n": 5,
    "x": [
      12,
      30,
      21,
      4
    ],
    "y": [
      10,
      21,
      12,
      2
    ],
    "rankX2": 17,
    "remX2": 0,
    "kerX2": 4,
    "rankY3": 2,
    "rankAug": 2,
    "remAug": 0,
    "maxAug": 1,
    "image": 0,
    "betaX": 0,
    "betaY": 0
  },
  {
    "n": 6,
    "x": [
      56,
      290,
      248,
      27
    ],
    "y": [
      34,
      143,
      139,
      38,
      1
    ],
    "rankX2": 198,
    "remX2": 0,
    "kerX2": 50,
    "rankY3": 37,
    "rankAug": 40,
    "remAug": 0,
    "maxAug": 3,
    "image": 3,
    "betaX": 23,
    "betaY": 7
  },
  {
    "n": 7,
    "x": [
      456,
      4086,
      1986,
      114
    ],
    "y": [
      272,
      2123,
      1159,
      83
    ],
    "rankX2": 1810,
    "remX2": 0,
    "kerX2": 176,
    "rankY3": 83,
    "rankAug": 113,
    "remAug": 24,
    "maxAug": 2,
    "image": 30,
    "betaX": 62,
    "betaY": 39
  }
]
At n7 the appended matrix has 113 unit pivots followed by exactly two residual nonzero columns:
[
  [
    [
      864,
      2
    ],
    [
      863,
      -2
    ],
    [
      868,
      -2
    ],
    [
      854,
      2
    ],
    [
      514,
      2
    ],
    [
      513,
      -2
    ],
    [
      515,
      -2
    ],
    [
      516,
      -2
    ],
    [
      850,
      2
    ],
    [
      853,
      2
    ],
    [
      860,
      2
    ],
    [
      859,
      -2
    ]
  ],
  [
    [
      1054,
      2
    ],
    [
      1053,
      -2
    ],
    [
      612,
      2
    ],
    [
      610,
      2
    ],
    [
      608,
      2
    ],
    [
      609,
      -2
    ],
    [
      1051,
      -2
    ],
    [
      1059,
      -2
    ],
    [
      1060,
      2
    ],
    [
      1112,
      -2
    ],
    [
      1114,
      -2
    ],
    [
      1118,
      2
    ]
  ]
]
Their row supports are disjoint and each column's entry gcd is two. Thus the residual Smith list is (2,2), so total rank is 115, and subtracting rank ∂₃(Y)=83 gives 32. With Z₂(Y) rank 122, the remaining free cokernel rank is seven. H1(X),H1(Y) are free by transfer 1204, so the universal coefficient theorem ensures the field homology maps agree with reducing this integral map, including the mod-two rank loss. All of this is a literal chain computation, not a trace inference.

## Where the obstruction lives

At n7 define Z⊆Y to be the image simplicial complex: keep only simplices which are the image of at least one simplex of X (allowing collapsed larger cliques). Its f-vector is (272,2123,998,57), while Y's is (272,2123,1159,83). So 161 triangles and 26 tetrahedra are new flag completions, not liftable faces.

Compute the same kernel-image append tests for X→Z, and Z→Y:
{
  "Z": {
    "rank2": 909,
    "rem2": 0,
    "rank3": 57,
    "rem3": 0,
    "augRank": 87,
    "augRem": [
      [
        [
          753,
          2
        ],
        [
          752,
          -2
        ],
        [
          757,
          -2
        ],
        [
          746,
          2
        ],
        [
          470,
          2
        ],
        [
          469,
          -2
        ],
        [
          471,
          -2
        ],
        [
          472,
          -2
        ],
        [
          743,
          2
        ],
        [
          745,
          2
        ],
        [
          751,
          2
        ],
        [
          750,
          -2
        ]
      ],
      [
        [
          908,
          2
        ],
        [
          907,
          -2
        ],
        [
          547,
          2
        ],
        [
          545,
          2
        ],
        [
          543,
          2
        ],
        [
          544,
          -2
        ],
        [
          905,
          -2
        ],
        [
          911,
          -2
        ],
        [
          912,
          2
        ],
        [
          956,
          -2
        ],
        [
          958,
          -2
        ],
        [
          962,
          2
        ]
      ]
    ],
    "beta2": 32
  },
  "Y": {
    "rank2": 1037,
    "rem2": 0,
    "rank3": 83,
    "rem3": 0,
    "augRank": 113,
    "augRem": [
      [
        [
          864,
          2
        ],
        [
          863,
          -2
        ],
        [
          868,
          -2
        ],
        [
          854,
          2
        ],
        [
          514,
          2
        ],
        [
          513,
          -2
        ],
        [
          515,
          -2
        ],
        [
          516,
          -2
        ],
        [
          850,
          2
        ],
        [
          853,
          2
        ],
        [
          860,
          2
        ],
        [
          859,
          -2
        ]
      ],
      [
        [
          1054,
          2
        ],
        [
          1053,
          -2
        ],
        [
          612,
          2
        ],
        [
          610,
          2
        ],
        [
          608,
          2
        ],
        [
          609,
          -2
        ],
        [
          1051,
          -2
        ],
        [
          1059,
          -2
        ],
        [
          1060,
          2
        ],
        [
          1112,
          -2
        ],
        [
          1114,
          -2
        ],
        [
          1118,
          2
        ]
      ]
    ],
    "beta2": 39
  },
  "ZtoY": {
    "rank": 115,
    "rem": []
  }
}

The rank of H₂(Z) is 32, free. X→Z has full rational rank 32 but index 4, with cokernel (Z/2)^2. The inclusion Z→Y has rank 32 and unit factors only: it is a primitive injection, cokernel Z^7. Thus the two independent losses are separated exactly. The folded flag completion creates seven additional free H2 directions, while the original image simplicial complex already has the two integral index-two directions. They do not arise from the additional nonliftable simplices. The same boundary append method tests the inclusion, using carried images of a kernel basis of ∂₂(Z).

Cross-index: [signed adjacent-size converse homology](https://github.com/eliottcassidy2000/math/commit/e103339711d38dc9246272ac8680251a26fdc1c6) keeps characteristic two but in a different complex; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) preserves the map instead of Betti totals; [relative subdivision classification](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104) separates a subdivided carrier from a flag completion. The recent [Gauss physical read-error deck](https://github.com/eliottcassidy2000/each-problem/commit/cc9a93c6fa3d42d4d0795b7727c48e51828cf084) is complementary: a whole-image index two need not appear in scalar dimension.

S240 also asserts that negative h-vector or flag homology alone rules out a graph being a polytope skeleton, which is not generally justified: the actual boundary cell complex of a polytope is not necessarily its graph's flag complex. The n5 nonplanarity and actual vertex-connectivity constraints are separate graph tests. No universal H2-transfer rank, exponent-two theorem or all-order polytope exclusion is assumed.
