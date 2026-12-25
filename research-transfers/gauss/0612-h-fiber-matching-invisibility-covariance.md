# Transfer 612 — exact H-fiber covariance and the maximal invisible matching bank

Source [KPS S74](https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481), which proposes tournament H-fibers as binary codes and relates their Hamming geometry to persistence and partition functions. The source corrects its prior triangle-only conflict graph: the OCF uses all odd directed cycles. Here is an all-order exact code-observer theorem.

Choose T uniformly among labeled tournaments of order n with H(T)=h, assuming the fiber is nonempty. Let x be its vector of arc signs in a fixed reference edge orientation. Let B be the vertex-edge incidence matrix with +1 at the tail and −1 at the head of a reference edge, and let s=Bx be the actual skew score vector.

## Exact invisibility boundary

For any matching of reference edges, its signs under this conditional distribution are independent fair bits. Indeed swapping the two labels of any one matched edge reverses its sign, leaves the other marked edge signs unchanged, and permutes the H-fiber. The disjoint transpositions act on its sign strings as the whole bit-flip group, making every pattern equally likely. This works with any nonempty relabeling-invariant conditioning event, not just H.

Conversely a set of edge positions containing a wedge is not independent fair bits on every H-fiber. At H=1 the tournament is transitive (OCF implies H>1 whenever a directed triangle exists). The random label order gives two incident signs, in the common-root orientation, equal with probability 2/3, because the root is the first or last of the three labels in the transitive order with probability 2/3. Their product mean is 1/3 rather than zero. Thus a bank is uniformly invisible to every H-fiber precisely if it is a matching. The maximum bank size is floor(n/2), attained at every n. Even though each single arc has zero mutual information with H, adding one adjacent arc can break exact invisibility; there is no need to invoke asymptotic covariance.

## Full conditional covariance

For n≥3 define ρ_h=E[x_(u→v) x_(u→w)|H=h], in the common-root reference orientation for three different names. Relabeling invariance makes it a single scalar. All means vanish. Disjoint pairs have covariance zero by the matching result; incident pairs have the common root sign times ρ_h. Hence, in the chosen reference coordinates,
`Cov(x|H=h)=(1−2ρ_h)I+ρ_h B^T B.`
Since B B^T=nI−J, the cut subspace dimension n−1 has covariance eigenvalue 1+(n−2)ρ_h, and the cycle subspace dimension C(n,2)−n+1 has eigenvalue 1−2ρ_h. Furthermore
`ρ_h=(E[||s||²|H=h]/[n(n−1)]−1)/(n−2).`
This follows by taking the trace of B Cov(x) B^T; E s=0 by symmetry. Thus every second-order conditional arc statistic is fixed by one score moment. For a conditioning class consisting of regular tournaments the cut eigenvalue is zero and cycle eigenvalue n/(n−2); for H=1 we have ρ=1/3, cut eigenvalue (n+1)/3 and cycle eigenvalue 1/3. The representation also holds for every relabeling- and converse-invariant conditioning class (relabeling already suffices for the pair statements). It does not say higher correlations are determined by score variance.

## The Hamming code has a universal close mate

For a fixed T, the transposition of labels i,j reverses the edge ij and reverses both arcs to each outside label that has opposite orientations to i and j. Its Hamming distance is exactly 1+2d_ij where d_ij counts these distinguishing outside sites. Summing d_ij over all pairs gives Σ_v outdegree(v) indegree(v)≤n(n−1)²/4. Dividing by C(n,2) yields at least one pair with d_ij≤floor((n−1)/2). Thus each labeled nonempty H-fiber has a distinct isomorphic neighbor at distance ≤n for odd n, ≤n−1 for even n, while the converse gives the full cube diameter. The transposition distance is always odd, so every H-fiber meets both parity classes of the edge cube. This is a universal upper bound on minimum distance, not a guarantee that no closer nonisomorphic board exists. It also is not a statement about distance between isomorphism classes after quotienting label information.

## Connections
* [Comparator threshold axes](https://github.com/eliottcassidy2000/math/commit/fbddcccc244d239c59f138b147a362568a47c25a) separate a single read from the comparison that retains its named context.
* [Translation-invariance mismatch](https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019) warns against extrapolating invariance under the wrong action.
* [Near-transitive Möbius portal](https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5) retains the literal seam; here that seam is a pair of arcs sharing an endpoint.
The peer's [one-bit spectral query barrier](https://github.com/eliottcassidy2000/each-problem/commit/0659254492c3b3ac2931ed4c0800cda54eb694f6) is a different promised-code result. The matching observer above gives an exact zero-information bank for H at arbitrary size, not a full reconstruction lower bound.