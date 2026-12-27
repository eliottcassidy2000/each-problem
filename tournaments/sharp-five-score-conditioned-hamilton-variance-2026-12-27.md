# The sharp score-conditioned Hamilton variance constant is five

Let a tournament be uniform labeled on n vertices. Let H be its Hamilton path count, μ=n!/2^(n−1), Z=H/μ−1, and s=S1 the entire signed score vector of its skew sign matrix. Then
**E Var(H | s)/Var(H) = (5+o(1))/n².**
This refines the [Theta(n^-2) lower and upper bounds](https://github.com/eliottcassidy2000/each-problem/commit/e0006035634ac551a90adce34474ab1d2ec44fb8), not a worst-case fixed-score theorem. It is an exact leading population constant, with no conditional distribution claim.

Use the established [even-path forest Walsh expansion and uniform tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): a forest of k vertex-disjoint paths of even positive lengths and total edge size d has coefficient 2^k/(n)_d in its signed path character. Other supports vanish. The degree-two part P=1−||s||²/[n(n−1)] is bW with b=2/(n)_2 and W the sum of unordered signed wedges. Var Z=2/n+O(n^-2), and the squared energy of all degree >=8 is O(n^-4).

## Upper bound: score cubic and star correction

Take polynomial predictor P+P²/2+P³/6. Adjust its constant and degree-two homogeneous part to equal those of Z. This adjustment uses only a scalar constant and a multiple of P (all are score-measurable): every relabeling-invariant degree-two function has only wedge characters, since for disjoint edges a transposition of the endpoints of just one preserves support and changes sign; the single wedge orbit has exactly one invariant signed coefficient pattern. Define U_star to be the sum of four-edge star characters with the product of the four outward signs. It is score-measurable itself: degree four of Σ_i s_i^4 is exactly 24 U_star, and the remaining parts have degree0 and degree2, the latter a multiple of P. Subtract 3 b² U_star from the adjusted score predictor.

These operations account for all leading contributions. At degree4 of P²/2, every unordered choice of two distinct wedges on four distinct edges contributes b² to its signed product.
* For two vertex-disjoint wedges the coefficient difference from Z is 4/(n)_4−b²=O(n^-5), on O(n^6) supports, energy O(n^-4).
* On five vertices there are only three tree types admitting a decomposition into two wedges: the path P5 (one decomposition), the degree-(3,2) fork (one decomposition), and four-star (three decompositions, all same sign). The true P5 coefficient is 2/(n)_4, so residual 2/(n)_4−b²=(-2+o(1))/n^4. The fork has zero H coefficient, leaving −b² (magnitude (4+o(1))/n^4). The correction removes the star exactly. There are (n)_5/2 supports of P5 and (n)_3 binom(n−3,2)=(n)_5/2 fork supports. All smaller four-edge supports have O(n^4) possible locations and bounded wedge decomposition count, energy O(n^-4).
* The cubic P³/6 does not affect the leading degree-four energy. For a product of three wedges giving four odd-multiplicity edges, either one edge occurs twice plus four singles, or one occurs three times plus three singles. In the twice case the shared edge meets each of the two surviving edges from its two wedges. If those two edges are disjoint, there are at most four choices for the shared edge, and any resulting support occupies at most seven vertices (four endpoints plus one wedge). The coefficient is O(n^-6), energy O(n^-5). If those two edges meet, the support occupies at most six vertices, and the shared edge has O(n) possible choices, coefficient O(n^-5), energy O(n^-4). The triple case has support on at most five vertices, with bounded decomposition multiplicity. Thus the entire degree-four squared norm of P³ is O(n^-4). Cross inner products with the leading residual are o(n^-3) by Cauchy–Schwarz.
* At degree6, all three vertex-disjoint wedges in P³/6 have coefficient b³; their true coefficient is 8/(n)_6. The difference is O(n^-7) on O(n^9) supports, squared energy O(n^-5). Every other degree-six support of either polynomial is on at most eight vertices, with coefficients O(n^-6) since any fixed support has bounded wedge decomposition count; energy O(n^-4). All constant and quadratic terms are already matched, and the remaining true high-degree tail is O(n^-4).

By orthogonality the score predictor's residual variance is at most
((n)_5/2)(2/(n)_4−b²)^2+((n)_5/2)b^4+o(n^-3)=(10+o(1))/n³.
The optimal conditional expectation can only improve this.

## Lower bound: two symmetric banks of score-null witnesses

For a marked cyclic triangle u,v,w write x=S_uv,y=S_vw,z=S_wu and f=(x+y+z+xyz)/4. As established in the earlier lower bound, f times any function of exterior edges has zero conditional expectation given all scores, because the two cyclic orientations are equiscore and f has opposite sign on them. We use two finite motif types, with *all* possible choices of distinct u,v,w,a,b,c (no edge-disjoint restriction).

Fork bank G_F: sum g_F=−f S_ua S_vb S_vc, with b,c unordered. There are (n)_6/2 terms. The x character is a four-edge fork on u,v,a,b,c; y gives star+isolated edge; z gives two disjoint wedges with correct path sign; xyz contains a triangle. Consequently each term has covariance E[Zg_F]=1/(n)_4, and E[ZG_F]=(n−4)(n−5)/2. A fixed fork support uniquely determines its two degree-(2,3) vertices and exterior leaves, and has n−5 possible unused third triangle vertices w, all with identical x coefficient sign. Thus its coefficient magnitude in G_F is exactly (n−5)/4. All other terms contain six vertices, have bounded multiplicity and contribute only O(n^6) squared norm in total.

Path bank G_P: sum g_P=f S_au S_vb S_bc over all ordered six distinct sites. The x character is exactly the directed P5 sign S_au S_uv S_vb S_bc; y gives an odd length-three path and a disjoint single edge, killed by the expansion; z gives the two wedges a-u-w and v-b-c, with sign opposite to their path product (S_wu=−S_uw); xyz contains a triangle. Therefore E[Zg_P]=(2−4)/(4(n)_4)=−1/(2(n)_4) and E[ZG_P]=−(n−4)(n−5)/2. A fixed undirected P5 support has precisely two internal edges for x (orient each from its one-edge tail toward its two-edge tail), and n−5 choices of unused triangle vertex w. The full path has even length so its signed character is unchanged by reversing it. Thus the coefficient magnitude is exactly 2(n−5)/4. Other characters are on six vertices, have bounded multiplicity and contribute only O(n^6).

The leading supports are disjoint between the banks (fork vs P5), and their lower supports each have six vertices. Hence the exact asymptotic covariance data are
E[G_F²]=n^7/32+O(n^6), E[G_P²]=n^7/8+O(n^6),
E[G_F G_P]=O(n^6),
E[ZG_F]=−E[ZG_P]=(n−4)(n−5)/2.

Take G=G_F−G_P/4. It is exactly score-null. Its norm squared is (5/128+o(1)) n^7, and covariance with Z is (5/8+o(1))n². Cauchy–Schwarz against Z−E[Z|s] yields
E Var(Z|s)>= (E ZG)^2/E G²=(10−o(1))/n³.
Together with the upper bound and Var Z~2/n this proves the claimed constant 5.

## Exact small-n Fourier support replay

The two full signed dictionaries were generated by all ordered sextuples at n=6,...,11 (within the fork bank enforce b<c). The table gives 16 times the respective norms and cross inner product, so all values are integers:
|n|16||G_F||²|16||G_P||²|16<G_F,G_P>|16 fork leading mass|16 P5 leading mass|
|---:|---:|---:|---:|---:|---:|
|6|2160|7920|-2880|360|1440|
|7|17640|65520|-20160|5040|20160|
|8|80640|302400|-80640|30240|120960|
|9|272160|1028160|-241920|120960|483840|
|10|756000|2872800|-604800|378000|1512000|
|11|1829520|6985440|-1330560|997920|3991680|

To replay add signs of each oriented edge monomial after sorting all edge names into a dictionary; select the four triangle terms (x,y,z,xyz) with the corresponding exterior products. The leading five-vertex masses equal (n)_5/2 times (n−5)^2 and 4(n−5)^2 respectively, exactly as counted above. Higher support masses in the table scale one power lower; no extrapolation from the table is used in the proof.

Archive lenses: [the Wick–Hermite named forest hierarchy](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) identifies the disjoint-wedge contributions; [fixed-score quartic leakage](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) distinguishes the regular slice; [neutral flip secondary variance](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/2026-12-25-ramanujan-neutral-flip-secondary-variance.md) supplies the exact conditional-null mechanism. The new transfer is an asymptotically matching population L2 upper and lower certificate isolating only the five-vertex path and fork at leading order.
