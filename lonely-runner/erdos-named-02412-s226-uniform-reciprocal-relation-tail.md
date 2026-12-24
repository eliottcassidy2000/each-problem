# S226 — Uniform effective reciprocal relation-lattice tail, with sharp logarithmic exponent

Source [S226/HYP-3062](https://github.com/eliottcassidy2000/math/commit/ea19c07d520182c12713854d022363f3442bfe38) proposes Roth–Minkowski height/volume sidecars. The concrete older frontier [HYP-2614](https://github.com/eliottcassidy2000/math/blob/ea19c07d520182c12713854d022363f3442bfe38/05-knowledge/hypotheses/HYP-2614-lrc14-support6-residue-cusp-tail.md) gives a support-six reciprocal kernel C(n mod7)/(n1...n6) on the integer relation hyperplane. We prove a uniform effective tail bound that does not require algebraicity or a short-vector heuristic. Crucially it is an absolute tail, not a proof of the small signed cap at the remaining finite low walls.

## Exact lattice and residue address

For primitive e=(e1,...,ed) with all ei≠0, define Λ_e={x∈Z^d:e·x=0}. It has rank d−1 and Euclidean covolume ||e||₂ in its real span. Indeed choose a Z-basis of Λ_e, append a lattice lift y of 1 under e·, which exists by gcd1; the resulting basis has determinant 1. Its height orthogonal to Λ_e is 1/||e||₂, giving the formula. Modulo any positive q, a residue r lifts iff e·r=0 mod q, since e is primitive and the quotient defect can be canceled by qy. Thus exactly q^{d−1} residue fibers, each coset of qΛ_e with covolume q^{d−1}||e||₂. The six-coordinate mod7 coefficients are attached to those actual cosets, not independent residue buckets.

## Uniform absolute tail theorem

For arbitrary nonzero integer e_i (not necessarily primitive), define
    A_e(H)=Σ_{e·x=0, all x_i≠0, ||x||∞≥H} ∏ |x_i|^{−1}.
For fixed d≥2, uniformly over ALL e,
    A_e(H) = O_d((1+log H)^{d−2}/H).
We give constants and an entirely elementary proof.

Partition by dyadic bins 2^{r_i}≤|x_i|<2^{r_i+1}, r_i≥0. Let R=max r_i. Fix one maximal-coordinate index i. Since e_i≠0, each choice of every other coordinate admits at most one x_i. Weighted contribution from a box is therefore at most 2^{d−1}2^{−R}: each other coordinate has ≤2^{r_j+1} signed possibilities of weight ≤2^{−r_j}, while the dependent variable has weight ≤2^{−R}. Summing naively gives one superfluous logarithm.

The relation forces the largest and second-largest actual weighted magnitudes |e_j x_j|,|e_k x_k| to be within factor d−1. Their dyadic base scales |e_j|2^{r_j}, |e_k|2^{r_k} therefore differ by factor at most 2(d−1), in either direction. This extra comparison reduces the box count by an entire power of R: choose i attaining R and an ordered pair j,k of top weighted sites; choose the other scale exponents, leaving one of j,k not equal to i to be solved within at most
    B_d=2 ceil(log₂(2(d−1)))+1
integer scale possibilities. There are at most d²(d−1)B_d(R+1)^{d−2} occupied bins. This is valid even if the weights are arbitrarily separated, because the scale comparison uses the actual e_i and never requires bounded coefficient ratios. Multiply by the box mass and sum R≥floor(log₂H). Hence an explicit uniform bound is
    A_e(H) ≤ 2^{d−1} d²(d−1) B_d Σ_{R≥floor(log₂H)} (R+1)^{d−2} 2^{−R}.
The exponent is sharp already for a fixed tuple e=(1,2,...,d), even with all six entries x_i nonzero mod7 for d6: choose x2∈[H,2H], positive x3,...,xd≤H/(10d²), and determine x1=−Σ_{i≥2} i x_i. Then |x1|,|x2| are Θ(H), and the sum of weights is Ω((log H)^{d−2}/H). For d6 restrict other coordinates away from multiples of7, then choose x2 avoiding residues 0 and the unique one making x1=0 mod7; a positive fraction of x2 remains. Thus the log-power cannot be improved uniformly by any absolute-envelope method alone.

For d6, B_6=9 and with m=floor(log₂H), A=m+1,
    A_e(H) ≤ 51840·2^{−m}(2A⁴+8A³+36A²+104A+150).
The explicit polynomial follows from Σ_{j≥0}j^k 2^{−j} for k=0,...,4. The constant is deliberately coarse and enormous; the point is uniform effective finiteization, not a numerical cap claim.

## Consequence for support-six HYP-2614

Let C be ANY bounded residue coefficient, e.g. the THM-538 kernel's finite C_d packet. Its signed hyperplane sum converges absolutely, and truncating all coordinates before H incurs an error at most sup|C| times this bound, uniformly in the coefficient vector e. In particular if a speed support avoids every finite full-support relation wall with |x_i|<H and prescribed nonzero residues, the entire correction is bounded by the effective tail, however large the speed coordinates become. This turns an arbitrary requested accuracy into a finite set of *actual relation hyperplanes* to check; a generic large spread alone is not enough. For example (1,2,3,4,N,N+10) has relation (1,1,1,1,1,−1) at height one for arbitrarily high N. No algebraic-target approximation or Roth exceptional list exists in this example. A fixed rational relation is not a near-miss to an algebraic irrational, so applying Roth here would be a category error.

The uniform absolute tail closes the truncation issue; the HYP-2614 concrete cap goal still needs a much stronger numerical bound and/or signed cancellation after the finite low-height walls. The source explicitly notes nonzero one-coordinate residue marginals, so we make no unsupported cancellation claim. The sharpness example concerns reciprocal absolute weight, not necessarily the actual signed permanent coefficient. The finite-wall enumeration size may be very large.

## Replay
Enumerated all signed relation points in three coefficient charts each at d3,d4,d6; tested actual weighted top-pair bin comparison and counted occupied scale boxes. Pure integer power-of-two comparisons determine the scale guard (logs only choose display bins).
```json
[
  {
    "d": 3,
    "e": [
      1,
      1,
      1
    ],
    "cap": 15,
    "counts": 630,
    "boxes": [
      [
        1,
        6
      ],
      [
        2,
        15
      ],
      [
        3,
        24
      ]
    ]
  },
  {
    "d": 3,
    "e": [
      1,
      2,
      3
    ],
    "cap": 15,
    "counts": 286,
    "boxes": [
      [
        0,
        1
      ],
      [
        1,
        3
      ],
      [
        2,
        12
      ],
      [
        3,
        20
      ]
    ]
  },
  {
    "d": 3,
    "e": [
      1,
      2,
      31
    ],
    "cap": 15,
    "counts": 16,
    "boxes": [
      [
        3,
        4
      ]
    ]
  },
  {
    "d": 4,
    "e": [
      1,
      1,
      1,
      1
    ],
    "cap": 15,
    "counts": 17170,
    "boxes": [
      [
        0,
        1
      ],
      [
        1,
        15
      ],
      [
        2,
        61
      ],
      [
        3,
        147
      ]
    ]
  },
  {
    "d": 4,
    "e": [
      1,
      2,
      3,
      4
    ],
    "cap": 15,
    "counts": 6086,
    "boxes": [
      [
        0,
        1
      ],
      [
        1,
        13
      ],
      [
        2,
        54
      ],
      [
        3,
        130
      ]
    ]
  },
  {
    "d": 4,
    "e": [
      1,
      2,
      3,
      31
    ],
    "cap": 15,
    "counts": 584,
    "boxes": [
      [
        2,
        4
      ],
      [
        3,
        41
      ]
    ]
  },
  {
    "d": 6,
    "e": [
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "cap": 7,
    "counts": 266882,
    "boxes": [
      [
        0,
        1
      ],
      [
        1,
        63
      ],
      [
        2,
        665
      ]
    ]
  },
  {
    "d": 6,
    "e": [
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "cap": 7,
    "counts": 66708,
    "boxes": [
      [
        1,
        56
      ],
      [
        2,
        634
      ]
    ]
  },
  {
    "d": 6,
    "e": [
      1,
      2,
      3,
      4,
      5,
      31
    ],
    "cap": 7,
    "counts": 11276,
    "boxes": [
      [
        1,
        15
      ],
      [
        2,
        283
      ]
    ]
  }
]
```
Roots: S209 proper-divisor kernel preserving joint residues; S45 divisor-weight height budget; S128 reduced actual Farey excess and S222 common pair-clock divisor. S224's integral cycle basis illustrates why a residue count needs the actual lattice; Gauss's higher-order marked resonance and Noether's S-unit chart distinguish fixed low-wall relations from infinite parameter motion. This is a proof-facing effective tail rather than a claim to prove Roth, LRC or the support-six signed cap itself.
