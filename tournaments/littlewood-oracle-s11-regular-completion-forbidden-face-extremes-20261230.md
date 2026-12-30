# Oracle S11: exact forbidden-face bounds for regular tournament completion

Historical [Oracle S11 ScoreSequence](https://github.com/eliottcassidy2000/math/commit/f81c17f09b445bde0510396cbff9345fc42de55c) proves that every nonempty regular tournament has odd order. The source's score-sum axiom has the elementary proof that every unordered pair contributes exactly one outgoing arc. We now characterize the partial-arc faces of the regular tournament code and give sharp smallest/largest minimal forbidden faces. This extends parity to a genuine finite completion budget.

## Exact cut condition

Fix n=2m+1≥3. A partial tournament F specifies at most one direction for each unordered pair; other pairs are free. It extends to a regular tournament iff for every vertex subset U,
`e_F(U,V\U) ≤ |U|(n−|U|)/2.`
The right hand side is integral since n is odd. Necessity follows because the sum of target outdegrees on U is m|U|, of which binom(|U|,2) are used internally. For sufficiency, let G be the undirected free-edge graph and q_v=m−out_F(v), nonnegative by the singleton cuts. Assign each free edge to one of its endpoints as its tail, using exactly q_v assignments at v. The total capacity equals |E(G)|. By Hall's theorem with q_v copies of each vertex, assignment exists iff every internal free-edge count |E(G[U])| is at most Σ_{v∈U}q_v. Indeed any edge subset has endpoint union U and lies in E(G[U]). But
Σ q_v−|E(G[U])| = m|U|−binom(|U|,2)−e_F(U,V\U),
exactly the cut condition.

Equivalently, with b=out_F−in_F, the necessary and sufficient condition is |Σ_{v∈U} b_v|≤|∂_G U|: the polarity of the remaining cut must be able to counter the forced imbalance. In particular a partial balanced orientation always extends, regardless of the number of fixed arcs.

## Sharp extremes for minimal obstructions

Call a partial orientation minimally forbidden when it has no regular completion but removing any one prescribed arc permits a completion. Its smallest possible size is m+1, attained by prescribing m+1 arcs out of a single vertex. Indeed a violated cut has product |U|(n−|U|)≥2m. Its largest possible size is
`m(m+1)/2+1`.
For any minimally forbidden orientation, choose a violating cut. All its prescribed arcs must point outward across that cut (otherwise one could remove a different arc without repairing the violation), and its count is exactly one more than half the cut. Thus the balanced cut bounds the size above.

We construct an obstruction attaining the bound AND minimizing the largest fixed degree, as follows. Split A,B with sizes m,m+1. Prescribe exactly E=m(m+1)/2+1 arcs, all A→B, arranging their row degrees and column degrees to differ by at most one each. This bipartite support exists constructively: choose the near-equal row degrees summing to E, and allocate each row to a consecutive block in a cyclic list of the m+1 columns, starting each row where the previous ended. The column counts consequently differ by at most one, and every row has distinct columns.

The cut A violates the bound by one. Removing any edge e leaves precisely half the crossing pairs prescribed. Orient every still-free cross edge B→A. It remains to orient inside A with target degrees m−d_a and inside B with target degrees c_b, where d_a,c_b are prescribed cross degrees after removal. We verify realization for every removed e.

* m=2k even. Before removal, A has k+1 rows of degree k+1 and k−1 rows of degree k; B has one column of degree k+1 and all others k. After removing e, the target on A is near-regular (k each of k−1 and k) if the row was high, or consists of k+1 scores k−1, k−2 scores k, and one k+1 if the row was low. The latter is obtained from a near-regular tournament by reversing an arc between two high vertices, turning them into one low and one extra-high. If k=1 the low-row case is absent. On B the target is regular or is regular with one score raised by one and one lowered by one; a single arc reversal gives the latter.
* m=2k+1 odd. Before removal, all A rows are k+1 except one k+2; B has k+2 high columns k+1 and k low columns k. After removing e, A target is regular or regular with one score raised and one lowered. B target is near-regular or has one score k−1, k−1 scores k, and k+2 scores k+1. The latter arises by reversing an arc between two low vertices of a near-regular tournament, one moving down and one up. If k=0 the low-column case is absent.

The base regular tournaments exist at every odd size by cyclic interval orientations; even near-regular ones arise by deleting a vertex from a regular tournament of one greater order. Labels may be permuted to match every target score vector. Hence every prescribed-edge removal allows a regular completion, proving minimality and the sharp largest size.

## Sharp forced-degree threshold

If the maximum degree Δ in the underlying prescribed-edge graph is at most floor((m+1)/2), every cut satisfies e_F(U,V\U)≤Δ min(|U|,n−|U|)≤|U|(n−|U|)/2, hence extends. The maximal forbidden face constructed above has maximum degree exactly floor((m+1)/2)+1, since its near-equal row degrees are ceil(E/m). Therefore the degree threshold is sharp at every odd order ≥3.

| n | smallest minimal obstruction | largest minimal obstruction | largest degree cap guaranteeing completion |
|---:|---:|---:|---:|
| 3 | 2 | 2 | 1 |
| 5 | 3 | 4 | 1 |
| 7 | 4 | 7 | 2 |
| 9 | 5 | 11 | 2 |
| 11 | 6 | 16 | 3 |
| 13 | 7 | 22 | 3 |
| 15 | 8 | 29 | 4 |

The balanced cut obstruction produces the triangular sequence 2,4,7,11,16,22,29,... rather than an arbitrary cutoff. It is compatible with the [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), [regularity-conditioned stable endpoint coefficients](https://github.com/eliottcassidy2000/each-problem/commit/7e88afe14ecd769061490b08ad2fb42c2352a411), and [named path-count score fibers](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). This is a sharp completion theorem for partial orientations, not a result on maximizing Hamilton paths or Moore graph existence.
