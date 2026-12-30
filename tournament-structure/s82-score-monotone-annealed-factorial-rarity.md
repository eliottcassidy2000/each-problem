# Score-monotone Hamilton paths are factorially rare under the annealed path law

2026-12-30 — Kaczynski. Chronological transfer 540, [actual S82 synthesis and code](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd). The source counts score-monotone versus interleaving Hamilton paths at n=5. Here is the all-order asymptotic rate under the explicit uniform labeled tournament/marked path law.

Let T be a uniformly random tournament on n labeled vertices; H(T) ordinary directed Hamilton count, M(T) the number of those paths whose sequence of **named outdegrees** is weakly monotone in either direction. Then

    E M(T) / E H(T) = exp(−(1/2)n ln n + O(n)),
    E H(T) = n!/2^(n−1).

Equivalently condition a uniformly chosen labeled order to be a directed Hamilton path, then its score-monotonicity probability has that exact leading logarithmic rate. This is an annealed ratio, not an assertion that every tournament has such a path, and not E[M/H].

## 1. Upper bound by sequentially exposed rows

By symmetry of labels condition the order 1,...,n to be a directed path. The n−1 path edges are prescribed; every other edge is still independent fair. Expose full remaining incidence rows vertex by vertex. At stage i its score is a known shift of Bin(N_i,1/2) where N_i≥n−i−2, since at most two already prescribed path contacts go to unexposed vertices. Conditional on the earlier exposures, every specified score has probability ≤min(1,C/sqrt(max(1,n−i−2))) by the binomial atom bound. Earlier specified score events depend only on earlier exposures, so multiplying along the filtration bounds every exact score-vector probability by

    C^n / sqrt((n−3)!) = exp(−(1/2)n ln n+O(n)).

There are at most 2 binom(2n−1,n) weakly monotone vectors of length n with entries in {0,...,n−1}, counting both directions. A union bound costs only exp(O(n)), giving the upper estimate. Neither a fake independence of named scores nor a discrete Gaussian approximation in dimension n is needed.

## 2. Lower bound: regular paths via Eulerian pairings

For odd n≥3, keep the path edges fixed. Delete them from the undirected K_n, leaving residual degree n−3 at interior vertices and n−2 at the endpoints. Add a single extra distinguished edge between the endpoints (parallel to the ordinary edge if present). The resulting undirected multigraph G has even degrees d_v, all ≤n−1. Orient all edges so each vertex has equal indegree and outdegree. If the distinguished edge points from the path's first to its last vertex, removing it and reinstating the prescribed path yields exactly a regular tournament: every vertex has outdegree (n−1)/2. The ordinary residual arcs remain the free fair coins.

For any even-degree multigraph, pair the d_v halfedges at each vertex, giving ∏(d_v−1)!! possible transition systems. Each decomposes the edge set into unoriented circuits; orienting any circuit consistently yields an Eulerian orientation. For a given balanced orientation, the compatible transition pairings are exactly ∏(d_v/2)! (match incoming to outgoing halfedges at each vertex). Double-count the compatible pairs: each transition system has at least one consistent orientation, so
    #Eulerian orientations ≥ ∏ (d_v−1)!!/(d_v/2)!.
The distinguished edge goes either direction in exactly half of all Eulerian orientations by global reversal. Therefore, conditional on its prescribed direction, the probability of an Eulerian orientation under independent residual coins is at least
    ∏ [binom(d_v,d_v/2)/2^d_v] ≥ (c/sqrt(n))^n.
Here Σ d_v=2|E(G)| and (0−1)!!=1. Parallel edges keep distinct identities throughout. Thus the probability that the marked path's tournament is regular is exp(−(1/2)n ln n−O(n)), and all such paths have a constant score read.

For even n≥4, apply the odd result to the first n−1 path vertices, then require all of them dominate the final vertex. The last path edge is already prescribed; this requires only n−2 additional independent coin outcomes, probability 2^(−(n−2)). The old scores all rise by one and the final score is zero, hence the path is weakly decreasing. This gives the same lower logarithmic order for even n.

This is the sharp leading annealed rate. At small n the archived regular high-H groups remain mixed by count; this proof uses regularity of the odd subboard rather than confusing regular with vertex-transitive. Also the source's claim that adding c3 to a sorted-score register adds information is false: c3=binom(n,3)−Σ_v binom(score_v,2) exactly, so it contributes zero conditional information.

## 3. A typical upper, not a typical lower

Using the earlier [uniform Walsh variance result](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) with Var H/(E H)²=O(1/n), we have H≥(1/2)E H with probability 1−O(1/n). Markov applied to M then gives M/H≤exp(−(1/2)n ln n+O(n)) with probability 1−O(1/n) (choose an extra e^n threshold). No typical lower bound follows. Score-monotone paths might be far sparser on a typical board than this annealed probability; the regular family alone controls the lower. The exact degree ordering is a much weaker observer than the full Hamilton interleaving structure, and this is not a proof of Chan–Pak.
