# Three tame stages give an explicit 14-coordinate equivariant cubic chart

Source [death-star S59p, THM-1325](https://github.com/eliottcassidy2000/math/commit/d57e38ae4d42571e78690f9426842f135acf7842). This completes the requested composition-shaped degree reduction for the archived polynomial, with 11 auxiliary coordinates; no claim of optimal dimension or of a homogeneous pure-power normal form. The previous [torus-isotropy obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b7e0d66042a31f4348d64c57dbca1f637a386701) applies to pure powers, not to this mixed cubic.

## Product gate lemma (simultaneous sharing)

For old polynomial vector G and factor bank f_0,...,f_{s-1} in its input variables, attach s new variables a_j. Input shear adds f_j to a_j; output shear subtracts selected products of the new output coordinates from selected old output coordinates. Both are triangular polynomial automorphisms of determinant one. Thus the resulting map has
```
G'_i = G_i - sum_{(i,j,k)} (a_j+f_j)(a_k+f_k)
G'_{n+j} = a_j + f_j.
```
This is exactly stable left-right equivalence, not replacing factors by unrelated variables in old equations. A collision at old inputs P,Q with new coordinates zero lifts under inverse input shear to (P,-f(P)), (Q,-f(Q)), with the same old output and appended zeros. One stored factor can serve any number of product subtractions. In particular all Jacobian determinants are unchanged under these stages.

## Explicit map

Use 0-based variables x0=x,x1=y,x2=z and start with u=1+xy,
```
F0=u^3*z+y^2*u*(4+3*x*y)
F1=y+3*x*u^2*z+3*x*y^2*(4+3*x*y)
F2=2*x-3*x^2*y-x^3*z
```
Direct polynomial expansion gives det JF=-2; the rational points (0,0,-1/4), (1,-3/2,13/2), (-1,3/2,13/2) all map to (-1/4,0,0).

Stage A (3 to 6 variables) stores x*y^2, 3*x*z+x^2*y*z+3*x*y^2, and 3*x^2*z+9*x*y, at indices 3,4,5. Subtract output products (3,4) from row 0 and (3,5) from row 1. Degree at most 5.

Stage B (6 to 8) stores x*y*z and -x*x3, at 6,7. Subtract product (6,7) from row 0. Degree at most 4.

Stage C (8 to 14) stores, at indices 8,...,13,
```
xy
7*y^2 -3*y*x3 - y*x4 - z*x7
6*x*z - y*x5
x*z
-3*x*x3
-x^2
```
Subtract products (8,9) from row 0, (8,10) and (11,12) from row 1, (8,11) from row 4, and (11,13) from row 2. The xz gate is shared across three products; treating it separately wastes a coordinate. All remaining monomials have degree <=3. The original representative's unit constants have not been deleted; they remain in its expanded linear and mixed lower-degree terms. The normalized chart has identity derivative by swapping/scaling original linear rows.

## Symmetry

The input weights for x0,...,x13 are
```
1, -1, -2, -1, -1, 0, -2, 0, 0, -2, -1, -1, 0, 2
```
Output weights agree except swapping the first and third, as before. Each factor has its assigned homogeneous torus weight, so each input/output shear is equivariant (direct monomial check). The normalized chart preserves the original diagonal action, including the trivial-stabilizer to mu_2 jump at the named collision: appended variables are values of equivariant functions, so the stabilizer of the whole padded point equals that of the original point. This explains why ordinary mixed cubics can carry the symmetry even though an equivariant normalized pure-power-linear model cannot. Four weights are zero; this does not put the colliding points into the fixed locus.

## Replay

This compact data is sufficient to reproduce every coefficient by the gate lemma. Factors are arrays of monomials [coefficient, variable indices...], terms [old row, factor index, factor index]. 
```json
[
  {
    "n": 3,
    "factors": [
      [
        [
          1,
          0,
          1,
          1
        ]
      ],
      [
        [
          3,
          0,
          2
        ],
        [
          1,
          0,
          0,
          1,
          2
        ],
        [
          3,
          0,
          1,
          1
        ]
      ],
      [
        [
          3,
          0,
          0,
          2
        ],
        [
          9,
          0,
          1
        ]
      ]
    ],
    "terms": [
      [
        0,
        0,
        1
      ],
      [
        1,
        0,
        2
      ]
    ]
  },
  {
    "n": 6,
    "factors": [
      [
        [
          1,
          0,
          1,
          2
        ]
      ],
      [
        [
          -1,
          0,
          3
        ]
      ]
    ],
    "terms": [
      [
        0,
        0,
        1
      ]
    ]
  },
  {
    "n": 8,
    "factors": [
      [
        [
          1,
          0,
          1
        ]
      ],
      [
        [
          7,
          1,
          1
        ],
        [
          -3,
          1,
          3
        ],
        [
          -1,
          1,
          4
        ],
        [
          -1,
          2,
          7
        ]
      ],
      [
        [
          6,
          0,
          2
        ],
        [
          -1,
          1,
          5
        ]
      ],
      [
        [
          1,
          0,
          2
        ]
      ],
      [
        [
          -3,
          0,
          3
        ]
      ],
      [
        [
          -1,
          0,
          0
        ]
      ]
    ],
    "terms": [
      [
        0,
        0,
        1
      ],
      [
        1,
        0,
        2
      ],
      [
        4,
        0,
        3
      ],
      [
        1,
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
```
Exact expansion of the original 3-by-3 determinant has a single term -2. The resulting degree sequence is 7,5,4,3. Direct exact finite-field modular checks: 100 deterministic determinant evaluations per prime may be reproduced by iterating points; the scratch replay also checked 100 random points per p=5,7,11,13,101,1009 and the three named collision inputs per field (606 checks). The identity for all points is the tame composition proof, not a sampling inference.

## Archive bridges

- [TRAP determinant factors](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c): a linear-part invariant is not a new determinant theorem; the new content is the shared-factor composition.
- [Finite assembly residual](https://github.com/eliottcassidy2000/math/commit/eecba7cc8ef577791152568fca98b9243c2454f9): reuse a named part instead of paying the same gate twice.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): degree cap and information preserved by the observer are different quantities.
- [Peer exact named residue-height budget](https://github.com/eliottcassidy2000/absolute-shtuka/commit/581ab69aa30a026c8e1c813af75a9bfced29fa97): both proofs retain named coordinates until all products or monomials align, rather than treating a total degree as a full observer.

The 14 coordinates echo the two seven-runner charts and 11 auxiliary coordinates echo the level-11 discussion, but neither numerical match gives a theorem about those objects. The 3→6→8→14 dimensions, 7→5→4→3 degrees and weight multiplicities (3,5,4,1,1) are exact properties of this construction. No claim about acceptance of any external conjecture follows from the transfer.
