# A decision reduction for generalized Fermat: effective abc plus one fixed elliptic curve

**Scope:** This does not prove universal Fermat over any new number field. It gives an explicit conditional decision procedure for the [linked classification problem](https://github.com/KStarGamer/prompts-for-problems-i-like/blob/2aea2780679007b2e8c006c459d6f8839903fb2d/generalised-flt.md). It separates the cubic from all higher exponents, without restricting solutions to a line or to prescribed units.

## 1. Height zero can be removed unconditionally

Normalize a putative solution by z, with t=x/z and u=y/z. Let m be the number of roots of unity in K. If both ratios are roots of unity, under any complex embedding t^n and u^n are two numbers on the unit circle summing to 1, hence are the inverse primitive sixth roots. The group of nth powers in μ(K) has order m/gcd(m,n), so a height-zero solution at exponent n exists exactly when 6 divides m/gcd(m,n). Conversely choose preimages of the inverse sixth roots. Thus every K containing a primitive cube root of unity fails FLT (already at n=5), and a field without one has only positive-height candidates.

## 2. One effective abc bound handles every exponent n ≥ 4

Use absolute projective logarithmic height h, with absolute values normalized to satisfy the product formula, and the normalized logarithmic radical rad(P) counting each finite prime with unequal coordinate valuations once, with weight log Norm(p)/[K:Q]. For P=(x:y:z) with no zero coordinate put M_v=max(|x|_v,|y|_v,|z|_v). Then
```
3h(P) = Σ_v [log(M_v/|x|_v)+log(M_v/|y|_v)+log(M_v/|z|_v)] ≥ rad(P).
```
Each summand is nonnegative; at a prime counted in rad, one coordinate lies at least one valuation step below the maximum. The equality uses the product formula for each coordinate. Taking nth powers preserves the radical and multiplies h by n.

Assume [number-field abc](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/531214760548C2A58CB273CDF114EE71/S0143385726103496a.pdf/unicritical_polynomials_over_abcfields_from_uniform_boundedness_to_dynamical_galois_groups.pdf#page=9) in this normalization, with an effective constant C for this field and for one rational ε in (0,1/3), enlarged to absorb any fixed field term. A solution satisfies
```
(n−3(1+ε)) h(P) ≤ C.
```
Thus for all n≥4 its height is bounded by C/(1−3ε). Since the K-rational projective triples of bounded height can be enumerated effectively, this is a single finite list shared by all higher exponents. For example enumerate normalized coordinates in K by minimal-polynomial coefficient bounds and factorization over K. For each remaining positive-height P the displayed inequality also bounds n explicitly. Equivalently compute a common positive height floor using the finite list of non-root-of-unity elements of height ≤1; the height of each ratio is at most h(P). Check the resulting finite range by exact arithmetic. Ordinary noneffective abc only proves finiteness of the search, not a way to terminate it.

## 3. The cubic needs exactly one Mordell–Weil test

The smooth projective Fermat cubic is the elliptic curve B: Y²=X³−432. On the affine chart t³+u³=1 use X=12/(t+u) and Y=36(t−u)/(t+u); the inverse is t=(36+Y)/(6X), u=(36−Y)/(6X) when X≠0. The maps extend on the smooth projective curves. If μ₃ is not contained in K, the only zero-coordinate cubic points are the three rational ones. They correspond to O and ±(12,36), whose span is a subgroup of order three (the tangent at (12,36) has triple contact). Therefore **no nonzero cubic solution iff B(K) is this order-three subgroup**.

The torsion is effectively computable. For example, use good-reduction point counts at two distinct residue characteristics to bound its order and check division polynomials for the resulting finite list. Rank zero is the only remaining decision if the torsion test passes. It is enough to assume finiteness of Sha(B/K)[ℓ∞] for one rational prime ℓ, not the full BSD formula: the exact ℓ^j-Selmer groups give the upper bound floor(log_ℓ |Sel_(ℓ^j)(B/K)| / j) on the rank. Indeed their cardinality is ℓ^(j·rank) times |B(K)[ℓ^j]| times |Sha(B/K)[ℓ^j]|. Under the stated finiteness the upper bound eventually equals the rank. Enumerating points can certify the opposite answer by finding any point outside the order-three subgroup.

This proves a terminating decision procedure **conditional on effective abc and one primary finiteness statement for this fixed cubic curve over the input field**. Merely having local points, solving the unit sector, or factoring every marked-line polynomial does not cover all triples. For example Hensel at the trivial point (1:0:1) gives nonzero local points at every nonarchimedean place by taking sufficiently small nonzero u; local solubility alone cannot decide the global question.

## 4. The Q(i) modular route is a separate bridge

[Turcaş, Conjecture 2.1 and §6](https://doi.org/10.1007/s40993-018-0117-y) use a residual Hecke eigensystem at the **reduced** conductor of the Frey representation and finite flatness at the residual prime. [Caraiani–Newton, Theorem 1.1](https://arxiv.org/abs/2301.10509) prove characteristic-zero modularity of every elliptic curve over Q(i) by local–global compatibility and small-level modular curves. The theorem does not by itself provide Turcaş's prescribed mod-p level at the reduced conductor. A characteristic-zero modular Frey curve and the required residual level-lowering bridge are different inputs.
