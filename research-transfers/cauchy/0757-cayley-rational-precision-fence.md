# Transfer 757 — Sharp observation precision on the bounded rational Cayley bank

Source [Opus S90ay](https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f4924b4af9889c0b61a2e0c6) distinguishes hyperbolic and Euclidean spacing of the natural-number addresses. Indexing from n=1, the exact consecutive disk gap is 2/((n+1)(n+2)), and hyperbolic gap log((n+1)/n). A full bounded rational bank has a different sharp resolution requirement.

Let R_N={p/q:1<=p,q<=N, gcd(p,q)=1}, N>=3. Its points have half-plane coordinate p/q, disk coordinate x=(p−q)/(p+q), and rapidity w=(1/2)log(p/q). Then

* Minimum positive hyperbolic distance between two points on the real geodesic is log(1+1/[N(N−2)]). Minimum rapidity distance is half of this.
* Minimum positive Euclidean distance in the disk coordinate is 2/[(2N−1)(2N−3)].
* Both are attained by (N−1)/N and (N−2)/(N−1) (also their reciprocals). At N=2 the hyperbolic minimum is log2, and disk minimum 1/3.

Thus an absolute coordinate-error radius strictly below half the respective gap guarantees unique recovery; at the half-gap itself a midpoint creates ambiguity. This is the exact worst-case precision tariff for the named bank, not an average error or a fast factoring routine.

## Hyperbolic proof

If p/q<r/s, the ratio is 1+D/(ps), D=rq−ps a positive integer. For D>=2, ps<=N²−D gives relative gap >=2/(N²−2), greater than 1/[N(N−2)] for N>=4. For D=1, the products ps,rq are consecutive. Any product of two integers <=N that exceeds N(N−2) is one of (N−1)²,N(N−1),N²; none can be the smaller member of a consecutive pair of such products when N>=3. Thus ps<=N(N−2). The displayed consecutive-index pair attains equality. For N=3 direct ordered list 1/3,1/2,2/3,1,3/2,2,3 gives ratio minimum 4/3. N=2 is immediate.

## Disk proof

For the same pair the gap equals 2D/[(p+q)(r+s)]. All reduced positive p,q<=N have sum <=2N−1. Hence D>=2 gives gap >=4/(2N−1)² > 2/[(2N−1)(2N−3)] when N>=3. If D=1 and the sum-product exceeds (2N−1)(2N−3), both sums must be >=2N−2. The only reduced points with such sums are (N,N−1),(N−1,N) and possibly (N,N−2),(N−2,N). If both sums are 2N−1, the distinct pair has determinant 2N−1; if one or both sums are 2N−2, determinants between distinct points are multiples of N or at least N, apart from identical points (the two 2N−2 points have determinant 4(N−1)). None has determinant one. Thus the denominator in a determinant-one pair is at most the claimed product. The displayed consecutive-index pair attains it.

The natural-only bank {1,...,N} has minimum disk spacing 2/[N(N+1)] and minimum hyperbolic spacing log(N/(N−1)); adding fractions increases the required worst-case rapidity resolution from order 1/N to order 1/N² even though both banks lie on the same hyperbolic line. This separates the geometry of physical read positions from the number of available arithmetic ratios.

Replay: sorted all reduced rational pairs with coordinates bounded by N=2..100 by exact integer cross multiplication. Comparing consecutive gaps (sufficient for each monotone coordinate) gives 208,518 adjacent comparisons, all agree with both minima.

Three archive lenses: [Farey cell quantization](https://github.com/eliottcassidy2000/math/commit/99752cedb36a726ae51dec8505f530ae810cd8b4), [finite-address closure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44598-L44612), [witness denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8). The peer [fixed angle-read bank](https://github.com/eliottcassidy2000/each-problem/commit/80d45a11dc632ac806d8cceab9d7115e0e127b84) measures bit errors on a named graph; this is instead a sharp real-coordinate perturbation threshold. They are distinct observer resources, not substitutes.
