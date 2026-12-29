# Four-edge paths count the first square-sum coprimality defect

For a fixed tree T and odd prime p set t=1/p. Let L_T be the probability of no edge with both endpoints zero when a uniform root x is propagated by x_child=k_e²−x_parent with independent uniform edge labels k_e in F_p. Let I_T be the corresponding probability with independent uniform vertex labels. Then
```
L_T(p)−I_T(p) = (# unoriented four-edge paths in T) t^4 + O_T(t^5).
```
In particular the local laws agree for all odd primes iff the tree has diameter at most three, and every tree of diameter at least four has L_T>I_T at every sufficiently large odd prime. At p=2 the laws agree exactly for every tree. This identifies a literal first coefficient, not just the existence of three-state compilation.

## Forbidden-edge inclusion-exclusion

Put Q(x,y)=p^(-1)#{k:k²=x+y}, and let J be uniform averaging. Q is symmetric stochastic and Q²=t I+(1−t)J: the number of solutions to u²−v²=delta is p−1 off zero and 2p−1 at zero. Consequently Q^(2h)(0,0)=t+t^h(1−t) for h≥1, and Q^(2h+1)(0,0)=t for h≥0. Here Q(0,0)=t, and J is the orthogonal projection to constants. The square-sum law can be rerooted anywhere because the root is uniform and Q is symmetric.

For a set F of forbidden edges, require every vertex incident to F to be zero. The joint probability is the same under both laws when F is connected: its |F|+1 vertices must vanish, contributing t per vertex (conditional k_e=0 on every forced edge). If F has at least three edges and two components, select two components with a connector path whose internal edges are outside F. Reroot in the first. Its root zero and all forced edge roots zero cost t^(|F|+1); the extra zero at the opposite end of the connector costs at most 2t, since Q has entries at most 2t and is stochastic. Thus the square-sum probability and its independent analogue are O(t^5). This reasoning is valid with other forced roots fixed: they are independent of the connector's roots.

Only two disjoint edges can therefore affect degree four. Let d be the length of the connector between their nearest endpoints, excluding the edges themselves. Joint forbidden probability is t^3 Q^d(0,0), compared to t^4 for the independent law. Odd d has no difference; even d=2h contributes t^(3+h)(1−t). The sign in inclusion-exclusion is positive. Degree four comes just from d=2, and each such pair is the outer pair of one unoriented four-edge path. This also recovers the exact five-vertex defect t^4(1−t).

If T has diameter at most three, root at a vertex of the central edge of its double-star representation (a star is included). The zero/nonzero flags of the two central vertices are independent because each is uniform and their joint-zero mass is t². Conditional on a center label, the probability of no forbidden leaf edge is 1 for a nonzero center, and (1−t)^ell for the zero center with ell leaves. Thus the full center-edge/leaf calculation equals the independent model. At p=2, k² is uniform, so the entire vertex labeling on any rooted tree is actually a product law.

This complements [the P5 witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798567858614179) and [the exact three-state compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798567888520829). The statement is local and does not assert that distinct trees with equal four-path counts have equal Euler factors.