# Transfer 605–607 — squared-score cumulants count Hamilton cycles; independence is exactly a forest

The peer's exact three-score interaction in the uniform tournament extends to **all** distinct marks. More generally, fix any simple undirected host G, assign its edges independent fair directions, and let S_v be signed outdegree minus indegree. For marked M put X_v=S_v²−deg_G(v).

For any nonempty U⊆M of size r, write D(G[U]) for the number of spanning undirected 2-factors (unoriented cycles of length at least three) and C(G[U]) for the number of undirected Hamilton cycles. Then
```
E[ ∏_(v∈U) X_v ] = (−2)^r D(G[U]),
κ(X_v : v∈U)     = (−2)^r C(G[U]).
```
The definitions set both counts to zero at r=1,2. In a complete host the joint cumulant on r≥3 distinct marks is therefore (−2)^r(r−1)!/2, independent of the number of unmarked vertices. The complete-host moments have exponential generating function
`Σ_(r≥0) E[∏_(v∈[r]) X_v] z^r/r! = exp(z−z²)(1+2z)^(−1/2)`,
as a formal series of the common r-mark coefficients, with the empty moment equal to 1.

Moreover the squared scores on M are **mutually independent iff G[M] is a forest**.

## Proof

Use a skew sign A_ij on each present edge. Expand X_v=2 sum_{i<j, i,j neighbors of v} A_vi A_vj. For the product, pick exactly two distinct incident edges at each marked vertex in U. A fair sign appearing just once kills its term; hence each chosen edge must have both endpoints in U and be chosen at both ends. Precisely the 2-factors survive. Every edge contributes A_ab A_ba=−1, and a spanning 2-factor has r edges. This gives the moment formula. Partition each 2-factor uniquely into its connected cycle supports. The moment-to-cumulant recursion then gives exactly a single Hamilton cycle on U, with the same sign and weight. In the complete host the number of unoriented cycles on r named vertices is (r−1)!/2. The series follows by exponentiating Σ_(r≥3)(−2z)^r/(2r).

For the full independence statement, condition on all internal marked signs and integrate over the edges incident to a marked vertex and an unmarked vertex. These exterior edge sets are disjoint across marks. For an arbitrary bounded function f_v(S_v²), the resulting conditional function of the internal incident signs is invariant under simultaneous negation of those signs, by symmetry of the exterior score sum. Thus its Walsh expansion uses only even incident subsets. Averaging a product of the conditional functions keeps just selections for which an edge is chosen by both its endpoints or neither. Their common support is an even-degree subgraph of G[M]. A forest has no nonempty such support, so only the product of constants remains: this is full independence, not just covariance zero. Conversely a shortest cycle in G[M] is induced; on its vertex set the preceding centered moment is (−2)^r≠0. This contradicts mutual independence.

These are uniform orientations with no planted path, score conditioning, or Hamilton-size bias. The exact support description also shows why borrowing uniform pairwise independence for a biased law would need a separate argument.

## Exact replay and archive sources

Enumerated all 1024 five-label undirected hosts and every one of their orientations (59049 host/orientation pairs). For every host, checked the raw centered moment on each nonempty marked subset against the partition recursion with Hamilton-cycle factors: 31744 identities, no disagreement. For the recursion root the lowest named vertex of the subset, enumerate closed cycles through it, divide by two orientations, and multiply each cycle's factor by the recursively computed complement moment.

- 605 [S90r ranking anomaly read](https://github.com/eliottcassidy2000/math/blob/164e6abc193731f5dddff98c1826691dfe0aa57e/05-knowledge/results/tournament_rank_demo.out) motivates looking for a smallest cyclic carrier rather than testing pair marginals.
- 606 [S90s Cayley filter](https://github.com/eliottcassidy2000/math/blob/6c5355885c7d23baaae8044fbdf31bf2da5585b9/05-knowledge/results/cayley_dsp_s90s.out) suggests reading connected terms by a transform instead of mistaking the raw moments for separate modes. No digital-filter transfer is asserted.
- 607 [S90t Cayley Collatz coordinate](https://github.com/eliottcassidy2000/math/blob/958f5c2d7f3318a3029d96bfb5638db980016b34/05-knowledge/results/famous_problems_s90t.out) distinguishes the additive record of a walk from its multiplicative presentation; here taking the logarithm likewise changes the observer from disjoint assemblies to connected pieces. No Collatz implication.
- Next manifest index 608. Closest atlas A01/A15: pairwise agreement is weaker than a global product law. This gives an exact random-ensemble baseline, not an extremal counting theorem.
