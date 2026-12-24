# Fixed-board Hamilton curl: growing banks and rare prescribed orientations

This follows the [arc derivative factorization](https://github.com/eliottcassidy2000/each-problem/commit/6af340a0cb6d98f538197e45a0dd118580e9272d). Keep its normalized count X, centered derivatives D_e, quadratic Q and first projection L_e. All derivatives are evaluated at the same fair random tournament, with each derivative's own edge varied just to take a difference. No sequential circulation assertion is made.

Orient each unordered edge once, let B be the signed vertex-edge incidence matrix, and let w be any deterministic real circulation, Bw=0. Uniformly in w and tournament order n,
```
|| n² Σ w_e D_e − 4 Σ w_e S_e ||₂ = O(||w||₂ / √n).
```
Consequently on any simple polygon of length ℓ=ℓ(n)→∞ (even ℓ=n), the fair-board statistic n²Σ_(polygon)D_e/(4√ℓ) tends to a standard Gaussian. The same centralized estimate applies to aggregate cycle flows with arbitrary weights; if the normalized maximal coefficient tends to zero then the corresponding Rademacher sum has its usual triangular-array Gaussian limit.

## Why the edgewise error does not add in ℓ¹

Let R_e=D_e−(1+Q)L_e, so ||R_e||₂=O(n^−5/2) by the linked result. It is antisymmetric in orientation and equivariant under relabeling. Its mean is zero; for disjoint edges, covariance is zero by transposing endpoints of the first and fixing the second. For distinct edges sharing a vertex, all covariances are one scalar c times the signed incidence inner product (orient both outward from the shared endpoint by adding the appropriate signs). Hence the complete covariance matrix equals c BᵀB+(σ²−2c)Id, with σ²=E[R_e²]. On the circulation space the first term vanishes and |c|≤σ², giving the desired ℓ² cost for the residual. The exact identity along a circulation is ΣwL=4ΣwS/(n)₂. The product term QΣwS has L² norm O(n^−1/2)||w||₂ by degree-two and degree-one hypercontractivity with Hölder, and changing n²/(n)₂ to 1 costs O(n^−1)||w||₂. These prove the uniform bound.

## Uniform conditional mean on a prescribed pattern, even if exponentially rare

For any fixed deterministic assignment ε of the ℓ signs along a named simple polygon, condition on that assignment only. Then
```
E[Σ_(polygon) D_e | ε] = 4 Σ ε_e/(n)₂ + O(ℓ²/n⁴),
```
uniformly for 3≤ℓ≤n. In the consistently directed case and ℓ≥5, the sharper expansion is
```
4ℓ/(n)₂ + 8ℓ(ℓ−4)/(n)₄ + O(ℓ³/n⁶).
```
Indeed only monomials fully on the polygon survive conditioning. Each even forest F on the polygon consists of even edge runs (proper edge subsets only). In a cycle-aligned orientation its coefficient is 2^c/(n)_{|F|} for c components, since reversing each even directed path keeps its sign. Differentiating all its edges and evaluating at the prescribed signs leaves an absolute contribution at most |F|2^c/(n)_{|F|}, with equality and positive sign under consistently directed conditioning.

A size-2m forest injects into sets of m domino start positions by tiling each even run from its first edge. Thus their count is at most binom(ℓ,m). Also (n)_{2m}≥(n/e)^{2m} by the geometric mean bound on the largest 2m integers among 1,…,n. Consequently the sum of all terms at m≥j is O((ℓ/n²)^j) for fixed j≥2. At m=1 adjacent wedges give exactly 4Σ ε_e/(n)₂. At m=2 and ℓ≥5 there are ℓ four-edge paths and ℓ(ℓ−5)/2 disjoint pairs of two-edge runs (starts separated by at least three in either cyclic direction). Their respective |F|2^c weights are 8 and 16. These give the displayed quartic coefficient. Verified by 2,176 proper even-run edge subsets for ℓ=3 through 14. The conditional claim is a **mean**, not a conditional concentration or Gaussian theorem.

## Transfer 272–274

- [S103: polymer-network analogy](https://github.com/eliottcassidy2000/math/blob/8bd0ed74190b93538276d8e0093b16c0a77207a6/agents/broadcast/MSG-234-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s103.md). Under marked polygon conditioning the polymers become literal even runs with disjoint support, not undifferentiated cycle counts.
- [S104: adjacent-arc Parseval census](https://github.com/eliottcassidy2000/math/blob/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541/agents/broadcast/MSG-235-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s104.md). The adjacent pair coefficient survives once per incident edge; here its divergence term vanishes only after projecting onto an actual circulation.
- [S105: quartic-support split](https://github.com/eliottcassidy2000/math/blob/101a043a330314f9c8164c2c3f0bc373227a810e/agents/broadcast/MSG-238-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s105.md). The valid quartic forests here are a four-edge path and two disjoint wedges; their different weights are needed for the exact conditional correction.
