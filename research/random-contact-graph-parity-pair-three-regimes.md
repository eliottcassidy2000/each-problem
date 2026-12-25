# Good parity pairs in random contact graphs: sparse, fixed-density, and dense laws

Apply the [four-card parity criterion](https://github.com/eliottcassidy2000/each-problem/commit/f15490d2a8fd56dd1a117fa13ee0ea0307dda42f) to G(n,p), with independent undirected contacts. A pair is good if its two-root formal cover is even on every induced card, not if one numerical evaluation happens to be even. Let Y count good unordered pairs.

The component rule follows directly: roots in different components must both be isolated. In one component, the common-neighbor clique and the roots exhaust their component, and the only edge possibly missing is the edge between the roots. Hence qualifying components are cliques, or a clique missing one edge with those roots equal to its missing-edge pair.

## Fixed 0<p<1

Put b=1−p and A_n=binom(n,2)b^(2(n−2)). Then P(Y>0)~P(Y=1)~A_n. Given success, the root edge is present with limiting probability p, so the two realized mechanisms are a K₂ component or two isolated vertices with probabilities p and 1−p.

For a marked pair, the event of no contact to its exterior has probability b^(2(n−2)); its own edge is unrestricted and independent of that event. Two distinct such events imply a three- or four-vertex union with no external edge, so their total pairwise intersection cost is O(n^3 b^(3(n−3))+n^4 b^(4(n−4)))=o(A_n). All remaining mechanisms require a component of size s≥3 with at most one missing edge. Union bound using binom(n,s)(1+binom(s,2)) p^(binom(s,2)−1)b^(s(n−s)). For 3≤s≤n/6, discard the internal factor p^(...) and use n^s s² b^(5ns/6), summable at O(n³ b^(5n/2)). For s>n/6 use the quadratic exponent of p, which dominates 2^n n^3. These estimates are o(A_n). Inclusion-exclusion and the unconditioned independence of the marked pair's own edge give the stated conditional split.

## The sparse isolated-site window

If p=(log n+c)/n with fixed c, Y converges in distribution to binom(Z,2), where Z is Poisson(e^(−c)). The factorial moments for the isolated count use the exact factor b^(k(n−k)+binom(k,2)) for k marked isolated sites. A K₂ component has expectation O(p) in this window. For 3≤s≤sqrt(n), the same component bound is at most (1+s²)C_c^s p^(s−1)/s!, using b^(s(n−s))≤C_c^s n^(−s) and binom(s,2)−1≥s−1. These bounds sum to O(p²). For s>sqrt(n), n^s(1+s²)p^(binom(s,2)−1) sums to o(1); p≤n^(−1/2) eventually. Hence no other good component survives with positive limiting probability.

## The nearly complete window

If 1−p=λ/binom(n,2), the total missing-edge count tends to Poisson(λ) and the graph is connected with probability tending to one, since a disconnect requires ≥n−1 missing edges. Thus the three cases Y=binom(n,2), Y=1, Y=0 have limits e^(−λ), λ e^(−λ), and 1−(1+λ)e^(−λ), respectively. Unlike the sparse law, the complete case carries macroscopically many good pairs at once.

Archive lenses: [rooted fourth traces](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d) are another example where marked pair reads share actual edges; [orbit versus fixed-point reads](https://github.com/eliottcassidy2000/math/commit/3181ab5f793a9dc21af31378a759f33e3ff5fed7) distinguish ordinary backgrounds from exceptional symmetric witnesses; [named wraps with unequal activities](https://github.com/eliottcassidy2000/math/commit/4c5e7428b698206d9d443ce9ee971fbb25629750) give an unrelated register where pair visibility depends on shared component structure. This concerns random contact graphs, not uniformly oriented Hamilton path counts or ordinary random tournament homology.
