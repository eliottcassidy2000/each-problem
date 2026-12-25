# Transfer 331 — arc-flip marked contact lattice, exact second extremum and mixed response

[Opus S4d](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f) separated the pairwise contact bracket into s,d variables and attempted to match every derivative. The exact complement weights are already available from [S3](https://github.com/eliottcassidy2000/each-problem/commit/612e5b7e8ba7d6d663771289f7372cfda26f1875) and [all-weight OCF](https://github.com/eliottcassidy2000/each-problem/commit/a900d3c3003c4515f296caee8be738f8b3e24904). Here we extract a new finite-interface extremal theorem for every fixed internal tournament.

Fix internal nonempty W and marked old arc i→j. Set p_v=T(v,i), q_v=T(j,v) as independent binary contacts (opposite directions determined). Let Delta=H(T)−H(T with ij reversed). Define a fixed nonnegative matrix P on W:
```
P_uv = Σ_(S⊆W, |S| odd) H(W−S) · (#Hamilton paths on S from u to v).
```
Singleton path at v contributes to P_vv=H(W−v)>0; all longer paths have distinct endpoints. By the full odd-cycle packing formula, the marked arc difference is
```
Delta = 2 Σ_(u,v) P_uv [p_v q_u − (1−q_v)(1−p_u)].
```
This is exact, including all complement cycles; the old simplified expression without their Hamilton count need not agree.

## A strict product lattice

Each p_v or q_v increases Delta strictly, regardless of the other contacts, since its derivative is
```
∂_(p_v) Delta = 2 Σ_u P_uv q_u + 2 Σ_w P_vw(1−q_w),
∂_(q_v) Delta = 2 Σ_w P_vw p_w + 2 Σ_u P_uv(1−p_u).
```
The diagonal contributes exactly 2P_vv to each, so strict increase holds with a known local minimum gain. This is the contact diamond (00 at bottom, 11 at top) at each site, and the entire 2|W|-bit lattice is strictly ordered by contact inclusion. The proof also holds throughout reciprocal weights in [0,1] with positive H(W−v), regarding the contact values as continuous. Unlike a reversal of an arbitrary arc, these coordinate directions are all monotone for the *marked-arc response*.

The mixed Hessian is 2(P_vu−P_uv) on p_v,q_u, with no same-shore second derivatives. It vanishes for same site. Thus any interactions in the two shores are the literal skew part of the endpoint stock, not an unknown higher-order term. The archived linearity in s follows by setting p=(1−s+d)/2, q=(1−s−d)/2: the pure s² and d² contributions pairwise cancel under skewness. At fixed p=q masks of a given cardinality, Delta is simply 2 Σ_v p_v(row_v+col_v)−2 ΣP. Pick the largest row+column weights for its constrained maximum.

## Max, second max, and exact near-extremal charge

Unique maximal Delta is 2ΣP at p=q=1 everywhere; the unique minimum is −2ΣP. Every proper interface is dominated strictly by a maximal-minus-one-bit interface. If row_v=Σ_w P_vw, col_v=Σ_u P_uv, the exact gap between the maximum and second largest *distinct* value is
```
2 min_v min(row_v,col_v).
```
All second-maximizing labeled choices are obtained by deleting one p-bit of minimum column sum, or one q-bit of minimum row sum. The same description holds by complementation at the negative end. This avoids the exponential 4^|W| interface scan.

More explicitly every one-bit change on the way to the maximum costs ≥2H(W−v). Consequently losing k_v of the two ideal contact bits at each v gives
```
Delta_max−Delta ≥ 2 Σ_v k_v H(W−v).
```
This is weighted defect stability with distinct marked sites, not just an unweighted Hamming metric. For maximum boundary responses on a random or fixed internal board one can recover the full one-bit deficit family by the start/end convolutions, no arc or path recomputation on the enlarged tournament. It does not say how to change W itself to maximize Delta, and does not prove universal Hamilton descent.

## Replay

210 internal boards (35 at each m=1,...,6), 812385 strict single-contact step checks, exact second-maximum formula and uniqueness on all 4^m interfaces per board. Internal path endpoint DP on every support gives P, and direct contact-bracket sum gives Delta. Seed 53697, update seed=(1664525 seed+1013904223) mod2^32, take top bit for orientations. The proof of monotonicity uses nonnegativity of actual path weights, not the finite tests.

The [rooted Claim B defect invoice](https://github.com/eliottcassidy2000/each-problem/commit/37a1e67eba7de5a6decacc41c8203c14539ca3df) concerns failure of reciprocal internal weights, not the skew part of P here. This note prices contact moves even when internal reciprocity is exact. The [joint quinary stock](https://github.com/eliottcassidy2000/each-problem/commit/e4d74925ca0047310fe5868897de1e341288f423) similarly needs joint contacts to control absolute counts, and does not follow from this monotonicity theorem.
