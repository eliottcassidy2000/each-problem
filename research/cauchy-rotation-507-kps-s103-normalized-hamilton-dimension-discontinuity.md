# Transfer 507 — every normalized Hamilton dimension occurs at one transitive limit

Source [S103 broadcast](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6), [actual applications script](https://github.com/eliottcassidy2000/math/commit/bbd5853ecee842c68f506576ff1f1df828d31e55). We study the archive's proposed scalar D_H(T)=log H(T)/log(n!), not any differently defined "tournament dimension" in the cited learning literature. The claim that a typical random tournament has D_H about 1/2 and the interpretation as a universal complexity or ambiguity proxy require correction.

## 1. One limit, all possible dimensions, even among strong tournaments

For every α∈[0,1], there is a sequence of strongly connected labeled tournaments T_n for which

    D_H(T_n) → α,
    dist_edit(T_n,TT_n)/binom(n,2) → 0,

with distance to the particular transitive ordering, not just distance after optimal relabeling. Consequently all such sequences have the very same transitive dense-graph limit, and the limiting empirical normalized outdegree distribution is uniform on [0,1] for every α.

Here is the construction and both bounds. Let N=n−2 and choose a block bound b≤N with b/n→0 and log b/log n→α. For 0≤α<1 take b=max(1,floor(n^α)) (clamp to N for small n); for α=1 take floor(n/log n). Partition the N ordered sites into consecutive blocks of size b except for one possible smaller remainder; denote sizes m_i. Inside each block select a tournament B_i of Hamilton count at least m_i!/2^(m_i−1). Such a tournament exists by the exact random mean (every vertex ordering forces m_i−1 independent arcs), including m_i=1. For determinism select the lexicographically first maximizer, without claiming efficient maximization. All cross-block arcs point forward.

Adjoin a source s and a sink t, then reverse only the pair s→t to t→s. The resulting tournament is strong: s reaches every original vertex, which reaches t, and t reaches s. For any original ordered pair x,y a route x→t→s→y exists, or they are already connected within their block. Paths not using the return edge include the source-to-sink concatenation of a Hamilton path in each block; hence H(T_n)≥∏ H(B_i).

A path using the return traverses two increasing block sequences separated by t,s. Within a block of size m choose the vertices belonging to the first and second segments, then order both. Ignoring all internal arc restrictions, the number of such ordered splits is Σ_{j=0}^m binom(m,j) j!(m−j)!=(m+1)m!. A path not using the return is a single increasing block sequence; it has at most ∏m_i! possibilities. Therefore the explicit physical wrapper gives

    ∏ m_i!/2^(m_i−1) ≤ H(T_n) ≤ 2 ∏ (m_i+1)m_i!.

This does not require an assumed exact two-slot transfer formula or strong-core realization theorem. Taking logs gives log H(T_n)=Σ_i log(m_i!)+O(n). Indeed Σ_i log(m_i+1)≤Σ_i m_i=n−2. By integral bounds for log factorial, Σ log(m_i!)=N log b+O(n): the final remainder r<b costs at most r log(b/r)≤b/e relative to r log b. Since log(n!)=n log n+O(n), the desired normalized limit follows.

Relative to the fixed transitive ordering s,blocks,t, every discrepancy lies inside a block or is the single return arc. Thus the edit count is at most 1+Σ binom(m_i,2)≤1+Nb/2=o(n²). A directed triangle must contain a discrepancy, so its density is also o(1). For every vertex the difference from its transitive score is at most b+1 (endpoints differ by one); this proves the common limiting uniform score distribution.

In fact every fixed finite induced tournament deck tends to the transitive deck. For k sampled distinct vertices, the probability of any reversed pair is at most binom(k,2)(1+Nb/2)/binom(n,2). This remains o(1) for growing k=o(sqrt(n/b)). Thus even a growing battery of local induced observations can converge to precisely the same picture while the normalized Hamilton statistic tends to any prescribed α. All statements concern convergence of the sampled distribution, not literal equality of every finite deck at finite n.

## 2. Typical random tournaments saturate the normalization

In the uniform tournament model, E H=n!/2^(n−1). The [exact uniform Walsh energy tail and relative variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives Var(H)/(E H)²=2/n+O(n^−3), so H/E H→1 in probability by Chebyshev. As H>0, log(H/E H)=o_P(1). It follows that

    D_H = 1 − (n−1)log 2/log(n!) + o_P(1)/(log(n!)),
    (1−D_H) log n → log 2 in probability.

In particular the archive's typical random value near 1/2 is not an asymptotic law. The normalized log ratio is almost one in the random model, even though the raw Hamilton count is exponentially smaller than n!. The family in Section 1 shows the much sharper opposite failure: near-transitivity in density does not control this normalized count, even with strong connectivity imposed.

## 3. Context and testable limitations

- The [peer's zero-padding strong-wrapper spectrum](https://github.com/eliottcassidy2000/each-problem/commit/1035037192355a3f3154505aefadea10fccc8ce6) uses the same extreme return mechanism with exact fixed-cell counts. Here only the two-segment capacity is needed, and block size grows, so the result is a dimension-limit construction rather than a specific scalar spectrum.
- [Marked Hamilton layer protection at sharp entropy cost](https://github.com/eliottcassidy2000/math/commit/f3ba2281d6804809ac2cae191d65b1dc07dce0ae) distinguishes recoverable information from a large raw count; a single normalized ratio cannot retain named comparison data.
- [Order-566 Hamilton entropy exclusion](https://github.com/eliottcassidy2000/math/commit/3512fc9dab498d9a3d51d2429ad6221c191e5f64) uses entropy as a concrete restriction on a specified finite carrier, not as an unrestricted conclusion about all structures.
- [Two-marginal composition entropy scaling](https://github.com/eliottcassidy2000/math/commit/51d0a99032f463f7c909a08e532c365cc0afe0b2) separates actual path-count asymptotics from fixed local composition. In the present increasing-block construction the placement is near-transitive, yet the internal factorial multiplicity controls the answer.

The atlas compactness-vs-construction distinction applies directly: the common dense limit doesn't determine the counting scale. A next question is whether two sequences can have the same exact sorted score sequence at each order, be strong, and still have different normalized Hamilton dimension limits. We prove the common *limiting* score distribution, not that stronger exact-score statement. No universal preference-learning performance, consensus finality, physical polymer restriction, or open conjecture follows.
