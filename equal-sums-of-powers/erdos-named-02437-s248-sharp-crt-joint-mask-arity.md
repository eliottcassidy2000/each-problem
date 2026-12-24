# S248: sharp joint CRT mask arity and actual sixth-power collision certificates

Source [S248 scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_sixth_power_certificate_extension_s248.py) stores the five actual ternary collision certificates and separately sorted masks mod14,27,41. [S244](https://github.com/eliottcassidy2000/each-problem/commit/5361a6624c979c97d416943ab60be963de9c0500) proves single-modulus sum-to-mask injectivity. Here we resolve the missing joint equality of slot matching.

## All-arity min-volume theorem
Let two different multisets of w words over k finite coordinate alphabets have identical t-coordinate marginal multisets for every coordinate subset of size t (hence also all smaller ones). For 0≤t<k, their difference has positive mass at least 2^t. Therefore if w<2^t, the t-coordinate marginal bank uniquely recovers the ENTIRE joint multiset. This includes repeated coordinate labels.

Proof by induction on t, base t=0: a nonzero integral signed count table of sum zero has at least one positive unit. For t≥1 take a coordinate having at least two nonzero signed slices; such a coordinate must exist because a signed table supported on a single full word cannot have total zero. Each nonzero slice has all its (t−1)-coordinate marginals zero (by the observed t-marginals containing that coordinate), so each slice has positive mass≥2^(t−1). Summing at least two slices proves. The bound is sharp: on t+1 independent binary coordinates take even and odd parity word sets, each of size2^t, with all t-marginals equal. Pad common words to any larger w. CRT sixth-power residues have at least two permissible labels 0,1 per prime-power coordinate; every binary word is a literal CRT sixth-power residue, so this sharp example is physically realizable at the residue level. It need not be an integer power equality.

Thus for w=3, every pairwise joint CRT marginal reconstructs the complete three-slot joint mask even if no one column is injective. For four slots pairwise observations cannot suffice universally. In general minimal universal arity is min(k, floor(log2 w)+1) (for w≥1), with full joint read if necessary. No finite residue mask can reconstruct unbounded integer bases without a separate height or arithmetic receipt.

At width3 and k≥2, a universal bank of pairwise reads needs every pair: if pair (i,j) omitted, make every other coordinate constant and use the two different diagonal/crossed binary two-word sets with identical singles; pad a common third word. However, a specific mask may need fewer pairs, and if one column is entirely distinct its star of pairwise marginals is enough.

## Actual S248 collision corpus
Exhaustive positive unordered triples 1≤a≤b≤c≤80 reproduced all five source pairs. For each side compute actual sixth-power residues mod14,27,41, enumerate all possible matchings of three sorted local columns (choose first sorted column fixed, permute the other two, deduplicate triplet multisets). For each of eight pair banks test exact equality with the physical pair projections.

Pair bit order 1=(14,27), 2=(14,41), 4=(27,41). Each counts vector has index mask0..7. Minimal total bank for all ten sides requires ALL THREE reads because right side (33,47,74) has five possible joint masks given singles, three given any individual pair, two given any two pairs, and one only with all three. Thus the general complete-graph bound is actually sharp on the archive's genuine sixth-power collisions, not just a formal binary parity cube. Other sides require one or two pairs; first native primitive side (3,19,22) has nine possible joints and uniquely requires bank5, while right (10,15,23) has eighteen and allows5 or6. The repeated mod14 mask after doubling leaves only a single pair read in both scaled sides. The 3-adic triple collapse after tripling instead leaves bank2. Scale changes the optimal physical receipt even for the same primitive identity.

```json
[
  {
    "S": 160426514,
    "left": {
      "base": [
        3,
        19,
        22
      ],
      "rows": [
        [
          1,
          0,
          32
        ],
        [
          1,
          1,
          21
        ],
        [
          8,
          19,
          21
        ]
      ],
      "localChoices": 9,
      "counts": [
        9,
        3,
        6,
        2,
        3,
        1,
        2,
        1
      ],
      "min": 2,
      "banks": [
        5
      ]
    },
    "right": {
      "base": [
        10,
        15,
        23
      ],
      "rows": [
        [
          8,
          1,
          10
        ],
        [
          1,
          0,
          5
        ],
        [
          1,
          19,
          18
        ]
      ],
      "localChoices": 18,
      "counts": [
        18,
        6,
        6,
        2,
        3,
        1,
        1,
        1
      ],
      "min": 2,
      "banks": [
        5,
        6
      ]
    }
  },
  {
    "S": 10267296896,
    "left": {
      "base": [
        6,
        38,
        44
      ],
      "rows": [
        [
          8,
          0,
          39
        ],
        [
          8,
          10,
          32
        ],
        [
          8,
          1,
          32
        ]
      ],
      "localChoices": 3,
      "counts": [
        3,
        3,
        3,
        3,
        1,
        1,
        1,
        1
      ],
      "min": 1,
      "banks": [
        4
      ]
    },
    "right": {
      "base": [
        20,
        30,
        46
      ],
      "rows": [
        [
          8,
          10,
          25
        ],
        [
          8,
          0,
          33
        ],
        [
          8,
          1,
          4
        ]
      ],
      "localChoices": 6,
      "counts": [
        6,
        6,
        6,
        6,
        1,
        1,
        1,
        1
      ],
      "min": 1,
      "banks": [
        4
      ]
    }
  },
  {
    "S": 95200890914,
    "left": {
      "base": [
        15,
        52,
        65
      ],
      "rows": [
        [
          1,
          0,
          5
        ],
        [
          8,
          10,
          33
        ],
        [
          1,
          10,
          8
        ]
      ],
      "localChoices": 9,
      "counts": [
        9,
        6,
        3,
        2,
        3,
        2,
        1,
        1
      ],
      "min": 2,
      "banks": [
        6
      ]
    },
    "right": {
      "base": [
        36,
        37,
        67
      ],
      "rows": [
        [
          8,
          0,
          4
        ],
        [
          1,
          1,
          37
        ],
        [
          1,
          19,
          5
        ]
      ],
      "localChoices": 18,
      "counts": [
        18,
        6,
        6,
        2,
        3,
        1,
        1,
        1
      ],
      "min": 2,
      "banks": [
        5,
        6
      ]
    }
  },
  {
    "S": 116950928706,
    "left": {
      "base": [
        9,
        57,
        66
      ],
      "rows": [
        [
          1,
          0,
          40
        ],
        [
          1,
          0,
          16
        ],
        [
          8,
          0,
          16
        ]
      ],
      "localChoices": 2,
      "counts": [
        2,
        2,
        1,
        1,
        2,
        2,
        1,
        1
      ],
      "min": 1,
      "banks": [
        2
      ]
    },
    "right": {
      "base": [
        30,
        45,
        69
      ],
      "rows": [
        [
          8,
          0,
          33
        ],
        [
          1,
          0,
          37
        ],
        [
          1,
          0,
          2
        ]
      ],
      "localChoices": 3,
      "counts": [
        3,
        3,
        1,
        1,
        3,
        3,
        1,
        1
      ],
      "min": 1,
      "banks": [
        2
      ]
    }
  },
  {
    "S": 176277173474,
    "left": {
      "base": [
        23,
        54,
        73
      ],
      "rows": [
        [
          1,
          19,
          18
        ],
        [
          8,
          0,
          2
        ],
        [
          1,
          1,
          40
        ]
      ],
      "localChoices": 18,
      "counts": [
        18,
        6,
        6,
        2,
        3,
        1,
        1,
        1
      ],
      "min": 2,
      "banks": [
        5,
        6
      ]
    },
    "right": {
      "base": [
        33,
        47,
        74
      ],
      "rows": [
        [
          1,
          0,
          31
        ],
        [
          1,
          10,
          39
        ],
        [
          8,
          10,
          31
        ]
      ],
      "localChoices": 5,
      "counts": [
        5,
        3,
        3,
        2,
        3,
        2,
        2,
        1
      ],
      "min": 3,
      "banks": [
        7
      ]
    }
  }
]
```

All local rows and possible matchings are small enough to reproduce with two permutations of three slots. This is equality of actual **sixth-power values modulo the product**, not the bases. It gives an exact improvement to the sidecar before medianization: reconstruct joint masks by pair banks, then use [S242](https://github.com/eliottcassidy2000/each-problem/commit/34c21418060bda7c9203731378066283d089282c) or actual integer certificate for arithmetic truth. It cannot prove binary uniqueness or LRC.

Roots: S237 categorical pair-observation rank, S234 full majority closures and lost higher constraints, S232 two-lane compatibility lattice. Peer [Fermat S6159](https://github.com/eliottcassidy2000/each-problem/commit/6b2e08ffc2ac6a1a5a0d4aa965f37620a2cbf1d6) finds exact ternary arity laws for moment-matched integer contacts. Here the analogous 2^t arity threshold comes from all t-marginal slices and is achieved by literal CRT residues, not actual integer moment equality. The two are complementary distinct constraints.
