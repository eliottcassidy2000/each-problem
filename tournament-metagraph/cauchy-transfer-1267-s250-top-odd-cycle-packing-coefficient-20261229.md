# Transfer 1267 — top odd-cycle-packing coefficient is typically present and sharply concentrated

Source [Opus S250 OCF degree bound](https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3). The elementary bound deg I≤floor(n/3) is sharp for some tournaments, not a claim that every tournament attains it. We strengthen it quantitatively for the uniform random labeled tournament.

Put q=floor(n/3), r=n−3q∈{0,1,2}. Write α_q for the number of collections of q vertex-disjoint directed odd cycles, and F for its all-triangle part. For any q≥1,

E F = n!/(r! q! 24^q),
E α_q = E F ·(1+[r=2]·3q/10).

Indeed for r≤1 the top pack must be all triples; for r=2 there is additionally exactly one directed five-cycle and q−1 directed triangles, using every vertex. On a specified triple the probability of a directed cycle is1/4. On a specified five-set the expected number of directed simple five-cycles is 4!/2^5=3/4. Choose the disjoint sets and multiply those expectations independently. The five-cycle contribution is n!/[160(q−1)!24^(q−1)], giving the stated ratio.

**Exact triangle-part relative variance**
Var(F)/(E F)^2 = Σ_{j=1}^q 3^j binom(q,j)(q)_j 6^j/(n)_{3j}
= 2/n+O(n^{−2}) for bounded r.
Here falling factorials are used.

Proof: Let two uniform unordered packings A,B of q disjoint triples be chosen independently from the n labels. A directed-cycle indicator depends only on its three internal arc bits. Two nonidentical triple supports from A and B may share at most one arc; the cross-support interaction graph is a matching, because a triple cannot share distinct edges with two disjoint other triples. An identical triple support has all three edge bits in common. For a shared single arc, condition on its orientation: both triangle indicators have conditional success probability1/4 and their other bits are independent, so there is no covariance. Disjoint groups factor. If C denotes the number of identical triples in the two packs, the normalized joint success probability is exactly 4^C. Consequently E F²/(E F)^2 = E4^C = Σ_j 3^j E binom(C,j). Fix A and j specified triples in it; the chance B contains them is (q)_j 6^j/(n)_{3j} by counting its remaining unordered triples and r leftovers. This proves the formula.

Let a_j be the term of this sum including a_0=1. The successive ratio for j<q is
a_{j+1}/a_j =18(q−j)^2/[(j+1)(n−3j)(n−3j−1)(n−3j−2)]≤3/[(j+1)(q−j)]≤3/q.
The denominator estimate uses h=q−j≥1 and r≥0, (3h)(3h−1)(3h−2)≥6h³. Therefore ∑_{j≥2}a_j=O(q^{−2}) as q→∞. The first term is 18q²/(n(n−1)(n−2))=2/n+O(n^−2). Thus F/(E F)→1 in L², and the relative variance is exactly first order 2/n. This proves top degree occurs in probability tending one, with failure probability O(1/n) by Chebyshev.

**Five-cycle bank r=2.** Write G=Σ_{|S|=5}c_5(T[S]) F(T−S), where F(T−S) counts full triple packings of the remaining 3(q−1) sites. For q≥2 let μ=E F(T−S) independent of S. For each S, c5 is bounded by 24 and independent of F(T−S). The preceding L² estimate therefore gives ||c5(F(T−S)−μ)||₂=O(μ/√n), uniformly. Minkowski's inequality after summing S gives ||G−μΣ c5||₂=O(μ binom(n,5)/√n). Now sums of c5 on sets intersecting at most one vertex are independent. There are O(n⁸) ordered set pairs with ≥2 vertices in common and each covariance bounded by a constant, giving Var(Σ c5)=O(n⁸), whereas EΣ c5=(3/4)binom(n,5) has order n⁵. Hence G/E G→1 in L² with relative variance O(1/n). Combining F and G by Minkowski proves the same relative concentration bound for α_q for every residue r, including r=2 where the five-cycle part dominates its expectation by factor3q/10. The q=1 cases are covered directly by the exact expectation formula.

The theorem gives a genuine typical structure result; it does not characterize all sparse top coefficients or solve the forbidden Hamilton-value problem. The common-triple mechanism also explains why merely sharing one arc does not cause the leading fluctuation in the triangle part.

Exact formula evaluations (n, E F, E α_q, relative Var F; displayed decimals are computed from exact rational expressions):
3, 0.25, 0.25, 3
4, 1, 1, 0.75
5, 2.5, 3.25, 0.30000000000000004
6, 0.625, 0.625, 1.5
7, 4.375, 4.375, 0.47142857142857153
8, 17.5, 28, 0.24642857142857144
9, 4.375, 4.375, 0.5142857142857145
10, 43.75, 43.75, 0.27321428571428563
11, 240.625, 457.1875, 0.18292207792207793
12, 60.15625, 60.15625, 0.2655194805194805
13, 782.03125, 782.03125, 0.18927572427572437
14, 5474.21875, 12043.281250000002, 0.14348579991437127
15, 1368.5546875, 1368.5546875, 0.18520622234907957
16, 21896.875, 21896.875, 0.14609332631654048
17, 186123.4375, 465308.59375, 0.1179854441776711
18, 46530.859375, 46530.859375, 0.14412969908243012

Archive lenses: [equidistribution vs equidecomposability](https://github.com/eliottcassidy2000/math/commit/a5da39e9b73a5d7ff30c58d6189ff12a8517d73a) separates typical from uniform structure; [S500 tournament/LRC certificates](https://github.com/eliottcassidy2000/math/commit/35d3bf0a206bea6a915787786f9c5aa0326afceb) motivates exact finite support accounting; [S20 DRT/LTT versus DC-OCF](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184) keeps the packing object distinct from a spectral shortcut. [Peer named triangle overlap law](https://github.com/eliottcassidy2000/each-problem/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) and our [triangle-pack cluster correction analysis](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) likewise emphasize actual intersections. The present exact factorial moment is for two maximal triple packings, not all walks.

Scope: exact mean of top OCF coefficient; exact second moment of its triangle part; typical concentration in all mod-three residues. No proof of Chan–Pak or entire support.
