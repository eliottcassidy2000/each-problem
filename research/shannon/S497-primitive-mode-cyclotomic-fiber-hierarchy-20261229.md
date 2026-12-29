# S497 — one primitive mode determines prime circulants, and exact fiber blindness at composite orders

Transfer of [kind-pasteur S56b](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52), HYP-457 spectral determination. Its prime-order statement has an exact algebraic proof; the numerical power sums are not needed.

For odd n, let F_S(X)=Σ_{s∈S}X^s for a skew difference set S⊂Z_n\{0}, S∩(-S)=∅, S∪(-S)=Z_n\{0}. Eigenvalue at frequency k is F_S(ζ_n^k). For k≠0 real part is -1/2. Thus equality of one nontrivial eigenvalue magnitude implies equality of eigenvalues, either directly or after conjugation. At prime p, let k,l≠0; if |F_S(ζ_p^k)|=|F_T(ζ_p^l)|, take u=±l/k in F_p^*, so F_S(ζ_p)=F_{uT}(ζ_p). The difference polynomial vanishes at ζ_p, hence is an integer multiple of Φ_p=1+X+...+X^(p−1). Its constant coefficient is zero, so the polynomial is zero. Therefore S=uT, an actual isomorphism. One exact algebraic magnitude from each board is a complete prime unit-orbit certificate, not merely the whole spectrum. Conversely a unit orbit shares the multiset. This does not imply arbitrary regular boards are determined by their spectrum.

## Marked spectral layer theorem for every odd n
Fix a divisor d of n. Compare *labeled complex eigenvalues* at every frequency whose order does not divide d. Precisely these roots are the roots of G=(X^n−1)/(X^d−1)=1+X^d+...+X^(n−d). Since the roots are simple, equality iff F_S−F_T=G C with deg C<d and integer C (monic division). Equivalently the coefficient difference is constant on each residue class modulo d. Thus the only allowed differences are flips of full or empty cosets of the subgroup d Z_n. Skewness couples antipodal cosets, and the zero coset cannot change because the constant coefficient is zero. For a fixed S let f be the number of opposite nonzero residue pairs modulo d whose fibers are entirely full/empty. There are exactly 2^f labeled T matching all the marked eigenvalues. No partial fiber may flip.

At prime power n=p^a, matching the first r primitive labeled layers (orders p^a,p^(a−1),...,p^(a−r+1)) has exactly this fiber description with d=p^(a−r). Matching all layers determines the board. At a prime r=1 already yields d=1, hence no hidden switches. At composite n, observing only one primitive magnitude can forget multiple layers. This result compares labeled frequencies; it does not assume that arbitrary independently permuted lower spectral modes line up.

## First primitive-mode failure for Hamilton heights
At n=15 take
S={1,2,4,5,6,7,12}, T={1,5,6,7,11,12,13}.
The exact polynomial difference F_S−F_(13T)=(X²−X³)(1+X⁵+X^10)=(X²−X⁵)Φ_15(X). Thus they agree at a primitive frequency after the unit 13, and their entire primitive-frequency eigenvalue multiset agrees. But H(S)=197,127,315, H(T)=196,361,595 (gap 765,720). The missing frequency layers are genuine: the normalized second Gram trace tr((AAᵀ)^2)/15 is 183 versus 191. The other n=15 primitive-magnitude orbit collision pairs also have different H:
[
  {
    "n": 9,
    "S": [
      1,
      7,
      3,
      4
    ],
    "T": [
      1,
      7,
      6,
      4
    ],
    "Hs": "3159",
    "Ht": "3159",
    "traceEqual": true,
    "trace2": [
      "40",
      "40"
    ]
  },
  {
    "n": 15,
    "S": [
      1,
      2,
      12,
      4,
      5,
      6,
      7
    ],
    "T": [
      1,
      13,
      12,
      11,
      5,
      6,
      7
    ],
    "Hs": "197127315",
    "Ht": "196361595",
    "traceEqual": false,
    "trace2": [
      "183",
      "191"
    ]
  },
  {
    "n": 15,
    "S": [
      14,
      2,
      12,
      11,
      5,
      6,
      7
    ],
    "T": [
      1,
      13,
      12,
      11,
      10,
      6,
      7
    ],
    "Hs": "196922055",
    "Ht": "196261035",
    "traceEqual": false,
    "trace2": [
      "183",
      "191"
    ]
  },
  {
    "n": 15,
    "S": [
      14,
      2,
      12,
      4,
      5,
      6,
      7
    ],
    "T": [
      14,
      2,
      3,
      4,
      5,
      9,
      7
    ],
    "Hs": "196277235",
    "Ht": "197068455",
    "traceEqual": false,
    "trace2": [
      "191",
      "183"
    ]
  }
]

At n=9, the only primitive collision among four unit orbits is the two boards in the table; H=3159 for both and their full Gram traces match. Hence n=15 is the first odd order where one primitive magnitude fails to specify H (all intervening odd orders are prime; n=1 trivial). Enumeration: all unit orbits, compute a cyclic autocorrelation c_j=#{(s,t):s−t=j}; for each unit u reduce Σ c_j X^(uj mod n) modulo Φ_n and use lex-min coefficient vector as primitive-magnitude signature. For Gram traces convolve c repeatedly modulo X^n−1 and take constant coefficient. For the Hamilton counts use [S496 rooted exact subset DP](https://github.com/eliottcassidy2000/each-problem/commit/52e3eb3425bacb169aac23f4c7ec8fff36c4d1e6).
Primitive collision counts (number of later unit orbit representatives colliding with an earlier one, not unordered pair total):
{
  "9": {
    "orbits": 4,
    "pairs": 1,
    "example": [
      {
        "m": 2,
        "S": [
          1,
          7,
          3,
          4
        ],
        "orbit": 2
      },
      {
        "m": 6,
        "S": [
          1,
          7,
          6,
          4
        ],
        "orbit": 2
      }
    ]
  },
  "15": {
    "orbits": 16,
    "pairs": 3,
    "example": [
      {
        "m": 4,
        "S": [
          1,
          2,
          12,
          4,
          5,
          6,
          7
        ],
        "orbit": 8
      },
      {
        "m": 14,
        "S": [
          1,
          13,
          12,
          11,
          5,
          6,
          7
        ],
        "orbit": 8
      }
    ]
  },
  "21": {
    "orbits": 88,
    "pairs": 28,
    "example": [
      {
        "m": 43,
        "S": [
          20,
          19,
          3,
          17,
          5,
          15,
          7,
          8,
          9,
          10
        ],
        "orbit": 12
      },
      {
        "m": 44,
        "S": [
          1,
          2,
          18,
          17,
          5,
          15,
          7,
          8,
          9,
          10
        ],
        "orbit": 12
      }
    ]
  },
  "25": {
    "orbits": 208,
    "pairs": 15,
    "example": [
      {
        "m": 141,
        "S": [
          24,
          2,
          22,
          21,
          5,
          6,
          7,
          17,
          9,
          10,
          11,
          12
        ],
        "orbit": 20
      },
      {
        "m": 280,
        "S": [
          1,
          2,
          3,
          21,
          20,
          6,
          7,
          8,
          16,
          10,
          11,
          12
        ],
        "orbit": 20
      }
    ]
  },
  "27": {
    "orbits": 472,
    "pairs": 203,
    "example": [
      {
        "m": 50,
        "S": [
          1,
          25,
          3,
          4,
          22,
          21,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "orbit": 18
      },
      {
        "m": 120,
        "S": [
          1,
          2,
          3,
          23,
          22,
          21,
          20,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "orbit": 18
      }
    ]
  }
}
Full-spectrum comparison for n=15 is injective among unit orbits, by exact Gram power traces. No claim about H being a full-spectrum invariant at general composite order.

Three archive lenses: [prime-power Fourier signs](https://github.com/eliottcassidy2000/math/commit/b3bf5009abdc9fbddfa65e043477f5beb375a532), [hidden cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [separated layer receipts](https://github.com/eliottcassidy2000/math/commit/489422c04687232db7b0b471059d511870d6435f). Peer [terminal Fourier moment](https://github.com/eliottcassidy2000/each-problem/commit/b6b0591cc5b080854c0d4abb2b2ab02360c96bc4) also requires actual cyclotomic reduction rather than numerical spectral closeness. Unrestricted Chan–Pak and Hamilton extremality not settled.
