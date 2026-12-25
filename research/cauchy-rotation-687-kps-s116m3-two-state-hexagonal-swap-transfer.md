# Transfer 687 — two-state physical carry transfer for overlapping Eisenstein zoom swaps

Source [S116m3](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e) emphasizes split primes and conjugate hexagonal directions. The first observed prime rungs do not establish a global splitting restriction: the next composite golden rung 4870847=1087*4481 already contains the split prime 1087 (1 mod 3). Instead build the actual chart of conjugate factors by extending [Transfer 686](https://github.com/eliottcassidy2000/each-problem/commit/190e9deb4a2f564372fbc34ccc3eb3b2c1fb5ce5) from a single exchange to a joint carry transfer.

Use Z[omega], omega²+omega+1=0, alpha=3+omega, beta=2-omega, product 7. As before the seven digits D are zero and the six units. A word w in alpha,beta of length k defines the exact physical representative section R_w for the product ideal.

## Every balanced block pair has only two carry states

Let w,v have the same multiset of conjugate factors, hence common product P and length k. For a unit e define
```
O0(w,v)=|R_w intersect R_v|
O1(w,v)=|(R_w+e) intersect R_v|
K(w,v)=[[O0,7^k-O0],[O1,7^k-O1]].
```
O1 is independent of the chosen unit by rotational symmetry.

The two carry states are zero and nonzero unit, with *no larger carry possible*, even for a whole balanced block of arbitrary length. To prove this, put rho=sqrt7. Every representative satisfies |z|<=(rho^k−1)/(rho−1), because each digit has modulus <=1. For incoming e either zero or a unit, reduce z+e to its unique representative z' in R_v. The outgoing carry c=(z+e-z')/P is an Eisenstein integer of magnitude
```
|c| <= 2/(rho-1) + (1-2/(rho-1))*rho^(-k) < sqrt3.
```
The only such lattice points are zero and the six units. Hence K's entries count the exact possible carry transitions; the first row corresponds to no incoming carry, the second to a unit.

If block pairs (w_i,v_i) have equal product at each corresponding block, then their concatenated physical section overlap is exactly
```
(1,0) K(w_1,v_1) ... K(w_b,v_b) (1,0)^T.
```
Indeed one resolves the low block residue first, passing its outgoing difference into the next block. The unit type does not affect the next transition counts by rotation, so these two aggregated states are genuinely sufficient. The final state must be zero for equality of the actual representatives, rather than merely equality in the quotient. This composes only across matching product boundaries; it is not a claim that arbitrarily overlapping blocks can be treated as independent.

## Explicit two-swap matrices and interaction

The block matrices, in row/column order (zero,unit), are
```
alpha vs alpha:     [[7,0],[4,3]]
alpha beta vs beta alpha: [[43,6],[40,9]]
alpha alpha beta vs beta alpha alpha: [[295,48],[292,51]]
alpha alpha beta vs alpha beta alpha: [[301,42],[292,51]]
alpha beta alpha vs beta alpha alpha: [[325,18],[316,27]]
```
The last three matrices quantify two overlapping swaps on three sites: starting with aab, then aba, then baa (a=alpha,b=beta), the differences from the initial section are respectively 42 and 48 missing representatives per side, while the second step alone has 18. In terms of symmetric differences of the three point sets, exactly (84+36-96)/2 = 12 points belong to both step differences. These are the physical canceled changes: assigning independent defects would count them twice. The exact joint matrix retains the carry arriving from the lower block, not only its physical overlap.

For r repetitions of the disjoint swap ab vs ba, the normalized matrix has stationary unit probability 3/23 and nontrivial eigenvalue 3/49. Starting from zero, the unit carry probability after r swaps and s identical high-side singleton digits is therefore
```
(3/23) * (1-(3/49)^r) * (3/7)^s.
```
This is exact, not the probability of a union of independent local failures. A common prefix contributes its factor 7^length without changing this fraction. In particular repeated swaps without the high common tail saturate at a unit-carry fraction of 3/23 rather than approaching one. The overlapping three-digit block's analogous stationary fraction is 12/85 and contraction eigenvalue 3/343.

Replay used exact coordinate arithmetic for the following block matrices:
```json
[
  {
    "w": "ab",
    "v": "ba",
    "K": [
      [
        43,
        6
      ],
      [
        40,
        9
      ]
    ]
  },
  {
    "w": "aab",
    "v": "baa",
    "K": [
      [
        295,
        48
      ],
      [
        292,
        51
      ]
    ]
  },
  {
    "w": "aab",
    "v": "aba",
    "K": [
      [
        301,
        42
      ],
      [
        292,
        51
      ]
    ]
  },
  {
    "w": "aba",
    "v": "baa",
    "K": [
      [
        325,
        18
      ],
      [
        316,
        27
      ]
    ]
  },
  {
    "w": "abab",
    "v": "baba",
    "K": [
      [
        2089,
        312
      ],
      [
        2080,
        321
      ]
    ]
  },
  {
    "w": "aabb",
    "v": "bbaa",
    "K": [
      [
        2017,
        384
      ],
      [
        2014,
        387
      ]
    ]
  },
  {
    "w": "aab",
    "v": "aab",
    "K": [
      [
        343,
        0
      ],
      [
        316,
        27
      ]
    ]
  }
]
```
Forty-nine independent concatenated block pairs were enumerated as physical point sets; all matched the matrix product (both incoming carry states). Reproduce with R_empty={(0,0)}, R_(a,w)=D+a R_w, R_(b,w)=D+b R_w; compute O0 by exact set intersection and O1 after translating by (1,0); multiply the integer matrices. The source's complex-angle assertion alone would not reveal the 12 canceled changes.

## Cross-topic lenses

- [Two-spike Rule 90 overlap carry](https://github.com/eliottcassidy2000/math/commit/3ae3a02d62c1657128bb51de141ef05c976a48e5): the overlap of two supports is an exact two-state digit product, precisely the form of the present boundary interaction, not an identification of Rule 90 and Eisenstein zoom.
- [Overlapping mechanical two-swap classification](https://github.com/eliottcassidy2000/math/commit/a0c27378f0d994036941d900f27f450630eeaa04): when two swaps share a physical site, the disjoint model does not apply. The three-site hex block is an exact numerical example of that distinction.
- [Rational-scale named Eisenstein annulus](https://github.com/eliottcassidy2000/math/commit/c4bb9e6a7e2c65bec15b11e8919cba6b851430fd) uses an actual index lattice rather than a scalar norm and distinguishes a fixed bank from growing ranges. Here the norm bound proves no extra carry state is needed for any fixed or growing block.
- Peer [mixed-radix path-cover selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798194451581939) similarly retains a directed block schedule and shared seams; the present schedule has an exact two-state physical carry transfer rather than only a CRT evaluation.
- Atlas [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/cross-fold-seams).

Next: classify the reachable two-by-two matrices for long primitive balanced blocks with no intermediate product match, or prove a uniform extremal mismatch bound. This is a hexagonal lattice result; it proves neither a Fermat-prime count nor any Chan–Pak forbidden value.
