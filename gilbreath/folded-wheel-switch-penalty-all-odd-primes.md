# Switching folded gap types costs entropy at every odd prime

The [endpoint-fixed path bound](https://github.com/eliottcassidy2000/each-problem/commit/c5dee93b2f1c2ce8e51ef94a3738a25671acdb5d) gives λ_p^k lifts for k nonzero steps, with λ_p=2cos(π/p). The [exact mod-five refinement](https://github.com/eliottcassidy2000/each-problem/commit/d03e48d2527293001dd645e2216cb63e7f03cc20) charges a switch by a strict matrix-norm loss. This mechanism is not special to the golden ratio.

**Theorem.** For odd prime p≥5 and different nonzero folded classes {±h}≠{±k}, the transfer matrices on nonzero residues satisfy

    ||A_h A_k||₂ ≤ λ_p² (1−1/(3p²)).

The order p⁻² in a penalty valid for every distinct pair is sharp up to constants as p grows. Consequently a tape of n nonzero steps with s switches, after deleting zero steps, has at most

    λ_p^n (1−1/(3p²))^ceil(s/2)

compatible signed lifts with fixed endpoints. This statement counts a relaxation of actual prime adjacency.

## Quantitative nonalignment of the top spaces

In the path order h,2h,...,(p−1)h, the λ_p eigenvector f_h has entries sqrt(2/p) sin(πj/p), j=1,...,p−1. It is even under residue negation. The −λ_p eigenvector g_h is obtained by alternating signs along this path; it is odd under residue negation and has |g_h|=f_h. These orthonormal vectors span the top singular space V_h. All other singular values are at most 2cos(2π/p).

Extend f_h by zero at residue zero. Its entrywise square is (1−cos(2π h⁻¹u/p))/p. The cosine characters for h⁻¹ and k⁻¹ are orthogonal because the folded classes differ. It follows that ||f_h²−f_k²||₂²=1/p exactly. Since f_h+f_k≤2sqrt(2/p) coordinatewise, ||f_h−f_k||₂²≥1/8 and <f_h,f_k>≤15/16. Also |<g_h,g_k>|≤<f_h,f_k>. The even and odd subspaces are orthogonal, so the projection from either top space to the other has norm at most 15/16. In particular every vector in V_k loses at least a fraction η=sqrt(31/256) of its norm on orthogonal projection away from V_h.

Put B=A_k/λ_p, A=A_h/λ_p and s₀=1−[cos(2π/p)/cos(π/p)]². For a unit vector v let d=dist(v,V_k) and e=dist(Bv,V_h). The spectral gap yields ||ABv||²≤1−s₀(d²+e²). The top part of Bv in V_k has norm sqrt(1−d²); its distance to V_h is at least η sqrt(1−d²), while its distance to Bv is at most d. Hence d+e≥ηsqrt(1−d²). Squaring gives d²+e²≥η²/(2+η²)=31/543. Thus ||AB||₂≤1−31s₀/1086.

For p≥7, writing x=π/p yields s₀=sin(3x)sin(x)/cos²(x)≥12/p² by the chord bound for sine on [0,π/2]. At p=5 the same lower bound follows directly from cos(2π/5)/cos(π/5)<1/2. Since 31·12/1086>1/3, the stated switch penalty follows. To charge a tape, choose a matching among its adjacent switches (each path component can contribute every other switch), then use operator-norm submultiplicativity. Fixed endpoints are a single matrix entry of that product.

## Why a uniform penalty of larger order is impossible

Use h=1,k=2 and the common smooth test vector w(u)=1−cos(2πu/p), with w(0)=0. Its nonzero-residue restriction satisfies

    A_h w = 2w + 2(1−cos(2πh/p)) cos(2πu/p)

for h=1,2, since the missing zero coordinate contributes zero to the ordinary circular shift. The displayed cosine's norm on nonzero residues is ≤||w||₂. Hence ||A_h w−2w||₂=O(p⁻²)||w||₂ for these two fixed step types, and ||A₁A₂w−4w||₂=O(p⁻²)||w||₂ because ||A₁||₂≤2. As λ_p²≤4, this proves ||A₁A₂||₂/λ_p²≥1−O(p⁻²). In particular the coefficient cannot be replaced by a positive absolute penalty independent of p. The exact p=5 unipotent alternating gate is a stronger specific statement, not implied by this estimate.

## Three archive connections

- [De-circling two detuned branches](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17562-L17571): linearize one orbit without mixing its labels. Here each single folded increment has its own path ordering.
- [Single-far concentration reduction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50812-L50816): identify which part of a functional pays the loss. Here mass missed by either of the two top subspaces pays the switch.
- [Good-cut bucket strengthening](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60375-L60383): a local mark can only be charged after its bucket is named. Here a matching records which switches are actually disjoint.

Nothing here supplies a lower bound on switch density along a consecutive-prime tape or proves Gilbreath.
