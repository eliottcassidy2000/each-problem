# S1 transfer: exact regular fifth-cycle face and quadratic moment-hole separators

[Archive S1](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035), [THM-509](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-509-the-two-layer-baby-hodge-dichotomy.md) and OPEN-Q-099 asked whether *any* nonlinear polynomial spectral/overlap moment inequality could cut a convex-hull hole. The answer depends on what is meant by inequality: on the finite integer moment image, degree two always suffices; in a continuous mixture relaxation, evaluating a polynomial at the mean is NOT averaging the polynomial. A concrete all-order family gives spectral degree-two inequalities without appealing to Hamilton path counts.

## 1. Exact fifth-cycle identity for every regular odd tournament

Use skew adjacency S=A−Aᵀ on n=2m+1 vertices. If regular, S1=0 and A acts as m on constants and (-I+S)/2 on their orthogonal complement. Since tr(A^5)=5c5 (any repeated vertex in a length-five closed walk would force a loop or a two-cycle), odd skew traces vanish, and tr S²=−n(n−1),
```
c5 = m^5/5 + (n−1)(10n−1)/160 − tr(S^4)/32.
```
For distinct i,j let w_ij count their common out-neighbors. In a regular board common in-neighbor counts are identical to common out-neighbor counts, by comparing the two outdegrees and the four possible orientations through a third vertex. Therefore S²_ij=n−2−4w_ij off diagonal; S²_ii=−(n−1). Also Σ_{i<j}w_ij=n binom(m,2) is constant. If i→j, w_ij equals j's outdegree within the out-neighborhood O_i. Thus
Σ_{i<j}w_ij²=Σ_i Σ_{j∈O_i} d⁺_{O_i}(j)².
The inner square sum is its transitive value minus 2c3(O_i), by counting transitive triples by their unique source. In the regular carousel every O_i is transitive. Taking differences in the trace-fourth expression gives the exact identity

**c5(T)=c5(carousel_n)+2Σ_i c3(O_i).**

In particular the fifth-cycle count has fixed parity on the entire regular face, and its minimum is unique up to isomorphism. To see uniqueness, equality forces all out-shores transitive. The identical common-in counts yield the same square-sum, so all in-shores are transitive too. Fix a root and order both shores transitively. Their cross-win margins are the staircase margins (1,...,m) and (m,...,1), which force the Ferrers cross-matrix one row/column at a time. This is the regular carousel, as in the earlier [rooted repair law](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). The exact c5 identity and its moment-hole consequence are the present use.

## 2. Maximal fifth-cycle face when a doubly regular board exists

For n≡3 mod4, the regular offdiagonal S² entries are congruent to 1 mod4, so their odd squares are at least 1. Thus tr S⁴≥n²(n−1), with equality exactly for S²=J−nI (doubly regular). For prime n=p≡3 mod4 Paley realizes equality: offdiagonal correlation Σ_x χ(x−i)χ(x−j)=−1 by the substitution (x−i)/(x−j), and diagonal p−1.

In the carousel, for the n unordered pairs of each cyclic distance d=1,...,m, w=m−d and S²_ij=4d−n. The difference from the Paley trace is
2n Σ_{d=1}^m[(4d−n)²−1] = n(n−1)(n−3)(n+1)/3.
Consequently the exact regular-face diameter is
Δ=c5(Paley)−c5(carousel)=n(n−1)(n−3)(n+1)/96.
The identity in section 1 ensures Δ is even.

For n≡1 mod4 a related universal upper bound holds: every offdiagonal x=S²_ij is −1 mod4, so (x+1)(x−3)≥0. Since each row of S² sums to zero, offdiagonal sum is n−1. Hence trS⁴≥n(n−1)(n+4), equality exactly when all offdiagonal entries belong to {−1,3}, equivalently common neighbor counts (n−1)/4 or (n−5)/4. The regular c5 diameter is then at most n(n−1)(n−5)(n+3)/96, with equality precisely if such a nearly doubly regular board exists. For example cyclic steps {1,5,6,7} modulo9, and {1,3,7,8,9,11} modulo13 attain it. No arbitrary-order existence claim.

## 3. An infinite family of explicit nonlinear separators

For odd n, M=(n³−n)/24 is the maximal triangle count, attained precisely by regular boards (centered score-square identity). Thus c3=M defines an exposed face of the convex hull of (c3,c5). For primes n=p≡3 mod4, p≥7, this face is the full segment from the carousel count to the Paley count. At least Δ/2 integer points lie strictly inside this segment but have the wrong c5 parity, and hence are unachievable by any tournament.

There are therefore infinitely many orders with Ω(n⁴) explicitly identified genuine holes on this relative-interior face. No affine spectral inequality can separate them, by convexity. But for each opposite-parity integer r between the endpoints, the following quadratic inequality holds on EVERY actual n-tournament:
```
(c5−r)² + (M−c3) − 1 ≥ 0.
```
If c3<M, the integer deficit is ≥1; if c3=M, fixed parity forces |c5−r|≥1. At the hole (M,r), its value is −1. Both coordinates are themselves low adjacency trace moments, so this is a spectral polynomial inequality, not a Hamilton/permanent read.

More generally, for ANY finite integer moment set X⊂Z^d and any integer h∈conv X\X, the minimum degree of a separating polynomial (nonnegative on X, negative at h) is exactly 2: affinity excludes degree≤1; ||x−h||²−1 works. Thus the broad statement “no polynomial moment inequality of ANY degree separates such a hole” is false. The meaningful distinction is affine constraints on first moments, versus actual polynomial evaluations, or a specifically defined continuous PSD relaxation. This is not a claim that all nonlinear constraints on relaxed real matrices are obtainable from this simple integer proof, nor that polynomial separators are all low-degree SOS in the original arc variables.

## 4. Exact moment-lift variance obstruction

If the triangle mean is M, all tournaments in a convex mixture attaining it must lie on that face. Suppose a<b are consecutive attainable fifth-cycle counts there and a<r<b. Any such mixture with mean r has
Var(c5)≥(r−a)(b−r)
by averaging the nonnegative polynomial (c5−a)(c5−b) on the face. This is sharp via mixing the two endpoints with the indicated mean. Consequently the mixture lifts to moments with strictly positive variance, not the rank-one lift of the point (M,r).

Example n=6 the near-regular face c3=8 has c5 support {6,8,11,12}, as found by independent exhaustive 32,768-board enumeration. At r=10 the minimal variance is exactly2 (mix 8 and11), not zero. The global inequality (c5−8)(c5−11)+2(8−c3)≥0 holds, and separates (8,9),(8,10). At n=7 the regular face has support {28,36,42}; an exact labeled census found multiplicities 720,1680,240. For each integer inside either gap its precise minimal variance is the product of distances to the adjacent support endpoints. This is the missing distinction in the archival midpoint argument. A convex combination of realizable moments does not make every polynomial that is nonnegative on the endpoints nonnegative when evaluated at that mean.

A few exact endpoint checks (carousel, Paley): p=7 (28,42), p=11 (484,594), p=19 (10488,11628). The fixed-parity holes are a genuine infinite subfamily, not a classification of same-parity gaps. The source's Hankel-PSD automaticity for real skew matrices remains valid; it simply does not exhaust the polynomial inequalities valid on actual tournament moment vectors. The separate complexity-theoretic or Hodge analogy is not an established theorem.

Independent audit verified the trace formula, root-shore identity and extremizers, quadratic separator and relative-face interpretation, all-order upper bound, and rank-one versus mixture variance distinction.
