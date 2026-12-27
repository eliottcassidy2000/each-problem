# Pass 1074: exact fixed-arc score completion and the hidden-band uniqueness threshold

Source [Kind-Pasteur 2026-03-22 S20au](https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2), manifest index 810 raw 811. The v2 source itself notes a Q2 score-preservation issue. Q2 stores named scores and all arcs of index range at least d=max(2,floor(n/3)). The score-only Q1 result from [pass 1073](https://github.com/eliottcassidy2000/each-problem/commit/f9391ec70b513ef3ed6d398d6c915910b70a7c80) does not justify its greedy completion on a partially fixed graph. Here we fix the mathematical decoder and quantify what is actually recoverable.

## 1. Exact arbitrary fixed-arc decoder

Let G be the simple undirected graph of unknown arcs. Subtract the wins of fixed arcs from each original outdegree to get residual r_v. A completion is exactly an orientation of G with outdegree r. Build the integral flow network: each unknown edge node receives one unit from the source and has unit arcs to its two endpoint nodes; vertex v sends r_v to the sink. Check nonnegative residuals, sum r=|E(G)|, and require full flow. This orients every unknown edge, preserves every fixed edge, and realizes scores exactly. A feasible record has full flow by its original orientation. A malformed record is rejected. This also gives the equivalent necessary and sufficient inequalities Σ_(v∈U)r_v≥|E(G[U])| for all U plus the total equality: each edge entirely in U needs a winning endpoint in U, and Hall's capacity condition for any set of edge nodes follows from the bound on their union of endpoints.

For d=2, the unknown graph is the path. An elementary unique decoder is leaf peeling: at a residual leaf, its one unknown edge is forced by r_v∈{0,1}; remove the leaf and debit the winner. More generally a forest admits this decoder, including isolated vertices with residual zero. A maximum-entropy conditional sampler is a different task; the source's deterministic greedy output is not one.

## 2. Exact data-dependent and universal uniqueness

For any actual orientation of G, the record (all fixed arcs, all named scores) determines the entire tournament iff that unknown-edge digraph has *no directed cycle*. A directed cycle can be reversed without changing any score or fixed arc. Conversely if two different completions have the same scores, their discrepancy edges directed as in the first have equal indegree and outdegree at every vertex: these are precisely the wins lost and gained. A nonempty finite balanced directed graph contains a directed cycle.

Therefore a fixed arc bank guarantees unique recovery for ALL inputs iff its unknown graph is a forest. If G has e edges, n vertices and c connected components, the minimum number of additional *fixed edge positions* needed to guarantee recovery of all orientations is exactly e−n+c: remove a feedback edge set, or equivalently retain a spanning forest as the unknown graph. If allowed to choose additional positions after seeing a particular board, the exact minimum for that board is the size of a minimum *directed* feedback arc set of the unknown orientation. The latter may be much smaller. Neither statement includes the cost of naming a data-dependent set.

Any two completions are joined by reversing edge-disjoint directed cycles in the discrepancy. If G is chordal, every such cycle reversal can be implemented by directed triangle reversals wholly within G, preserving all pinned arcs and residual scores at each step. Proof by induction on cycle length: a chord splits a directed cycle into two paths, closing one with the chord in its actual orientation; reverse it, then the other now becomes a directed cycle. The chord is reversed twice and original cycle edges once. For length ℓ, exactly ℓ−2 triangle reversals suffice by induction. Thus if a particular discrepancy decomposes into k directed cycles of total size h, the route uses at most h−2k triangle reversals. In particular the band graph below is chordal (its leftmost active vertex has a clique of later neighbors), and enjoys this pinned score-fiber connectivity. Arbitrary further pinning may destroy chordality, so there is no general triangle-only guarantee for every adaptive bank.

## 3. Q2's exact uniqueness probability, all orders

For the high-range bank, the unknown graph is the (d−1)-st power of the labeled path, with E=(d−1)n−d(d−1)/2 edges, 2≤d≤n. For fair independent directions, all unknown orientations are equally likely. Its acyclic orientations count exactly

    A(n,d)=d! d^(n−d).

Indeed begin with the clique on the first d vertices, whose acyclic orientations are d! linear orders. Each new vertex has exactly d−1 previous neighbors, forming a clique; in any acyclic orientation they form a linear order. Acyclic extension allows exactly the d insertion positions within that clique. Every such insertion is globally acyclic: if a directed cycle goes through the new vertex, it would contain a directed path in the old orientation from one of its outgoing neighbors to an incoming neighbor. The corresponding clique edge goes from the incoming to the outgoing neighbor, and would already close a directed cycle in the old board. Conversely a non-insertion orientation creates a directed triangle. Multiplying gives the formula.

The exact probability of unique recovery of a fair tournament from named scores and Q2 arcs is therefore

    P_unique = d! d^(n−d) / 2^E.

At d=2 this is 1; at d=3 it is (3/4)^(n−2); for fixed d≥3 it decays exponentially, and for d≈n/3 its logarithm is −Θ(n²). No decoder can identify the true original on the remaining records with certainty. The minimum number of extra *fixed* observations that guarantees uniqueness is E−n+1; even better, the path of length n−1 shows that storing every nonadjacent arc and all exact scores suffices to recover the adjacent arcs without ambiguity. This does not give compression below the lossless entropy of the original: score data must be counted too.

There are (n−d)(n−d+1)/2 already stored raw arcs, so for d=floor(n/3) asymptotically their number alone is (4/9)M. Even disregarding scores and overhead the compression factor is at most 9/4+o(1), not n/4. The source actually writes JSON rather than the claimed binary format; the score metadata and repeated edge keys consume additional bytes. No production-readiness conclusion or runtime measurement is inferred.

## 4. Exact replay and actual archived failure

Enumerate lexicographic orientation masks and group by (named scores, fixed arc bits) at each n,d. Count singleton groups and verify the formula. Also run the literal v2 "maximum residual, beats lowest residual among undecided neighbors" rule on every board. This detects its failure even on chordal bands: chordal permits triangle routes, not arbitrary max-degree greedy realization.

| n | d | boards | unknown edges | uniquely recovered originals | greedy invalid outputs |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 8 | 2 | 8 | 0 |
| 3 | 3 | 8 | 3 | 6 | 0 |
| 4 | 2 | 64 | 3 | 64 | 0 |
| 4 | 3 | 64 | 5 | 36 | 0 |
| 4 | 4 | 64 | 6 | 24 | 0 |
| 5 | 2 | 1024 | 4 | 1024 | 0 |
| 5 | 3 | 1024 | 7 | 432 | 48 |
| 5 | 4 | 1024 | 9 | 192 | 0 |
| 5 | 5 | 1024 | 10 | 120 | 0 |
| 6 | 2 | 32768 | 5 | 32768 | 0 |
| 6 | 3 | 32768 | 9 | 10368 | 4224 |
| 6 | 4 | 32768 | 12 | 3072 | 1552 |
| 6 | 5 | 32768 | 14 | 1200 | 0 |
| 6 | 6 | 32768 | 15 | 720 | 0 |

At n=5,d=3 mask 434 (bit 1 means i→j for i<j) gives valid target (1,3,2,1,3) but greedy returns (0,3,2,1,4). This parameter is below the source's chosen threshold at n=5, so it diagnoses the general algorithm but not its production Q2 setting. At the actual source threshold n=9,d=3, row-bit masks [78,108,336,292,491,5,296,111,163] give target [4,4,3,3,7,2,3,6,4]; the archived greedy decode returns [4,4,2,3,7,2,3,6,5]. The all-order path special case explains why for n≤8 (d=2) the intended Q2 information is sufficient for exact reconstruction; use the safe leaf decoder or flow rather than extrapolating the tested greedy. The first failure in the actual d schedule is witnessed at nine, not ten.

## Cross-links

- [Triangle conflict star topology](https://github.com/eliottcassidy2000/each-problem/commit/5ed5761085c8054204c7a69e6ba8692a7bc2eaa1): triangle versus star supports need to remain literal; in this case the hidden graph's chordality makes triangles sufficient for score-preserving routes.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) distinguishes a real balanced discrepancy from a rank count; graph cycle rank here gives a universal query certificate.
- [Forbidden two-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md) likewise keeps actual unavailable edges before quotienting.
- [Binary cut/cycle split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) differentiates cut data from cycle choices.
- [Klein's score-preserving decoder asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1b411b42afc97fe2a51d89a57784d638d4f97065) addresses average score-only Hamming distortion, while the exact uniqueness law here detects the irreducible ambiguity even with raw arc pins.
- [Hadamard's superlevel fiber obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798399772912769) adds an H barrier despite triangle connectivity. Next test: for a fixed band width, can the optimal data-dependent feedback arc certificate be computed by a small transfer over the clique separator, rather than general exponential search?

Cross-repo search in abstract-structures, numerology, translations, and each-problem for chordal score fiber and fixed arc codec gave no indexed hits. Scope is score completion and arc recoverability, not an unrestricted Hamilton extremum.
