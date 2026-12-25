# Transfer 329 — all marked transfer tensors, not just a symmetric two-leg matrix

The [S4b backlog, INV-001](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07) asks for a proof that M_ab=Σ_S (−1)^|S| E_a(S)B_b(V−S) is symmetric. S4b correctly records that a scalar even–odd split alone is not equivalent to OCF. Here is the stronger named identity (all arities, full supports) following the [weighted reciprocal port theorem](https://github.com/eliottcassidy2000/each-problem/commit/a900d3c3003c4515f296caee8be738f8b3e24904).

## The leg tensor

Work in R[x_i]/(x_i²), where opposite directed weights sum to c and the diagonal is zero. Write B_a(x) for all nonempty weighted simple paths starting at the internal named vertex a, including the singleton carrying x_a. Write E_a(x) for paths ending there. Let F=1+cP where P counts all nonempty internal paths by support. Then
```
B_a=x_a[(I−AD)^−1 1]_a,
E_a(−x)=−x_a[(I+A^TD)^−1 1]_a=−B_a(x)/F(x).
```
The x_a factor rules out repeated use of a, including a later return. The matrix inverse identity was established in Transfer 328; x_a²=0 removes its extra factor 1+cx_a.

Thus for any set U of r distinct named vertices, any subset I⊂U of p ends, and the remaining starts,
```
(−1)^p ∏_(i∈I) E_i(−x) ∏_(j∈U−I) B_j(x)
  = F(x)^(−p) ∏_(v∈U) B_v(x).
```
Every coefficient is literally independent of WHICH p marked sites were chosen as ends, even for signed weights over an arbitrary commutative ring. A repeated mark makes both sides zero. For r=2,p=1 take the full support coefficient: M_ab=M_ba, settling the S4b marked symmetry without case enumeration. Equality holds on every subset, not just the whole vertex set. For r>2 this is a higher-rank analogue of the detailed-balance claim, not a stochastic assertion.

If a mixture changes p, multiply by the appropriate power of the common F to restore the all-starts tensor. The determinant identity yields F(−x)=F(x)^−1. Over Q, F^−p has expansion by disjoint odd cycles (each weight −2p) and unoccupied singletons (each weight −pc), because log F contains singleton term c sum x_i and twice each weighted odd cycle. Hence a new marked combinatorial read: choose disjoint starting legs using all the named roots, then cover their remaining support by singleton/odd-cycle packets with these signed weights. This computes the alternating mixed tensor at any p, without enumerating which marks are endpoints. Specialization extends the resulting polynomial identity for integer p to all commutative rings. This negative-fugacity relation must not be used as a proof of positivity of an unmarked intermediate.

## Replay

681600 coefficient checks for 2–4 marked roots, n=3..7, 100 integer reciprocal weight matrices per n, c=1..4. Direct independent starts/ends DP over all subsets: singleton 1; B_i(S)=Σ_j A_ij B_j(S−i), E_i(S)=Σ_j E_j(S−i) A_ji. Form all 2^r allocations, multiply each mixed product by F^p with disjoint-support convolution, compare to pure starts. Random seed 12997, 32-bit update seed←1664525 seed+1013904223, upper weight seed mod7−3. Each test used literal integer coefficients.

## Links and limitations

- [TIC reversible compression pipeline](https://github.com/eliottcassidy2000/math/commit/70b345d054dfc8f66957c56f202c591b51c0236f): separate decoration from the common invertible transform, rather than treating the transformed aggregate as the original.
- [Finite LRC ceiling vs feasible search](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1519-from-mac-mini-2026-07-01-mac-mini-s78-the-open-core-is.md): an all-size theorem needs an actual finite-depth identity, not a longer census; this case has it.
- [Burnside carrier criterion](https://github.com/eliottcassidy2000/math/commit/98ac98a887ea54f1f9e5882ffb4c9d39a52817a1): literal marked carrier contains information an orbit count can discard. Here the equality is coefficientwise on named carriers, stronger than a coincidence after forgetting.
- [Golay marked kernel](https://github.com/eliottcassidy2000/each-problem/commit/03a46aa26959dc48abd7b00fd55743a7a7ffd945): the peer's integral rank statement needed the half-intersection rows; our identity likewise retains full coordinates to prove universality in characteristic, but does not imply the Golay theorem.

For Chan–Pak it supplies exact multiport checks on proposed order-recursions, not arbitrary integer realization or the original square-sum conjecture. The signed tensor need not determine unsigned overlapping endpoint distributions. Keep the two questions separate.
