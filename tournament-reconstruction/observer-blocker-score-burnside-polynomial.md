# The literal observer-coupling count: rooted score polynomial and uniform first correction

Transfer of [Oracle S580o/HYP-2115](https://github.com/eliottcassidy2000/math/commit/7a489ee4853afd521c8c2bb9dc3cf8c714e865a1). The archive correctly distinguishes rooted perspectives from unmarked tournament counts, but a small-order equality of two cardinalities does **not** make the forgetful map injective, or prove the Lonely Runner conjecture. We identify exactly which rooted rank the old perspectives count actually measures.

Let A_m count unmarked m-vertex tournament classes, P_m rooted m-vertex classes, and C_m(j) the number of (m+1)-vertex tournament classes with a distinguished observer having exactly j incoming arcs from the m other vertices (incoming = blocker convention). Then

C_m(0)=C_m(m)=A_m; C_m(1)=C_m(m−1)=P_m.

Proof: delete the named observer. With no incoming arcs the body is unrestricted and reinserting a source is unique; with precisely one incoming arc the source of that arc is a uniquely distinguished vertex of the body. Conversely any rooted body produces that extension. Reverse all arcs for the complementary formulas. Thus the original 'perspective' sequence P_m is precisely the observer **one-blocker** layer, not all coupled extensions. In particular comparing P_m to A_(m+1) is not counting fibers of forgetting incoming arcs. Already one unmarked transitive body admits all 2^m observer bit vectors with distinct extensions because its automorphism group is trivial.

## Exact polynomial

Put N=binom(m,2). For a permutation π of the m body sites, fixed tournaments exist exactly when all its cycles have odd length. For such π let o(π) be its orbit count on unordered body pairs and let ℓ_i be its cycle lengths. The exact observer-score polynomial is

F_m(z)=Σ_j C_m(j)z^j = (1/m!) Σ_{π odd cycles} 2^o(π) ∏_i(1+z^ℓ_i).

The body arc choices are free once per pair orbit; the observer arcs must be constant over each vertex cycle, selecting either all its incoming arcs or none. In particular complementary coefficients agree, and for even m the middle coefficient is even: the complement operation acts freely on Aut(body)-orbits of subsets of size m/2, because every automorphism has odd order and cannot send a subset to its own complement. This also follows from the product polynomial by pairing complementary cycle selections.

For exact enumeration by odd cycle partitions p=(ℓ_i), write o=Σ_i(ℓ_i−1)/2+Σ_{i<j}gcd(ℓ_i,ℓ_j). Divide by the cycle-type centralizer ∏ℓ^c c! in place of the permutation sum. First rows (m; coefficient sequence):
```
1: 1,1
2: 1,2,1
3: 2,4,4,2
4: 4,12,16,12,4
5: 12,48,88,88,48,12
6: 56,296,704,928,704,296,56
7: 456,3040,8912,14720,14720,8912,3040,456
```

## Uniform score distribution correction

Let B_m=2^N/m!, Bin_m(j)=binom(m,j)/2^m, and define
η_m=2 binom(m,3) 2^(−2m+2).
Under the uniform law on **rooted isomorphism classes** of order m+1, not on labeled rooted tournaments, the observer score law satisfies uniformly in j=0,...,m,

Pr(J=j)/Bin_m(j)
=1+η_m · 12[(j−m/2)^2−m/4]/[m(m−1)] + O(m^6 2^(−4m)).

Here the identity permutation gives (1+z)^m. A single 3-cycle has body edge-orbit deficit 2m−4 and multiplicity 2 binom(m,3); its observer polynomial is (1+z^3)(1+z)^(m−3), with total mass smaller by factor1/4. Hence at normalization it contributes η_m, and its normalized score law is Bin(m−3,1/2)+3·Bernoulli(1/2). The ratio to the ordinary binomial is
4[(j)_3+(m−j)_3]/(m)_3
=1+12[(j−m/2)^2−m/4]/[m(m−1)].
(The notation (x)_3 is the falling factorial.) For every remaining nonidentity permutation the coefficient of its product polynomial is at most binom(m,j), because its invariant j-subsets form a subcollection of all j-subsets. The [previous odd-cycle orbit-defect bound](https://github.com/eliottcassidy2000/each-problem/commit/25f7b24aeda6f8e4d80c7ad6d6b67b5cedfbf2fa) gives their total relative body weight O(m^6 2^−4m), uniformly. Dividing by the total mass and expanding (1+η_m+O(m^6 2^−4m))^−1 proves the formula.

More precisely before normalization the next two correction polynomials to F_m/B_m are:
24 binom(m,5)2^(−4m+12)(1+z^5)(1+z)^(m−5)
and
40 binom(m,6)2^(−4m+14)(1+z^3)^2(1+z)^(m−6).
The remaining error coefficient divided by binom(m,j) is O(m^9 2^−6m), by the same orbit-defect stratification. After folding total mass into each block these describe Bin(m−5)+5 Bernoulli and Bin(m−6)+3 Bernoulli+3 Bernoulli, all independent inside each respective mixture.

Consequences: source probability is 2^−m[1+3η_m+O(m^6 2^−4m)], since centered j=0 has the relative correction factor3. Mean J is exactly m/2 by reversal symmetry, and Var J=m/4+(3/2)η_m+O(m^8 2^−4m) since the single 3-cycle contributes an extra (9−3)/4 in variance; residual score variances are uniformly O(m²). These facts quantify exactly what a random marked extension counts. They do not assert that physical runner phases are uniform in rooted tournament classes, nor imply positive physical source probability.

## Historical cross-check

[Order-three CRT packet with lost metric lifts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10622-L10628) identifies a genuine three-cycle mark but warns about forgetting phases; in this Burnside count the three-cycle supplies a size-three Bernoulli atom, not a physical CRT event. [Spread-seven one-pair credit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29949-L29955) isolates a first retained contribution; here the first nonidentity contribution is explicitly the single three-cycle. [Signed-shell modulus transversality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55425-L55431) separates the observer's physical clock from combinatorial color counts. Compare [our rooted marked-score load theorem's predecessor](https://github.com/eliottcassidy2000/each-problem/commit/25f7b24aeda6f8e4d80c7ad6d6b67b5cedfbf2fa) and the recent conditional two-port Catalan refinement: marked rank and full physical transition are different registers. This is a theorem in finite tournament enumeration, not a proof of LRC, Collatz or Chan–Pak.
