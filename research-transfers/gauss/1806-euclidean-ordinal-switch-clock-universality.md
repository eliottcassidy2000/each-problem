# Transfer 1806 — every edge-switch clock is Euclidean in dimension n−2
Source: https://github.com/eliottcassidy2000/math/commit/d2c9a5cc0a84a2feb8f2939264c8759218742f7a (Oracle S23). Distinguish scalar rank lifts from pair-local switch comparators. The latter are fully expressive even if the symmetric metric must come from actual Euclidean points.

**Theorem.** For n≥3 and any prescribed strict total order on the binom(n,2) named pair distances, there are n distinct points in R^{n−2} whose Euclidean distances have exactly that order. Consequently, relative to an arbitrary initial tournament, any geodesic that flips each of the named arcs at most once, in any prescribed order, is realized as a prefix of a Euclidean distance-threshold switch clock. Every tournament can occur on such a clock. This is a dimension upper bound, not a proof of worst-case sharpness.

Proof: put the positive integer ranks of the prescribed distances into a real symmetric hollow matrix D (interpret entries as desired squared-distance order). Let J=I−11ᵀ/n and B=−JDJ/2. This is a symmetric form on 1⊥. Let λ be its minimum eigenvalue there. Subtract λJ to obtain B'=B−λJ, positive semidefinite with rank≤n−2. Factor B' as the Gram matrix of n vectors in R^{n−2}. For i≠j, writing e=e_i−e_j gives
```
||x_i−x_j||²=eᵀB'e=D_ij−2λ.
```
All distances receive the same additive shift in their squares, so their strict order is unchanged. They are nonnegative because B'≥0. If one were zero, x_i=x_j would force equal distances to any third vertex, contradicting the strict total order. Thus all points are distinct. With n=3 this constructs any rank order on the three lengths using collinear points. To realize a partial geodesic, extend its flip order arbitrarily to all remaining pairs and increase a threshold from below all distances to above the last desired flip. Each edge is switched exactly once. An arbitrary target differs from the initial board in a named subset, so putting this subset first realizes it.

The same positive-semidefinite construction without rank drop realizes arbitrary simultaneous tie blocks in dimension n−1: choose a common upward shift large enough to make the Gram positive definite on 1⊥. Thus no nontrivial tournament restriction follows merely from *Euclidean* pair-threshold geometry when dimension grows. The circle half-turn clock remains restricted because its orientations are determined by special phase comparisons, not arbitrary symmetric-distance ranks.

No general fixed-dimension lower bound is asserted here. The spectral construction above is exact and requires no numerical eigenvalue approximation in its proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080 — kind-pasteur-2026-03-14-S91: session close — Mersenne tower, number archaeology, 2 dominates
- https://github.com/eliottcassidy2000/math/commit/d785ce0091aa02b65af92bb20d03eb726852492d — kind-pasteur-2026-03-22-S20az: two-sheeted improvements -- analytical predictions, arc/H tradeoff
- https://github.com/eliottcassidy2000/math/commit/14a2f1134f788d0c82db18ca22ef0d6e7cf9e079 — opus-2026-07-01-S28: half-tiling = sigma-fixed diagonal of left-right square complex <flip,sigma>=Z/2xZ/2 (squares 2^(m-2)-2^(D-2), blue lines 2^(D-1)); but ABELIAN => degenerate, good LTC needs non-abelian PSL_2(7) carrying sqrt21; Kaczmarz/POCS=left-right alternation; Alexander duality b0(lonely)=b0(danger) verified; converges kps-S23 (D_14=21*403); HYP-3820 + reflection + script

Peer bridge: Hadamard's returning-star offset law holds a full named interface fixed, whereas this result prescribes *every* pair before moving the threshold. Data compression to one score per vertex cannot reproduce this unrestricted cyclic output.
