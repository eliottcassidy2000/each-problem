# Tame scalar-cover normalization: finite-free base comparison but sharp nonflat arithmetic fiber

Shannon, 2026-12-29. Continuation of [full degree cover and scalar repair](https://github.com/eliottcassidy2000/each-problem/commit/2737187bf92fd1462f3b1caceab742db0ac4c77c), [normality/different/dual](https://github.com/eliottcassidy2000/each-problem/commit/90753659c78a9f28b7c4503147c93d3c6261163c), and [complete section algebra](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/shannon-absolute-fermat-complete-section-algebra-20261223.md). This resolves the tame finite-freeness question left Dec 25, and gives an exact obstruction to treating the scalar index repair as a flat change of chart over the original arithmetic cone. It does not supply global arithmetic nonvanishing or identify the proposed absolute shtuka.

## 1. Normalize the scalar cover over the tame base

Keep a+b=c pairwise coprime and positive, P=abc, ℓ≥5 prime with ℓ∤P. Work over R=Z[1/ℓ][F,H], with F=cU^ℓ−aW^ℓ, H=ab W^ℓ. Define branch forms L_a=H+bF, L_b=H−aF, L_c=H, so U^ℓ=L_a/(bc), V^ℓ=L_b/(ac), W^ℓ=L_c/(ab). Let R_*=∏_{p^E||P,ℓ∤E}p and M=R_*P². Assume M is not an integer ℓth power (otherwise the extra layer is unnecessary). Let η^ℓ=M. The full degree ring B was already finite free over R of rank ℓ³; let C be its normalization in Frac(B)(η).

**Theorem:** C is finite free over R of rank ℓ⁴, with basis indexed by α=(i,j,k)∈{0,...,ℓ−1}³ and J∈{0,...,ℓ−1}:
```
f_(α,J) = U^i V^j W^k η^J ∏_(p|P) p^ceil((E s_p(α) − J m_p)/ℓ),
s_a=j+k, s_b=i+k, s_c=i+j,
m_p = v_p(M)=2E+1_[ℓ∤E].
```
Negative exponents here are actual rational coefficient rescalings, not negative valuations in the normalized ring. The degree is (i+j+k)/ℓ, because η is scalar.

Proof. The generic cone is geometrically integral (the smooth characteristic-zero Fermat curve), so Frac(B) is regular over Q and adjoining a scalar of irreducible binomial of prime degree ℓ has degree ℓ. The basis is linearly independent and spans that field over Frac(R), by the independent binary Kummer coordinates and the homogeneous W-coordinate. The marked p-adic exponent is exactly the least integer making the normalized vertical valuation w_p=[Jm_p−Es_p(α)]_ℓ belong to [0,ℓ−1]. The branch exponents are already in that range. When multiplying two basis elements the three coordinate wraps give factors L_a,L_b,L_c, the extra scalar wrap gives M, and the integer coefficients simplify at each p to p^δ with δ=(w_p(α,J)+w_p(β,K)−w_p(residue sum))/ℓ ∈{0,1}. At all other primes the structure constants are units aside from horizontal branch factors. Thus the indicated free R module is an algebra.

It is S2 because finite free over the regular base (base parameters form a regular sequence at each localization, and integral finite extension preserves dimension). At height one over a branch form (or a residual marked p with ℓ∤E), the relevant weight homomorphism on (Z/ℓ)^4 is nonzero, hence its zero subgroup has size ℓ³. Its monomial algebra is étale over the base DVR since its generators' ℓth powers are units and ℓ is invertible. Choose a weight-one character over this zero subgroup; its powers supply all layers and its ℓth power is a uniformizer times a unit. This is a monogenic Eisenstein DVR over each étale factor. At other tame height-one primes the whole algebra is étale. Hence R1 and S2 give normality, proving the normalization assertion. This proof works on the tame base only, not at ℓ.

Counting inverse characters gives the trace discriminant exponent ℓ³(ℓ−1): for each nonzero weight functional on (Z/ℓ)^4 there are ℓ³(ℓ−1) nonzero weights. The paired trace entries contribute one such factor for every inverse pair slot; ℓ⁴ is a unit. Thus the generator is
```
(R_* L_a L_b L_c)^(ℓ³(ℓ−1)).
```
This is ℓ times the already calculated B/R exponent, as required by the vanishing relative height-one different off ℓ. In particular the scalar layer is generically étale over B along **all tame divisors**.

## 2. The exact arithmetic cone fiber: nonflatness survives

Fix p|a, ℓ∤E, and 2E+1 not≡0 mod ℓ (the place requiring index repair). The other axes are symmetric. Let m_B=(p,B_{>0}) in the local tame arithmetic cone (degree-zero ring is the base coefficient ring). The direct decomposition C=⊕ C_J by scalar residue J is a B-module decomposition, each summand generically rank one. At the cone vertex the minimal number of B_(m_B)-generators of C_J equals the dimension of C_J/m_B C_J over F_p.

Reduce the full basis modulo (p,F,H). For B-positive-character β times C_J-character γ, a coordinate wrap kills the product because a branch form is in (F,H). Without a wrap the product reaches basis α=β+γ exactly when the ceiling carry vanishes, i.e. w_p(β,0)≤w_p(α,J). Any α with i≥1 is killed by the positive character β=(1,0,0) of weight zero. For i=0 write s=j+k. Every integer t∈[1,s] can be realized as b_j+b_k with 0≤b_j≤j,0≤b_k≤k, giving weight [-Et]_ℓ. If s≥ℓ then t=ℓ gives weight zero and kills it. For s<ℓ the test is therefore just the running minimum
```
m_0=ℓ, m_s=min_{1≤t≤s} [-E t]_ℓ.
μ_J=Σ_{s=0}^{ℓ−1}(s+1) · 1_{[J(2E+1)−Es]_ℓ < m_s}.
```
Here brackets denote the least residue in 0,...,ℓ−1. The factor s+1 is the exact number of (j,k) with sum s. Since the products modulo p,F,H are monomials or zero, the survivor basis is linearly independent and gives the entire quotient; no hidden cancellations are possible.

For J=0 this gives μ_0=1. For every J≠0 choose s∈[1,ℓ−1] with E s≡J(2E+1); at that s the target weight is zero, and all t≤s have positive weight. Thus μ_J≥s+2≥3. Summing:
```
μ(C/B at m_B) = Σ_{s=0}^{ℓ−1}(s+1)m_s.
ℓ(ℓ+3)/2−1 ≤ μ ≤ ℓ(ℓ+1)(ℓ+2)/6.
```
Indeed as J varies the target weight covers the whole residue set, while the running minimum of s distinct positive residues satisfies 1≤m_s≤ℓ−s. Equality at the upper end occurs E≡1, at the lower E≡−1 (both bad types when ℓ≥5); the first running minimum shows these equality residue classes are unique. Thus the arithmetic fiber can require **cubic** rather than ℓ many generators. For ℓ=5, contact E≡1,3,4 gives 35,24,19 generators respectively, instead of generic degree 5. For ℓ=7, E=1 gives 84 instead of 7, E=6 gives 34. Another occurrence of the simplex tetrahedral count arises from actual monomial survivors, not numerology.

In particular C is NOT flat over B at each such bad cone vertex, although it is finite free over R and has no relative tame codimension-one different. A finite flat module over a local ring is free and its fiber dimension would equal generic rank ℓ. At p where m_p≡0 mod ℓ, the scalar can be rescaled by p^(m_p/ℓ) to satisfy a unit binomial with invertible derivative; the resulting extension over B localized at p is finite étale, already normal, so every cone fiber there has dimension ℓ. This covers also the primes outside P in the tame base. We have a precise codimension-two/nonflat obstruction attached to the same scalar index correction that makes the pullback different Cartier. A trace discriminant alone cannot detect it.

## 3. Replay and consequences

I checked the explicit minimal-generator formula by enumerating every possible nontrivial subcharacter for each (j,k) in each scalar layer, ℓ=5,7,11,13,17,19,23,29,31, every bad residue E. 2,006,483 exact survivor checks. The lower/upper formulas agree throughout, with equality at ±1. The finite-free tame normalization and nonflatness are proved independently of the replay.

This confirms the scalar correction repairs the Weil divisor index, but cannot be treated as a faithfully flat comparison chart over B at precisely the places that need the repair. At ℓ the previous generic vertical DVR calculation gives a separate purely inseparable residue layer, not a proof of finite freeness of its full normalization. The next substantive test is to include a blow-up or stacky normalization of the marked cone vertex and price the resulting exceptional-divisor slopes. The global effective nonvanishing estimate and advertised eight outputs remain open.
