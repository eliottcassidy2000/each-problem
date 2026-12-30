# Exact named low-order overlap blindness and its actual tournament OCF counterpart (S604)

Source [S604/HYP-2157](https://github.com/eliottcassidy2000/math/commit/f0db6967227491e316dbf91815ffe44d12e0a136) proposes a shared overlap-order calculus for runner coverage, Helly/Vitali walls and odd-cycle conflict (OCF) independence polynomials. We give two exact all-order separations. The first is for abstract equal-measure coverage systems at the actual LRC first-moment budget; the second uses actual tournaments and equal orders. Neither claims global LRC or Hamilton extremality.

## 1. Equal marginal coverage, all named low-order overlaps, yet different zero cell

Fix m≥2 events and 1≤h≤m−1, with target mean coverage λ=2m/(m+1), matching m moving runners at threshold1/(m+1).

Let K_e and K_o be Bin(h+1,1/2) conditioned on even and odd parity respectively. For every polynomial P of degree at most h, the identity
    Σ_(k=0)^(h+1) (−1)^k binom(h+1,k) P(k)=0
holds by finite differences, so their moments agree through degree h, and their common mean is μ=(h+1)/2. Their p0 differ: even has mass 2^(-h), odd has none. Their distributions fit entirely in [0,m].

Choose a common mixing atom d0=1 if λ≤μ, and d0=m otherwise. Let a∈(0,1] be such that a μ+(1−a)d0=λ (take a=1 when λ=μ). Mix both distributions with that same positive-depth atom with weight 1−a. The resulting rational distributions p^e,p^o still agree on all polynomials through degree h, have mean λ, and satisfy
    p^e_0=a 2^(−h)>0, p^o_0=0.

Realize them by partitioning R/Z into finitely many rational intervals, one cell for every subset S⊂[m] of length p_|S|/binom(m,|S|) (omit length zero). Define event A_i as the union of cells carrying i. Every event then has marginal λ/m=2/(m+1). For every NAMED subfamily J of size j,
    measure(∩_(i∈J) A_i)= E[binom(K,j)]/binom(m,j).
Thus all named intersections up to h agree across the two systems, not merely the aggregated first h overlap moments. The odd system covers the entire circle up to zero-cell boundaries and is full-Helly: for each single i there is a positive cell covered only by i (since odd parity has p1>0). Removing any one event yields positive uncovered measure. By contrast the even system has a positive uncovered interval already.

Hence even matching all m−1 named overlaps, at the same LRC marginals and with one system an irredundant full cover, can fail to determine p0. This is an explicit exchangeable parity/Boolean-XOR information barrier. The event sets are finite unions of intervals, NOT necessarily the structured sets {||v_i t||<1/(m+1)} from integer speeds. The shared arithmetic runner geometry is additional and may defeat the abstract obstruction.

## 2. Actual tournament OCF indistinguishability at every fixed coefficient order

For any i≥0 let B_i=C3[1,1,TT_(i+1)] be the cyclic substitution of two singletons and a transitive block of size i+1. Every directed simple odd cycle must visit both singletons, then a nonempty odd-sized subset of the transitive block in its unique internal order. Conversely every such odd subset gives exactly one directed cycle. Therefore there are 2^i odd cycles and their conflict graph (edges for vertex intersection) is the complete graph K_(2^i), as all cycles share the two singleton sites. Its odd-cycle packing polynomial is 1+2^i x; its Hamilton count is 1+2^(i+1) by the classical odd-cycle formula (archived [THM-002](https://github.com/eliottcassidy2000/math/blob/f0db6967227491e316dbf91815ffe44d12e0a136/01-canon/theorems/THM-002-ocf.md)). In particular, this really is a realizable complete-graph conflict factor.

Given h≥1 take integer coefficients c_i from
    P(z)=∏_(k=0)^h (z−2^k)=Σ_(i=0)^(h+1) c_i z^i.
For every k=0,...,h, Σ_i c_i (2^i)^k=0. Form T_+ by the transitive ordered sum of c_i copies of B_i for all c_i>0, T_- by −c_i copies for c_i<0. The odd-cycle conflict graph of an ordered sum is the disjoint union of the block conflict graphs, since no directed cycle can cross its one-way cuts. Thus the actual polynomials are
    I_+(x)=∏_(c_i>0)(1+2^i x)^(c_i),
    I_-(x)=∏_(c_i<0)(1+2^i x)^(−c_i).

The multisets of clique sizes have the same cardinality (k=0 constraint), and the same power sums through h. Newton identities for elementary symmetric polynomials give exactly equal independence coefficients through degree h, including the same number of named odd cycles and, for h≥2, the same count of disjoint pairs. If the orders of the two tournaments differ, pad the smaller by transitive singleton components at one end. These add no cycles, multiply H by1, and give equal tournament order without changing either coefficient list.

Despite these equalities:
    H(T_+)/H(T_-)=∏_(i=0)^(h+1)(1+2·2^i)^(c_i) ≠1.
Here is a short exact proof, no numeric product comparisons needed. Let x_i=2^i. The vector c=(c_i) annihilates every polynomial in x_i of degree≤h and is nonzero. The nullspace of the (h+1)×(h+2) power Vandermonde is 1-dimensional. A spanning vector is v_i=1/∏_(j≠i)(x_i−x_j) (the leading coefficient from Lagrange interpolation). Thus c_i=κ v_i for nonzero κ. Set f(x)=log(1+2x). The log ratio is κ times the (h+1)-st divided difference of f on these distinct positive nodes. By repeated Rolle theorem this is f^(h+1)(ξ)/(h+1)! for some ξ in their interval. Since f^(h+1)(ξ)=(-1)^h h! 2^(h+1)/(1+2ξ)^(h+1) is strictly nonzero, the log ratio is nonzero. In fact its sign is (-1)^h, because c_(h+1)=1 and v_(h+1)>0, so κ>0.

This proves an actual tournament family for each fixed overlap cutoff: same order and same initial h OCF coefficients, but different Hamilton counts. It does not require arbitrary abstract conflict graphs, nor does it prove a computational complexity lower bound (the special constructed family is easy to evaluate when its factors are given).

For h=1, P=(z−1)(z−2)=z²−3z+2. Two B0 and one B2 give H=3²·9=81, while three B1 give H=5³=125. Both have six odd cycles. Pad the smaller order by one singleton to equalize at order12.
For h=2, P=z³−7z²+14z−8. One B3 plus fourteen B1 gives H=17·5^14, while seven B2 plus eight B0 give H=3^22. Both have 36 odd cycles, and power-square sum120, so the disjoint-pair count is (36²−120)/2=588. Their orders are 62 and59, padded to62. The ratio is >1 by the divided-difference sign. These are exact verified coefficients.

## 3. What was separated

The first construction has equal named overlap moments all the way to m−1 while only one system is a minimal full cover. The second construction uses actual OCF blocks and equal tournament order for arbitrarily specified finite h. In both cases full polynomial data recover the target functional, but the truncated data provably fail. This is an explicit structural bridge between Boolean parity, additive arithmetic factorization, ordered SCCs and the partition-function viewpoint; it neither establishes that a particular natural classifier is optimal on actual integer runner banks nor equates Helly cardinality with computational complexity.
