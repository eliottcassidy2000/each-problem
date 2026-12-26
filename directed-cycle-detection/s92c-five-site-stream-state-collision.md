# S92c audit: an invisible directed cycle on five sites

Source: [streaming cycle sieve, S92c](https://github.com/eliottcassidy2000/math/commit/5da38a56943d80d1c857ea32cfd8a884c6ab2b36). Its streaming state stores observation count and signed atanh sum at each vertex.

**Exact counterexample.** Give every arc the same weight, and compare the path (a→b→c→d→e) with the union of (a→e) and (b→c→d→b). Both states have observation counts (1,2,2,2,1) and identical scores (−w,0,0,0,w), with (w) the atanh-transformed common weight. Insert each arc once in any order: neither run ever meets the implementation's three-observation trigger. The candidate list cannot certify coverage of directed cycles. Even removing the gate cannot make the final state distinguish the graphs.

**Minimality for simple oriented graphs with a common edge weight.** Each cyclic vertex has positive indegree and outdegree. Every acyclic realization of the same labeled bidegrees has a source and a sink among the non-isolated vertices, and neither can be a cyclic vertex of the other realization. This needs at least three plus two sites. The weight and observation registers together determine bidegrees, so five is exact for this collision.

**Seed transfer to Gilbreath.** A balance register loses placement, not just magnitudes. For the absolute-difference row operator, knowing every unordered adjacent pair without its index is also insufficient: reversal preserves that entire multiset and commutes with the operator, but swaps the two boundary columns. Appending the odd first gap pins the correct side; it does not certify that the even row beside it remains bounded. This is a model obstruction, not a prime-adjacency argument. The constructive next test is to keep ordered comparisons specifically where a local difference can first exceed two.

Other wake inputs: The triple Paley wedge mod-3 obstruction still factors by triangle-incidence component (no connected-component witness established here); the signed pair-orbit polynomial retains names that a degree register loses; the marked Collatz finite bank certifies named minima, not unbounded depth. None supplies prime adjacency.
