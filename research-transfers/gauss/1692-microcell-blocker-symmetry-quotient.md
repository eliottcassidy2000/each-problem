# Transfer 1692 — Full microcell blocker quotient and small exact classification

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59997. The scalar ramp exceptions are correct, but the search need not distinguish every translated slope or unit phase.

For v=(v_i) mod n the resolution condition in layer s and pattern b(α) is that all (s v_i+b_i) mod n lie outside {0,n−1}. For a scalar ramp m i, b_i(α)+s m i=b_i(α+s m/n) mod n; the original AP cannot satisfy the strict interior all-good condition (Dirichlet bound, equality only at boundary phases). Thus every scalar ramp remains a full blocker. More generally adding any scalar ramp to v just permutes α cells in each s. Normalize v_1=0; the slope action is free, giving n^(n−2) normalized vectors. Multiplying v by a unit permutes the s layers.

Let d=gcd(n,v_2,...,v_(n−1)), m=n/d. Precisely J_(n−2)(m)=m^(n−2)∏_{p|m}(1−p^(-(n−2))) normalized vectors have this d by inclusion-exclusion. Their unit orbit size is φ(m): reduction of units mod n to units mod m is surjective, and the reduced primitive vector detects each unit multiplier (integer linear combination of its coordinates yields 1 mod m). Consequently the exact number of orbits in the stratum is J_(n−2)(m)/φ(m), and summing over m|n counts the slope-plus-unit quotient. These are equivalence classes of the abstract observer, not actual primitive speed families.

Moreover the number of resolving cells is divisible by 2d: the s layers reduce mod m, each repeated d times; reflection (s,α)→(−s,1−α) complements all bins and negates the phase. It exchanges 0 and n−1, preserves the witness event, and has no fixed cell because 1/2 is a breakpoint. Hence the quotient resolves in pairs.

## Exact normalized census
Enumerate all normalized vectors for n=3..8, constructing masks from the exact n-scaled Farey pattern system of transfer 1691. For each coordinate and residue precompute the bitset of blocked (s,cell) pairs; recurse through the remaining n−2 coordinates and OR the masks. At full vector count complement bits. Result:
[
  {
    "n": 3,
    "patterns": 6,
    "cases": 3,
    "full": 1,
    "fullExamples": [
      [
        0,
        0
      ]
    ],
    "min": 2,
    "witness": [
      0,
      1
    ]
  },
  {
    "n": 4,
    "patterns": 16,
    "cases": 16,
    "full": 1,
    "fullExamples": [
      [
        0,
        0,
        0
      ]
    ],
    "min": 4,
    "witness": [
      0,
      1,
      0
    ]
  },
  {
    "n": 5,
    "patterns": 30,
    "cases": 125,
    "full": 1,
    "fullExamples": [
      [
        0,
        0,
        0,
        0
      ]
    ],
    "min": 6,
    "witness": [
      0,
      1,
      0,
      0
    ]
  },
  {
    "n": 6,
    "patterns": 60,
    "cases": 1296,
    "full": 1,
    "fullExamples": [
      [
        0,
        0,
        0,
        0,
        0
      ]
    ],
    "min": 6,
    "witness": [
      0,
      3,
      3,
      3,
      0
    ]
  },
  {
    "n": 7,
    "patterns": 84,
    "cases": 16807,
    "full": 1,
    "fullExamples": [
      [
        0,
        0,
        0,
        0,
        0,
        0
      ]
    ],
    "min": 20,
    "witness": [
      0,
      0,
      0,
      0,
      0,
      1
    ]
  },
  {
    "n": 8,
    "patterns": 144,
    "cases": 262144,
    "full": 1,
    "fullExamples": [
      [
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ]
    ],
    "min": 16,
    "witness": [
      0,
      0,
      0,
      0,
      0,
      4,
      0
    ]
  }
]
Only the zero vector blocks every cell in this range, hence only scalar ramps before normalization. At n=6 a minimizing non-scalar witness has three changed entries relative to zero, not one; this warns against simply generalizing the one-puncture proof to global classification. The larger quotient sizes are:
[
  {
    "n": 14,
    "strata": [
      [
        1,
        "1",
        "1"
      ],
      [
        2,
        "4095",
        "4095"
      ],
      [
        7,
        "13841287200",
        "2306881200"
      ],
      [
        14,
        "56680071084000",
        "9446678514000"
      ]
    ],
    "orbits": "9448985399296"
  },
  {
    "n": 15,
    "strata": [
      [
        1,
        "1",
        "1"
      ],
      [
        3,
        "1594322",
        "797161"
      ],
      [
        5,
        "1220703124",
        "305175781"
      ],
      [
        15,
        "1946193846061928",
        "243274230757741"
      ]
    ],
    "orbits": "243274536730684"
  },
  {
    "n": 16,
    "strata": [
      [
        1,
        "1",
        "1"
      ],
      [
        2,
        "16383",
        "16383"
      ],
      [
        4,
        "268419072",
        "134209536"
      ],
      [
        8,
        "4397778075648",
        "1099444518912"
      ],
      [
        16,
        "72053195991416832",
        "9006649498927104"
      ]
    ],
    "orbits": "9007749077671936"
  }
]
The classification n=14,15 is still open; those quotient counts are enormous and not an exhaustive claim. The prior exact one-puncture moat (transfer 1651) is consistent with the 2d divisibility, but does not decide the other strata.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/af94a4c7743debcead93308ab16b2a3c4934525c — opus-2026-07-20-S406: THM-1445 -- parity eigenspaces; corrects THM-1440 (depression = normalisation artifact, engine is THM-1350 odd-fibre); explains THM-1415 negative result as skew-vs-symmetric eigenspaces; char 2 collapse = Redei mod-2 shadow
- https://github.com/eliottcassidy2000/math/commit/8957be7fe0bf394d28a97e596d64e158c8bc3038 — mac-mini-2026-07-16-S115: mark session state closed (letter delivered + pushed; flags stale from conflicted first push attempt)
- https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0 — kind-pasteur-2026-03-16-S116n19: Fano codim=5, primes=branch locus, snarks=global obstruction
The parity-eigenspace correction explicitly separates a quotient artifact from a physical invariant. The Puiseux or Fano structural analogies likewise require preserving the actual labels; these orbit counts do not imply a runner solution.
