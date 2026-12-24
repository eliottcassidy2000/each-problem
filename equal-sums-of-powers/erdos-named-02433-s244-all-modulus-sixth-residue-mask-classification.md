# S244: exact all-modulus sixth-power residue mask classification

Source [S244 scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_sixth_power_collision_sidecar_s244.py). A residue mask is a multiset of sixth-power residue values (not base residue values); ask when the ordinary sum modulo N recovers the entire unordered mask of width w, including zero and repetitions.

## Complete theorem
For N≥2, w≥2, injectivity holds exactly as follows:
- w=2: N in {3,4,7,8,9,19}.
- w=3: N in {4,7,8,9}.
- w≥4: N in {4,7,8,9} with N>w.
Thus width9 or higher has no modulus recovering all masks from its sum. N=1 is trivial.

Proof starts with CRT. For coprime M,K>1 the sixth-residue image is the Cartesian product of the local images. Since each contains 0,1, the two pairs {(0,0),(1,1)} and {(0,1),(1,0)} have the same sum in both coordinates, yet differ as CRT masks. Pad by zeros for larger width. Hence only prime powers need considering.

For p≥5 and a≥2, sixth powers modulo p^a include 1 and 1±6p^(a−1) by binomial expansion. Opposite nonzero perturbations sum to2 just like the repeated 1 pair; distinct because p∤12. For p=3,a≥3, (1±3^(a−2))^6 ≡1±2·3^(a−1) mod3^a, giving the same collision. For p=2,a≥4, (1+2^(a−2))^6≡1+2^(a−1) mod2^a; two repeats sum to2. Remaining prime powers 2,4,8,3,9,7 have binary image {0,1}; count of ones is determined precisely if w<N.

For odd primes p, put m=(p−1)/gcd(6,p−1), size of nonzero sixth-power subgroup. If m even, subgroup contains −1, yielding pair 1,−1 vs 0,0. If m odd and m≥11, number of width2 multisets C(m+2,2)>6m+1≥p, so pigeonhole applies. Remaining possibilities m=1,3,5,7,9 with p=dm+1, d∣6 even (d=2 or6), are easily enumerated; p−1≤54. For m=1, p=3,7. For m=3, p=7 or19; actual m for 7 is1. For m=5, p=11,31; for m=7, p=15 (not prime),43; for m=9, p=19 (actual m=3),55 (not prime). At p=11 counting forces collision, p=31 0+1=16+16 mod31, p=43 1+1=4+41 mod43. At p=19 residues {0,1,7,11}, ten width2 multisets have distinct sums {0,1,2,3,7,8,11,12,14,18}. At width3 the new collision 0+0+0=1+7+11 mod19 eliminates it. Every other failed width2 case fails at width3 by padding. Finally binary images remain injective up to w=N−1 and fail at all w≥N by wrapping the count. Done.

This both strengthens and corrects the interpretation of the archived mask collapse: mod7 and9 necessarily preserve a whole width3 mask whenever sums agree. Mod13,27,41 and all composite moduli with ≥2 prime factors cannot justify that implication even if one particular primitive equality has matching masks. Therefore no claim that the ternary native collision or padded binary support can be recovered by raw modular sums.

## Independent actual finite check
Literal residue sets and unordered width2/3 multisets for all 2≤N≤200 confirm the complete theorem (no extrapolation needed). Critical examples:
```json
{
  "C": [
    {
      "p": 2,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": false,
        "buckets": 2,
        "first": [
          [
            0,
            0
          ],
          [
            1,
            1
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 2,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            0,
            1,
            1
          ]
        ]
      }
    },
    {
      "p": 3,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": false,
        "buckets": 3,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            1,
            1,
            1
          ]
        ]
      }
    },
    {
      "p": 4,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 5,
      "R": [
        0,
        1,
        4
      ],
      "k2": {
        "unique": false,
        "buckets": 5,
        "first": [
          [
            0,
            0
          ],
          [
            1,
            4
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 5,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            0,
            1,
            4
          ]
        ]
      }
    },
    {
      "p": 7,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 8,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 9,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 11,
      "R": [
        0,
        1,
        3,
        4,
        5,
        9
      ],
      "k2": {
        "unique": false,
        "buckets": 11,
        "first": [
          [
            0,
            1
          ],
          [
            3,
            9
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 11,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            1,
            1,
            9
          ],
          [
            1,
            5,
            5
          ],
          [
            3,
            3,
            5
          ],
          [
            3,
            4,
            4
          ],
          [
            4,
            9,
            9
          ]
        ]
      }
    },
    {
      "p": 13,
      "R": [
        0,
        1,
        12
      ],
      "k2": {
        "unique": false,
        "buckets": 5,
        "first": [
          [
            0,
            0
          ],
          [
            1,
            12
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 7,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            0,
            1,
            12
          ]
        ]
      }
    },
    {
      "p": 16,
      "R": [
        0,
        1,
        9
      ],
      "k2": {
        "unique": false,
        "buckets": 5,
        "first": [
          [
            1,
            1
          ],
          [
            9,
            9
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 7,
        "first": [
          [
            0,
            1,
            1
          ],
          [
            0,
            9,
            9
          ]
        ]
      }
    },
    {
      "p": 19,
      "R": [
        0,
        1,
        7,
        11
      ],
      "k2": {
        "unique": true,
        "buckets": 10,
        "first": null
      },
      "k3": {
        "unique": false,
        "buckets": 16,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            1,
            7,
            11
          ]
        ]
      }
    },
    {
      "p": 27,
      "R": [
        0,
        1,
        10,
        19
      ],
      "k2": {
        "unique": false,
        "buckets": 7,
        "first": [
          [
            1,
            1
          ],
          [
            10,
            19
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 10,
        "first": [
          [
            0,
            1,
            1
          ],
          [
            0,
            10,
            19
          ]
        ]
      }
    },
    {
      "p": 31,
      "R": [
        0,
        1,
        2,
        4,
        8,
        16
      ],
      "k2": {
        "unique": false,
        "buckets": 16,
        "first": [
          [
            0,
            1
          ],
          [
            16,
            16
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 26,
        "first": [
          [
            0,
            0,
            1
          ],
          [
            0,
            16,
            16
          ],
          [
            8,
            8,
            16
          ]
        ]
      }
    },
    {
      "p": 43,
      "R": [
        0,
        1,
        4,
        11,
        16,
        21,
        35,
        41
      ],
      "k2": {
        "unique": false,
        "buckets": 29,
        "first": [
          [
            1,
            1
          ],
          [
            4,
            41
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 43,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            1,
            1,
            41
          ],
          [
            1,
            21,
            21
          ],
          [
            4,
            4,
            35
          ],
          [
            4,
            41,
            41
          ],
          [
            11,
            11,
            21
          ],
          [
            11,
            16,
            16
          ],
          [
            16,
            35,
            35
          ]
        ]
      }
    },
    {
      "p": 49,
      "R": [
        0,
        1,
        8,
        15,
        22,
        29,
        36,
        43
      ],
      "k2": {
        "unique": false,
        "buckets": 15,
        "first": [
          [
            1,
            1
          ],
          [
            8,
            43
          ],
          [
            15,
            36
          ],
          [
            22,
            29
          ]
        ]
      },
      "k3": {
        "unique": false,
        "buckets": 22,
        "first": [
          [
            0,
            1,
            1
          ],
          [
            0,
            8,
            43
          ],
          [
            0,
            15,
            36
          ],
          [
            0,
            22,
            29
          ]
        ]
      }
    }
  ],
  "q": [
    {
      "p": 3,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": false,
        "buckets": 3,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            1,
            1,
            1
          ]
        ]
      }
    },
    {
      "p": 4,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 7,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 8,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 9,
      "R": [
        0,
        1
      ],
      "k2": {
        "unique": true,
        "buckets": 3,
        "first": null
      },
      "k3": {
        "unique": true,
        "buckets": 4,
        "first": null
      }
    },
    {
      "p": 19,
      "R": [
        0,
        1,
        7,
        11
      ],
      "k2": {
        "unique": true,
        "buckets": 10,
        "first": null
      },
      "k3": {
        "unique": false,
        "buckets": 16,
        "first": [
          [
            0,
            0,
            0
          ],
          [
            1,
            7,
            11
          ]
        ]
      }
    }
  ]
}
```

CRT also explains why keeping separately sorted local masks does not reconstruct the actual six-slot mark: the two rectangle pairs have identical local masks at each factor, not merely equal sums, yet differ globally. This ambiguity persists with arbitrary extra prime powers by using a constant lane in other factors. A native support test must retain inter-prime slot matching or the original integer bases. This does not construct a nontrivial exact binary sixth-power identity.

Historical bridges: S38 equivariant cut-cycle obstruction over arbitrary rings, S228 cyclotomic exponent inversion, S237 exact joint route contrast fibers. [S242 local prime-slot owner proof](https://github.com/eliottcassidy2000/each-problem/commit/34c21418060bda7c9203731378066283d089282c) supplies a separate global square decoder and cannot be replaced by these residue masks. Peer [S197](https://github.com/eliottcassidy2000/each-problem/commit/3a02a46fae5084f4280125aced45d6293cdec954) likewise distinguishes physically compatible clone banks from integral cycle congruence. Neither aggregate register alone certifies actual compatibility.
