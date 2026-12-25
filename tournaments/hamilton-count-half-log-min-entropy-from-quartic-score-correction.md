# Hamilton-count atoms: a half-power bound using the quartic score correction

Let H be the Hamilton path count of a uniform labelled n-tournament. Then

    sup_h P(H=h)=O(n^(-1/2)),

and both min-entropy and Shannon entropy are at least (1/2)log2 n-O(1). More generally, for every interval I of physical Hamilton-count length L,
    P(H in I) <= C (sqrt(n)L/EH + n^(-1/2)).
This improves the [n^(-2/5) atom bound](https://github.com/eliottcassidy2000/each-problem/commit/3e60a58cc287367977a9ef79fd41dd35c36129f5), not a local limit theorem or a sharp atom asymptotic.

## Direct Kolmogorov bound on the score chaos

Write H/EH-1=P2+P4+..., with Walsh degree as subscript, and set sigma²=E P2²=2(n-2)/(n(n-1)), V=P2/sigma. This is a variance-one homogeneous quadratic chaos in the fair edge signs. Its wedge coefficients have size O(n^(-3/2)), and each individual edge participates in 2(n-2) wedges, so the maximal influence is O(n^-2). Replace the signs by independent standard normals to form the companion V_G. On replacement of one variable write V=A+xL, where the centered linear L in other coordinates has fourth moment O(n^-4) by independence and the row square sum O(n^-2). The first three input moments match; expansion of the literal fourth power bounds the change by 2 E L⁴. Summing over O(n²) coordinates gives |E V⁴-E V_G⁴|=O(n^-2).

For the normal companion write V_G=G^T M G with zero-diagonal symmetric M, tr(M²)=1/2 and row absolute sums O(n^-1/2). Thus ||M||op=O(n^-1/2), and after diagonalizing, the fourth cumulant is 48 tr(M⁴)=O(n^-1). Therefore |E V⁴-3|=O(n^-1). [Döbler–Krokowski, Theorem 1.1(6)](https://arxiv.org/abs/1706.00751) gives Kolmogorov distance to the standard normal bounded by a constant times sqrt(|E V⁴-3|)+sqrt(maximum influence), namely O(n^-1/2). Unlike a smoothed replacement bound, this gives uniform interval mass O(length+n^-1/2) with no derivative loss.

## Keep the degree-four correction instead of discarding it

The [disjoint-wedge calculation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) gives ||P4-(P2²-sigma²)/2||₂=O(n^-3/2). Briefly, the disjoint-wedge coefficient factor differs from its limiting value by O(1/n); all shared-vertex products and connected four-edge paths have total squared L² norm O(n^-3), as do the degree-two contractions from sharing an edge. The [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives ||sum_(degree>=6) P_j||₂=O(n^-3/2). Consequently
    (H/EH-1)/sigma = V + (sigma/2)(V²-1) + E_n,
    ||E_n||₂=O(n^-1).
The displayed transform of V has derivative at least 1/2 on V>=-1/(2sigma); the excluded probability is O(n^-1) by Chebyshev. At normalized interval length l, enlarge by n^-1/2 to absorb E_n with exceptional probability O(n^-1), again by Chebyshev. The preimage under the monotone transform has length O(l+n^-1/2), so the direct Kolmogorov bound applies. Rescale to physical H. This is the same quadratic score register that appears in [optimally diluted planting](https://github.com/eliottcassidy2000/each-problem/commit/51c3c34d7b365df4ffd877fe66125f3c4fe650a4), but its role here is to shrink the untracked error at the scale of an atom.

Three fresh lenses: [orbit-invariant phase profile versus peak address](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60123-L60129) suggests separating a limiting stock from an atom; [origin-gap versus max-gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24844-L24850) motivates tracking an actual probability interval rather than a scalar moment; [topology stalk versus primitive period](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46332-L46338) separates the corrected main observer from the next residual. Atlas A02.
