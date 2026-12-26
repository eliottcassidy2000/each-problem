# Transfer 1685 — Two marked centers have an exact degree-four Hamilton response

Source: https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1. The archive counts a forced path contact at an endpoint. Extend the incidence budget to the entire Boolean response.

Fix all tournament arcs except a chosen subset incident to k named centers. Encode each variable arc by a sign in {−1,1}. The Hamilton path count is a multilinear polynomial of degree at most 2k: each path visits each center once and uses at most two incident edges there, and a center-center edge is charged only once. This holds unchanged if a base path is fixed. Every (2k+1)-fold distinct mixed derivative vanishes.

Without the base path restriction the bound is sharp for each k and n≥3k. Choose k disjoint two-edge wedges, center at each marked vertex, with 2k distinct leaves. Average over every unselected arc with independent fair signs. In the sign expansion of H, the coefficient of the product of those 2k signs comes from paths containing all k wedges as contiguous three-vertex blocks. Each block may run in either direction; its two sign factors acquire the same product under reversal. There are 2^k(n−2k)! such path orders and each contributes the same sign times 2^{−(n−1)}. Hence the coefficient is nonzero. Some actual fixed completion of the other edges therefore realizes degree 2k. No probabilistic assumption is needed for the upper bound.

For two centers it remains sharp even in a fixed base-path chart at n=6. Take the natural ascending transitive founder and variable arcs incident to centers 0 and5, with the following ordering of mask bits:
{
  "edges": [
    [
      0,
      2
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
      3,
      5
    ]
  ],
  "values": [
    1,
    3,
    9,
    9,
    9,
    15,
    33,
    29,
    3,
    9,
    15,
    17,
    9,
    17,
    29,
    29
  ],
  "delta": 4
}
These are nonconsecutive arcs, so all orientations preserve the base path. The fourth finite difference equals 4. A direct subset DP proves the 16 entries: initialize dp[{i},i]=1; append any unused out-neighbor; sum all full-set states. The example also answers the question about unavoidable mixed third differences: since the fourth mixed difference is the difference of two third differences on parallel faces, at least one third difference is nonzero. Thus one-center quadratic closure is special; two-center response is quartic, not unbounded-degree.

This extends Weil's https://github.com/eliottcassidy2000/each-problem/commit/5c915cd269d981d7d0c7c33970cc94021c0fdedf shared-center fan calculation, which has no distinct third mixed differences.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2e19c792d8369dbbef19c160ae1b5c54cb6424a0 — opus-2026-03-15-S90h: THE τ-φ CLOCK — gear ratio ln(2), quasicrystal structure
- https://github.com/eliottcassidy2000/math/commit/08ee889d45da7e757c0841986c32275effd75567 — opus-2026-07-01-S18: grid reflection = tournament complement -- GENERATES the blue/black even-graph+T-join parity decomposition (extends mac-mini-S83/HYP-3808); proves the parity theorem, characterizes black self-loops as R-fixed lines; Z/2 chain reframe (boundary=SC); (B,M,K) recursion n=4..7; reflection + 4 scripts + HYP-3808 note
- https://github.com/eliottcassidy2000/math/commit/e22665cdcfcee7da2e0a4c567dd0e395114c58e1 — boxeph-2026-07-16-S49: close-out -- v4 refuted (near-orthogonality verdict: absolute bounds end where signed cancellation begins); v2 final; manifest finalized; the LRC(14) endgame in closing form + HYP-7106
The two-clock analogy is only a label here; the literal wedge count, rather than an approximate gear ratio, proves the degree. The grid involution and signed cancellation remind us to preserve the actual path orientation before quotienting.
