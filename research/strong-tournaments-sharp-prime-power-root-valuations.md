# Sharp root-of-unity valuations on strong tournaments, including higher prime powers

This answers both extensions of the [prime-root digit threshold](https://github.com/eliottcassidy2000/each-problem/commit/abe3f336b6854c8a7310ccee74d08ce25ec0cb63). Let ζ have order p^b for odd p, λ=ζ−1, and normalize v_λ(λ)=1. For n≥3 the minimum over **strong** n-site tournaments equals the unrestricted minimum. It is
- b=1: n−s, where s is the largest integer at most max_{m≤n} s_p(m) of parity n;
- b≥2: n−s, where s is the largest integer at most min(n,p−1) of parity n.

Here F counts permutations by forward adjacent arcs, not the uniform-context ideal. Orders one and two have the same unrestricted rule; order two has no strong tournament.

## Lower bound and pivot grade

Set φ=p^(b−1)(p−1) and g(m)=m−φ v_p(m!). Marking k forward edges in permutations gives terms divisible by λ^k (n−k)!, hence valuation at least n−max_{1≤m≤n} g(m). Permutation reversal makes the valuation even, as in the source: conjugation of λ changes its leading unit by −1. If b=1 then g is the digit sum. Otherwise writing m=pq+r, 0≤r<p, gives g(m)≤(p−φ)q+r<p−1 when q≥1; the maximum is min(n,p−1). In both cases the score increases by at most one between adjacent arguments. The least m with g(m)=s exists, and no smaller argument has g≥s. Also g(m)≡m mod2. Therefore j=(n−m)/2 is a defect grade and the transitive evaluation E_m has valuation m−s: its unmarked factorial term is uniquely lowest. In the odd-cycle pack expansion Σ_d B_d λ^(2d) E_(n−2d), every grade d>j is strictly above the target valuation because every remaining factorial address is <m.

## Make the witnesses strong without disturbing the pivot

For n−2 interior vertices M add singletons A,B and arcs A→M→B→A. The resulting tournament is strong. Choose M transitive or ordinal-pad a single endpoint reversal on 2i+1 vertices. M has at most one cycle in a disjoint pack, and the single odd-cycle counts by defect are binom(2i−1,2d−1) for 1≤d≤i. This is triangular with ones on the diagonal.

A mixed cycle uses A, a directed path through a nonempty interior subset, then B, and so there can be at most one mixed cycle in a pack. Expand the number of directed paths on that subset by the standard weighted odd-cycle packing formula. Apart from terms independent of the interior arcs, each mixed contribution is proportional to the count of a *single* interior odd cycle, either outside the mixed cycle or inside its path-cover expansion. These alternatives cannot occur simultaneously because all cycles in M share the reversed edge. If that interior cycle has defect d, the resulting total defect is at least d+1: a mixed cycle outside adds positive defect; inside, the path must include at least 2d+1 vertices and the two outer vertices raise defect by one. The count multiplying any given interior cycle depends only on its length (choose its complement vertices for the path) and not on its identity. Thus the change from the transitive-interior base in grades ≤j is a triangular transform of the interior single-cycle changes, with diagonal 2 from the pure packs.

If m≥3, there is room for the whole interior triangular bank through i=j since 2j+1≤n−2. An integral linear combination of differences between these strong boards and the strong transitive-interior base has zero grades <j and B_j=2. Its evaluation has valuation exactly n−s, forcing at least one actual strong board to attain it. If j=0 the strong transitive-interior base itself attains it since all mixed grades are higher.

## Small pivot addresses

For b=1, m<3 only at (p,n)=(3,3),(3,4),(3,6) among n≥3. The strong all-order endpoint-reversal boards at those n have forward-count residue triples modulo 3 respectively (3,0,3), (10,7,7), (255,210,255), giving valuations 2,2,4. These triples can be checked by endpoint DP on subsets, adding one to the exponent residue exactly when the next arc is forward.

For b≥2 only p=3 can give m<3. If n is odd, the whole-board endpoint reversal has exactly one Hamiltonian cycle, and B_((n−1)/2)=2. All other grades exceed the target valuation since their residual address is at least three and hence g<p−1 (in fact g≤0 at all such m for p=3,b≥2). If n=4 the endpoint reversal has two triangles, giving B_1=4 at residual address two. For even n≥6 use A→M→B→A with an ordinal interior triangle and transitive padding in M. Put N=n−2. The pivot grade is (n−2)/2. There are 3(N−3)+3=3N−6 mixed (n−1)-cycles: among the N possible deleted interior vertices, deleting outside the triangle leaves three path choices and deleting inside leaves one. There is also exactly one spanning two-cycle pack, consisting of the interior triangle and the mixed cycle through the other interior vertices. Hence the pivot coefficient is 2(3N−6)+4=6N−8, a unit mod3. Other grades are above the target, so these strong boards attain the bound as well.

## Archive lenses

- [S155 mixed-prefix orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S155.md): raising prime precision changes the cheapest address, not merely the modulus on the old address.
- [S195 moving-root composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S195.md): strongization uses two actual outer vertices with retained interior data; it is not a claim that scalar F is multiplicative.
- [S245 exact physical defect and ordered-run laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md): separates the first preserved grade from strictly later mixed corrections.
