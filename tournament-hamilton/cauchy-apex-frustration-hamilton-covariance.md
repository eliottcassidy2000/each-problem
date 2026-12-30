# One-apex frustration and Hamilton covariance require named path-cover endpoints

Transfer 1463, [opus S17b](https://github.com/eliottcassidy2000/math/commit/95caeb6bdb3acdb4eb5f9c3b8d23c799351a035f). The archived parabolic triangle-injection law is exact, but a numerical exchange-coupling regression is not an invariant of the parent score/H statistics. Here is the all-order conditional covariance, followed by a minimal-size explicit collision.

## 1. Exact triangle increment distribution

For a parent T of n vertices, choose a uniformly random s-subset W and orient the new apex toward W and away from its complement. Put d_i=d^+_T(i), b_i=d_i−(n−1)/2, with Σ b_i=0. The increment C of directed triangles is exactly the number of arcs W→W^c, so

C = Σ_{i∈W} d_i − binom(s,2),
E C = s(n−s)/2,
Var C = s(n−s)/(n(n−1)) Σ_i b_i².

The distribution is exactly [z^s]∏_i(1+z q^{d_i}) multiplied by q^(−binom(s,2))/binom(n,s). Thus it depends only on the parent's multiset of scores. On a regular parent the increment is deterministic at each s.

## 2. Actual Hamilton path insertion requires two-path covers

Let H be the parent path count, and K_{xy} the number of ordered pairs of nonempty directed paths (P,Q) partitioning the parent vertices with last(P)=x and first(Q)=y. Write K=ΣK_{xy}. Every child Hamilton path either starts/ends at the apex, or has two parent paths on its two sides. In the latter case its condition is x∉W, y∈W. The removed-apex seam x→y need not exist in the parent, so ordinary insertion into existing Hamilton paths does not enumerate all children.

With q=s(n−s)/(n(n−1)), the expected child H' is H+qK: for each parent Hamilton path the probabilities of being preceded and followed by the apex sum to 1, and each ordered two-path cover contributes q. This formula even at extreme s correctly yields H.

Let A=Σ_(parent Hamilton paths) b_first, B=Σ b_last, X=Σ_{xy}K_{xy} b_x and Y=Σ_{xy}K_{xy} b_y. Then for n≥3 the exact conditional covariance is

Cov_s(C,H')=q [A−B+ ((n−s−1)Y−(s−1)X)/(n−2)].

Proof: the centered C is Σ_{i∈W} b_i. Pairing it with 1[x∈W] gives q b_x, and with 1[x∉W] gives −q b_x. Conditional on x∉W,y∈W the remaining s−1 chosen sites are uniform among n−2 others. Their centered score mean is −(s−1)(b_x+b_y)/(n−2), so the centered C on this event has expectation ((n−s−1)b_y−(s−1)b_x)/(n−2). Summing the indicator contributions gives exactly the displayed formula. This calculation is independent of any assumed regression or random-parent model.

## 3. Same mean and triangle injection, different covariance

Use the six-site lexicographic masks 61 and 83 of the [previous collision](https://github.com/eliottcassidy2000/each-problem/commit/40723fe2d9d50f644dc09a673eee249ef7d932ac); they have the same named score sheet after relabeling, four triangles, H=17, and K=190 in both cases. Their endpoint ledgers are:

| mask | A | B | X | Y |
|---|---:|---:|---:|---:|
|61|23/2|−23/2|−94|94|
|83|29/2|−29/2|−110|110|

Thus for any 0<s<6 their covariances are respectively 117q and 139q, even though the entire C distribution and mean H' agree. At s=3, q=3/10, so the two covariances are 351/10 and 417/10. Across the 20 subsets, both ΣC=90, ΣH'=1480, ΣC²=462, while Σ(C H') is 7362 versus 7494. The independent exact replay enumerates all 7! paths of each child, rather than relying on the path-cover formula.

For the endpoint replay, enumerate all parent directed paths by extending an ordered list with a new vertex reached by an arc; for each subset record the path count and counts by initial/final vertex. For each nonempty proper subset S multiply its end counts by the start counts of the complementary subset, summing over S. This gives the stated K, X and Y; the full subset gives H,A,B. The earlier lexicographic convention uses bit one for smaller→larger. No unlabeled multiplicity ambiguity affects this fixed named-s extension.

The parent triangle score controls the sole scalar C distribution, while the coupling to H reads joint path-cover endpoints, a stronger register. The exact score/Gibbs result for [S16](https://github.com/eliottcassidy2000/each-problem/commit/d200d9b11bff7b781912f26854f9fb2e07db8cc8) does not retain these endpoint terms. This is a concrete correction to the AFM-inspired scalar prediction, not a global Hamilton-extremal result.
