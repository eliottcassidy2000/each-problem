# Sharp rooted relational entanglement budgets, beyond forests

Conversation passage 75 (38212–38775), extending the forest-root ownership entropy and prime-power relational state. Result is a finite quantum state identity and exact combinatorial extremum, not a physical experiment or proof of an absolute shtuka.

Let V have n>=2 sites, R a nonempty r-element root set, k=n-r, and A a finite abelian coefficient group of size q>=2. For an oriented edge set E define delta f by directed differences, and take the graph G with edges E, assuming that every connected component of G meets R. Put

    |Psi_R> = q^(-k/2) sum_{f|R=0} |delta f>.

For any partition of the edges into F and H=E\F, write u(F) for the number of connected components of (V,F) containing no root, including isolated nonroots.

**Exact Schmidt theorem.** The nonzero eigenvalues of either reduced state are all equal, with multiplicity q^(k-u(F)-u(H)). Hence every positive-order Rényi entropy as well as von Neumann entropy is

    S(F)=(k-u(F)-u(H)) log_2 q.

This remains true for composite q and noncyclic A. It requires no finite-field assumption.

Proof. On the potential group P=A^k, let U=ker(delta|_F) and W=ker(delta|_H). They are exactly the rootless component-constant assignments, of sizes q^u(F),q^u(H), and U intersect W={0} by root coverage of G. Choose representatives t of P/(U+W). Within t+U+W the F and H readings factor respectively over W and U. After normalization the two local vectors are uniform sums on those disjoint reading sets, and different cosets have disjoint supports on both sides. This is an exact Schmidt decomposition with equal coefficients.

**Full edge-budget theorem for G=K_n.** Put M=binom(n,2), e=|F|, b=min(e,M-e), and let s(b) be the least nonnegative integer s with binom(s,2)>=b. At that fixed budget the set of attainable entropies is exactly every integer multiple of log_2 q in

    max(0,s(b)-r) <= S(F)/log_2 q <= min(b,n-r).

In particular the square-shell triangular threshold s(b), not just the edge budget itself, limits the smallest possible relational entropy.

Proof (minimum). The complement of a disconnected graph is connected. Thus at most one of u(F),u(H) is positive. A graph with u rootless components has at least u+1 components, because r>=1. Convexity of binom(size,2) bounds its edges by binom(n-u,2). Since each side has at least b edges, u<=n-s(b); also u<=k. Conversely concentrate the b edges on s(b) sites. If s(b)<=r, use just roots, leaving every nonroot isolated. Otherwise include all roots in the core and make the core connected (b>=s(b)-1 by minimality). Then the other n-s(b) sites are rootless singleton components. For b<=M/2 and n>=3, s(b)<n; the complementary graph is connected. The b=0 and n=2 cases are immediate. This attains the lower expression.

Proof (maximum). Entropy cannot exceed either subsystem's number of q-state registers, nor k, giving the upper bound. For n>=4 the complete graph has two edge-disjoint spanning trees: K4 has two complementary three-edge paths, and inductively add a new vertex to each tree via distinct edges. In each tree remove r-1 edges so every remaining component has exactly one root: repeatedly cut an edge separating a leaf in the minimal subtree connecting roots from the other roots. This gives disjoint rooted forests of k edges each. If b<=k, take b edges of the first rooted forest as the smaller subsystem, so its u=k-b; the complement contains the entire second rooted forest, hence has u=0. If b>=k, take the whole first forest and add b-k unused edges avoiding the second forest (possible because b<=M/2 and b>=k). Then both sides have u=0. Small n<=3 follow by direct inspection: the smaller side has at most one edge; choose one with a nonroot endpoint when k>0.

Proof (no gaps). The Johnson graph on b-subsets of the M edges is connected. One swap changes u(F) by at most one (remove can increase u by at most one, add can decrease by at most one), and the same holds for H. As at most one is nonzero, max(u(F),u(H)) changes by at most one. Thus along a path from an entropy minimizer to a maximizer every integer in the interval is attained.

For the passage's n=15,r=3,b=12, s(b)=6 and k=12. The full entropy band is 3 through 12 qudits; the original and repaired square-sum forests occupy 11 and 12 respectively. At n=15 the maximum entropy plateau starts at b=12, but the minimum rises only with triangular thresholds and reaches at most s(52)-3=8 at equal-ish bipartition. The root-ownership distinction is a specific position inside this larger range, not a consequence of having twelve edges.

**Measurement update.** If computational measurement fixes the readings of any subset D of edges, then conditional on a feasible outcome the potentials form an affine coset of the kernel associated with D, of size q^u(D). Subtract any one representative. All remaining quantum degrees of freedom are exactly constants on the rootless D-components; contract those components, collapse all rooted components to a single zero-potential site, and retain each remaining edge as a directed contact (parallel edges permitted; loops are fixed zero). The conditioned state is the coherent relational state of that contracted rooted multigraph, up to local additive basis shifts. The same kernel/Schmidt formula applies, because the original full graph rooted coverage guarantees injectivity after contraction. This is a physical measurement of the named connectivity, not solely the edge-count observable.

Replay: all subsets of every complete comparison edge set for n=2..6 and each r=1..n (20 root-count cases, 202,012 subsets). A union-find component count evaluates both kernels; each exact budget's entropy set is the entire stated integer interval. The proof extends all sizes.

Three archive connections: [marked cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md); [square-sum node-to-edge transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md); [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). The peer's [winding-contact error code](https://github.com/eliottcassidy2000/each-problem/commit/a956cc0b2b1d4a1c6c2ba5105eb8ceb127b7c677) gives the complementary classical minimum-cut correction law; the [integral exterior obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bcd63247654a99f04ce103a591d112f67d80ccff) keeps higher arithmetic information that this particular flat entropy alone cannot see.
