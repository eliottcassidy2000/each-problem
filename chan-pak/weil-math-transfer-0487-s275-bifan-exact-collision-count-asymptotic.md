# S275 transfer 487: exact bifan collision rule and sharp sparse counting constants

The pinned [bifan factor decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/seams/PROOF.md) gives the exact physical scalar packet

H(m,n)=q·2^(m+n)+β·2^m+γ·2^n+δ,       m,n≥1,

with q>0 and −q≤β,γ≤−1. Its fixed-seed spectrum was bounded by O((log X)^2). Here we determine the leading coefficient exactly by classifying collisions in its two-dimensional interior. This is not arbitrary target coverage, and all physical zero-fan boundary laws remain separate.

## 1. Interior layers never collide across total fan size

Restrict to m,n≥2. Let s=m+n≥4. Then

q(3·2^(s−2)−4) ≤ H(m,n)−δ < q·2^s.

Proof: the upper bound uses β,γ<0. For the lower bound use β,γ≥−q and maximize 2^m+2^n among m,n≥2 with sum s; by convexity its maximum is 2^(s−2)+4. For s≥4 the displayed lower bound is at least q·2^(s−1), since 2^(s−2)≥4. Hence the shifted counts in layer s lie in the half-open interval [q·2^(s−1),q·2^s). Different layers are disjoint, INCLUDING the first interior layer s=4. No asymptotic cancellation bound is required.

## 2. The only within-layer collision is a dyadic reflection

Take m≠m' in the same layer s, with n=s−m,n'=s−m'. Subtract their counts:

H(m,s−m)−H(m',s−m')
=(2^m−2^m') [β−γ·2^(s−m−m')].

Because the first factor is nonzero, equality is equivalent to

β/γ=2^(s−m−m').

Thus:
- If β/γ is not an integral power of 2 (allowing negative exponents), EVERY interior (m,n) has a distinct count. There are exactly s−3 distinct values in each total-size layer.
- If β/γ=2^d for an integer d, all collisions are exactly the involution m↦s−d−m, or (m,n)↦(n−d,m+d), when both images remain in m,n≥2. There can be no multiplicity larger than two. Equality on the fixed line m=n−d is a singleton orbit.

More explicitly let I=[2,s−2]∩Z and J=I∩(s−d−I). Its size is max(0,s−3−|d|). On J the reflection acts as an involution, and its fixed point exists precisely when s−d is even and (s−d)/2 lies in I. The number of distinct counts in the layer is therefore

|I|−(|J|−number_of_fixed_points)/2.

This is an exact finite formula at all interior sizes. The smaller boundary families m=1 or n=1 can alias these values; they are not needed for the two-dimensional leading term.

## 3. Sharp leading count below a numerical cutoff

Write A(X) for the number of DISTINCT integer counts ≤X in the fixed positive bifan family (m,n≥1). Let L=log₂ X. The layer bounds show that every interior layer up to L−O_seed(1) is entirely included and none beyond L+O_seed(1) can occur. The ambiguous O_seed(1) end layers contain O_seed(L) counts total. The one-dimensional m=1 or n=1 boundary contributes at most O_seed(L) values: its coefficient of the growing power is respectively 2q+γ or 2q+β, at least q>0. Consequently

A(X) = (1/2)L² + O_seed(L),    if β/γ is not a power of 2;
A(X) = (1/4)L² + O_seed(L),    if β/γ is a power of 2.

Including zero-fan boundaries contributes at most O_seed(L) further values (each is a fixed affine function of a dyadic power, possibly constant, by the archived laws), so does not change the constants. A finite union of seed families still has O((log X)^2) support, even if it has a complete residue atlas.

Examples: the singleton and directed-triangle packets both have β=γ, so the second coefficient applies, because exchanging the two fan lengths preserves their scalar count. For an explicit first-coefficient seed take rooted four-site outgoing masks (2,0,3,7), root0, with packet (q,β,γ,δ)=(8,−5,−7,7), computed by the pinned rooted subset formulas. Thus β/γ=5/7 is not dyadic. In general the first applies to a non-dyadic ratio of receiving charges; this is an exact physical observability difference with equal order budgets.

These are leading constants for this specific two-dimensional construction and precision of its scalar observer, not a lower bound on arbitrary target witnesses. The archived factor decoder remains the exact membership test at finite X.

## Archive and peer lenses

- [Independent physical digit switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/PROOF.md) distinguish primitive congruence from interval filling.
- [Paid product-gate expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/EXPANSION.md) exposes the boundary charges whose ratio controls scalar reflection.
- [Re-marking the cofactor-21 escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/descent/ESCAPE.md) separates indefinite renewal from independent scalar selection.
- Peer [CRT gap-two steering](https://github.com/eliottcassidy2000/each-problem/commit/0dd3606fe733997ef699ad1089f3bf03781e6a5f) proves a different modular result in a larger physical bank; such a result cannot be read as full ordinary spectrum or claimed to fill the sparse bifan family.

Chan–Pak remains OPEN.
