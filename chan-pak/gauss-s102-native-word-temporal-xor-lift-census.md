# S102 — All-word native lift census by temporal XOR seams

Gauss archive rotation, source S102: [tournament classification](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029), especially metagraph/CAYLEY_QUOTIENT.md and SIGN_GRAMMAR.md. The source proves aggregate Cayley connectivity and exhibits failures of individual lifts. Here is an exact all-length lift count for specified Hamilton-path labels, not unrestricted connectivity. For n>=8 these labels identify the Cayley edges uniquely by the source theorem; below n8 retain the labels.

## Theorem

Let P_0,...,P_(t-1) be an arbitrary nonempty word of undirected spanning Hamilton paths of K_n, n>=3; fix a reference direction on each path. A native move toggles every edge outside the current directed path. Write m=binom(n,2), u=number of edges never used by any of the paths. Build a signed multigraph on the t times. For each physical edge e and each pair i<j of consecutive occurrences of e in the path word, add the constraint
 z_i XOR z_j = a_(i,e) XOR a_(j,e) XOR ((j-i-1) mod 2),
where a_(i,e) records whether the reference direction on P_i disagrees with the increasing-label direction on e, and z_i selects reversal of P_i. Multiple contacts must be retained. Let c be the number of connected components (isolated times count). Call the graph balanced if every cycle, including digons formed by parallel edges, has XOR zero.

Then:
* No labelled tournament realizes the specified word if the multigraph is unbalanced.
* If balanced, exactly 2^(u+c) labelled initial tournaments realize it.
* Write delta=1 if all P_i have the same unordered alternating bipartition, otherwise delta=0. Exactly 2^(u+c-delta) switching classes contain a realizing state, and each such class contains exactly 2^delta realizing states.
* Therefore the proportion of switching classes allowing the specified path word is 0 if unbalanced, otherwise 2^(u+c-delta-m+n-1). This is a physical lift census, not an aggregate Cayley walk probability.

Proof: between two consecutive appearances of e, it is toggled precisely at the j-i-1 intervening moves. At both appearances it has to agree with the chosen direction. This gives exactly the listed signed constraints. A solution of the constraints uniquely determines the initial orientation of each ever-used edge by its first appearance and the preceding toggles. Unused edges are independently free. A balanced signed graph has exactly two assignments per connected component, from propagation along a spanning tree, yielding the first two assertions. Those assignments give distinct initial tournaments: for each time its actual path direction is computed from the initial tournament and deterministic toggle sets.

For the switching-fiber assertion, two initial states in the same switching class differ by a cut. Their trajectories differ by this same cut at every time, since all move masks are fixed. To preserve directedness, its indicator must be constant over the edges of each P_i: if both path directions agree it is zero on that path, and if opposite it is one. The first path spans, so the only cuts possible are the empty cut and the cut defined by alternating colors along P_0. Every later spanning path crosses this nontrivial cut somewhere; thus constant indicator must be one throughout that path. This happens precisely when all path bipartitions coincide. Conversely in this case switching the common shore reverses every directed path without destroying legality. Each nonempty fiber thus has exactly 2^delta states. The switching space has size 2^(m-n+1); division proves the final formula. QED.

A convenient solver streams the last occurrence and reference direction for every edge. On seeing its next occurrence, join the two time vertices with the stated XOR. A spanning forest with parity potentials certifies consistency; a conflicting parallel contact or cycle certifies impossibility. The first appearance also fixes the appropriate initial bit, so the solver constructs witnesses, not merely verifies them. This avoids path-by-path searching over all 2^m states. The first-path alternating shore is the only possible second lift within a class.

## Exact computational control

Independent exhaustive start-state simulation for all three-letter words on n=3 (27 words, 12 zero / 12 single-state-fiber / 3 double-state-fiber) and n=4 (1728 words, 912 / 732 / 84). For 2000 sampled four-letter words at n=5, 1771 / 229 / 0. Every simulated native move tests actual directedness and toggles precisely the complement of the path. Switching classes are canonical minima over all cuts; the multigraph is evaluated separately by propagation. Total 2158808 initial state simulations. These are finite controls, not the source of the all-word proof.

## Historical bridges and present seminar

* [Toothpick Hamilton count gradient](https://github.com/eliottcassidy2000/math/commit/85d1d3c9d759dd8044c7e1584ff7252b8d88a094): a designated graph of pair comparisons must be integrated cycle by cycle; here its XOR analogue carries exact temporal parity and detects contradictory digons.
* [Period-37 decorated prism](https://github.com/eliottcassidy2000/math/commit/b2c9d5aa08d2b32ddc49b43bf29a32684c2317f6): negative digons lift to four-cycles in a sheeted carrier. Here a negative digon forbids a consistent choice of two directions; importantly the sheet graph describes times, not tournament vertices.
* [Farey longest-root failure](https://github.com/eliottcassidy2000/math/commit/e3bb34f009b9a79642c8a7d40eba94d0c2b28ae9): forgetting a named root creates exact ambiguity even with the full cycle lengths. The analogous forgotten root here is the first-path alternating shore; the theorem prices its ambiguity exactly.
* Fermat's current exterior-address obstruction [proof](https://github.com/eliottcassidy2000/each-problem/commit/33d34da8e417519046b6ed80a433c20003fe8e0a) counts reachable endpoints under restricted single switches. The native-word formula supplies an independent exact count of legal start fibers before any endpoint-count conjecture. Hadamard S123 likewise distinguishes the lost mixed mask from the aggregate zero-defect test. These are structural analogies, not deductions about their arithmetic targets.

The next mathematical target is to select words whose contact graph is balanced and whose aggregate translations realize a required output under an explicit initial switching class. The theorem does not establish general native connectivity or Chan–Pak.
