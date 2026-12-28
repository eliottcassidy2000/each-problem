# Transfer 2518 — sharp all-order difference-profile rigidity and the first energy gap

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69716; the archived small-q lab found no failures of AP difference-profile majorization but many scalar energy inversions. Here is an exact structural theorem explaining the difference-profile pattern and quantifying the first gap.

Let E={e1<…<en}⊂R, with n≥3. For positive differences d write r(d)=# ordered pairs e_j−e_i=d (i<j) and sort multiplicities x1≥x2≥… padded by zeros. The AP profile is y=(n−1,n−2,…,1,0,…). For any set D of m positive differences with 1≤m≤n−1, at site e_i there are at most min(m,n−i) later neighbors using D (each difference specifies at most one). Summing gives Σ_{d∈D}r(d)≤Σ_{j=1}^m(n−j), the full majorization.

Moreover **equality at even one m∈[1,n−1] forces an AP**. Indeed all last m+1 vertices must form a complete difference graph on D. Their at least m distinct positive differences already equal D. Translate the first to 0: the other m points are exactly D, which is closed under all positive differences. If a=min D, subtracting a repeatedly shows every point is a multiple of a, with no missing smaller multiples; hence the last m+1 vertices are an AP of step a and D={a,2a,…,ma}. If a preceding site x exists, saturation at that site forces x+a to be another site. Take the nearest predecessor to the known AP tail. Since x+a must be in that tail and x<tail minimum, it is exactly the tail minimum. Induct backwards. This covers m=n−1 directly as well.

Consequently every non-AP has prefix deficits ≥1 for all m≤n−1. The maximal possible sorted non-AP vector in majorization order is therefore z=(n−2,n−2,n−3,…,1,1), formed by moving one unit from first entry of y to its first zero and sorting. For n=3 interpret z=(1,1,1). It is attained by E={0,1,…,n−2,n}: diff1 and diff2 occur n−2 each, then decrease, and last count1. Since squared sums are Schur-convex, additive energy A(E)=n²+2Σr(d)² has the sharp discrete gap
A(AP_n)−A(E)≥4(n−2)
for every non-AP. Equality implies exact histogram z by strict convexity, not necessarily uniqueness of its realization. This gives a rigorous scalar gap between AP and any other shape, yet it does not turn scalar energy into a monotone p0 or D bound: the archived inversions remain. The same-frequency rational coefficient from Transfer 2511 now prices the least scalar energy loss exactly as 4(n−2)Γ_n^sf in its positive regime, leaving the labelled residual leak to compare against it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cc065e1579abe4e72c8b24b3e931e07d1e781525 — finite covering-probability correction: a sharp structured gap is not a generic probability estimate
- https://github.com/eliottcassidy2000/math/commit/24edd910d9614fe3faa1244a5b0ff5eaaadb0936 — tournament edge labels: ordered pair incidence is stronger than counts
- https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad — danger-cover Euler characteristic: actual geometry remains after a scalar summary
