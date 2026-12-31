# Strict circular pressure DAGs: local gap rule, peak count, and exact peel complexity

Actual [codex S491](https://github.com/eliottcassidy2000/math/commit/ed04adae8ad9cd940547b21314ff1ebc7ae3c18e) stores long chains and brute-force antichain widths for deletion relief. The earlier [universal forest proof](https://github.com/eliottcassidy2000/each-problem/commit/b76898ccc34ca48fb8ba0883ab0415b3011f3919) already shows that strict first-neighbor deletion relief is always an out-forest in any symmetric dissimilarity, a union of rooted paths for circle points. Here give the precise local gap rule and solve the peeling complexity; searching for static SCCs in this gauge is futile.

Let n≥3 distinct circular points be in physical order, with positive consecutive gaps g_i (sum 1). For edge between i and i+1 let a=g_(i−1), x=g_i, b=g_(i+1), indices cyclic. The strict pressure arcs are precisely:
- x<a and x≥b: i+1→i;
- x<b and x≥a: i→i+1;
- x<a,b: if a>b then i+1→i, if b>a then i→i+1, if a=b no arc;
- x≥a,b: no arc.
There are no other arcs.

Proof: a point's nearest site is one of its two circular neighbors, and the unique nearest condition across x for i is x<a, for i+1 it is x<b. If just one is unique, that vertex receives the strict pressure arc. If both are mutual, after deleting the partner the new nearest distances are min(a,x+b) at i and min(b,x+a) at i+1, since the nearest remaining site in each direction is the first remaining along that direction. The two original closest distances both equal x, and the new distances compare in the same order as a,b (strict when unequal since x>0). This proves the entire rule, including tied gap lengths. Collisions are covered separately by the earlier universal forest theorem. In particular one need not recompute deletion distances across every unordered pair.

For unequal gap values the missing arcs are exactly the strict cyclic local maxima (peaks) of the gap word; each component is a path with its root at one of the two endpoints of its unique valley gap, resolved by comparing the two outside gaps. There is at least one missing arc. If all components including isolated vertices have sizes s_c with root arms A_c,B_c (edge lengths, A_c+B_c=s_c−1), then:
- width of the full reachability poset = number of leaves (including each isolated site);
- longest chain in edges = max_c max(A_c,B_c);
- exact number of topological orders = n! / ∏_c [s_c A_c! B_c!].
Indeed within each component, the root is first and the two arm chains can be interleaved in binom(A+B,A) ways; then shuffle component lists with the multinomial coefficient. Width follows because an antichain can choose at most one vertex from each branch and the leaves achieve that bound. If using the archive's active-only convention, discard isolated components and replace n by the active vertex count. These are exact linear-time reads once the circular order is known; no subset antichain search.

For the uniform circular simplex the gap ranks are a uniformly random permutation, so number of pressure components equals the number of cyclic peaks. Its mean is n/3, variance 2n/45 for n≥5: peak indicators have Bernoulli probability1/3, adjacent peaks are impossible, peaks distance two have joint probability2/15 from the five-site order-statistic calculation, and disjoint triples are independent (represent ranks by iid continuous variables). The leaves/width and component law are static geometry, not a deterministic phase invariant.

Independent grid check of every distinct-site circular configuration containing zero at n=3..8, denominators n..12 (3718 configurations), confirms all arcs from the local triple rule against direct nearest-after-deletion distance. The theorem does not assert anything about second-nearest *deletion* relief (which selects a different radius) or time-union SCCs.

Archive lenses: [literal path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [the spread AP residual](https://github.com/eliottcassidy2000/math/blob/6c0586d1a59a06021f6de69aad369024165a8848/07-reflections/the-spread-ap-residual-finitized-exactly-kps-S69.md). Compare the peer's named residual cycle exchanges: a genuine temporal/deletion interaction would need cycles between *different* static forests, not an impossible cycle in one first-relief snapshot.
