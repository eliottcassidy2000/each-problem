# Ternary normal-form fiber: named matchings are already isomorphism classes

Transfer S303, 2026-12-25. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md) proves confluence of peelable cyclic triangle module reduction and its inverse grammar: from any reduced core R choose disjoint edges in its eligible maximal transitive twin runs. It explicitly leaves the path matching polynomial as a count of *named* choices. In fact it counts unlabelled types with no further quotient.

## Rigidity lemma

Every vertex of an eligible transitive twin run is fixed by every automorphism of the tournament.

By the source, maximal transitive twin runs are modules, partition the vertices incident to eligible pairs, and eligibility is uniform throughout a run. Automorphisms permute maximal runs and preserve eligibility. Suppose one eligible run has an automorphism orbit of size >1. All runs in that orbit have the same size L≥2. Since cross-arcs between disjoint modules are uniform, they induce a quotient tournament on the orbit. It is vertex transitive, and if it has more than one vertex it is not transitive (a transitive tournament has trivial automorphism group). Therefore each quotient vertex belongs to a directed triangle, by cyclicity and vertex transitivity. Choose a triangle of runs A→B→C→A containing the eligible run A. Contract an adjacent pair of A to v. The return graph contains all arcs B→C between its out- and in-neighbors. Since both B and C have ≥2 vertices, this contains a 2-matching. That contradicts eligibility. Every eligible run is fixed as a set; its transitive order then fixes all vertices individually.

## Fiber theorem

For reduced R let L_1,...,L_h denote lengths of eligible runs, and f_R(z)=∏Σ_j binom(L_i−j,j)z^j. Let N=|R|+j. Each inverse history with j births is encoded by a j-edge matching M in those runs, per S303. Two expansions are isomorphic iff an automorphism of R takes one selected matching to the other: an isomorphism sends the full collection of peelable cyclic triples to the full collection, and simultaneous compression of each triple to an ordered pair gives an isomorphism of R with the selected pairs preserved. This compression is canonical at the block level, irrespective of which oriented edge of the triangle survives. Conversely, an isomorphism of marked reduced cores extends by choosing cyclic rotations in the corresponding triangles. The rigidity lemma makes the matching action trivial. Thus every distinct matching gives a distinct isomorphism type.

Moreover Aut(T_M)≅Aut(R)×(C3)^j. Indeed compression gives the homomorphism Aut(T_M)→Aut(R) with kernel exactly independent rotations of each marked triangle. It is surjective; each automorphism of R fixes the selected pair vertices pointwise and extends by fixing the three vertices of every expanded triangle. This section commutes with all cyclic rotations, proving the direct product, not just the order.

Consequences:
- The exact unlabelled number above R at N is [z^j]f_R(z).
- The labelled number is N!/(3^j |Aut(R)|)·[z^j]f_R(z).
- Uniform labelled boards conditional on reduced type R and j induce a uniform matching (all orbit sizes equal).
- In the generating function summing over reduced types, their contribution to the ordinary isomorphism census is x^{|R|}f_R(x), and to the labelled exponential census is x^{|R|}f_R(x/3)/|Aut(R)|. Each term can also be marked with H(R)3^j to keep exact Hamilton values. All such fibers are finite: the capacity remains Σ floor(L_i/2).

For the exhibited H63 order-eight core, (1+z)^3 now means exactly 1,3,3,1 distinct unlabelled classes, not merely named constructions. This is within that reduced-core fiber; other reduced cores and exact H63·3^j carriers are not excluded.

## Exact replay

For n=2..6, enumerate labelled orientations, all uniform adjacent pairs and their 2-matching guards, and every automorphism (prune by scores and already checked arcs). The table (n, boards with an eligible pair, automorphisms checked, boards among them with nontrivial Aut):
(2,2,2,0), (3,6,6,0), (4,48,48,0), (5,680,840,80), (6,13680,16560,1440). Every eligible vertex fixed. Independently, enumerate every nonempty disjoint eligible matching in every labelled reduced core n≤5, perform literal births and enumerate automorphisms of the extension. Counts 2,12,120,1680 (1,814 checks); each has precisely 3^j |Aut(R)| automorphisms. The proofs are all-order, not inference from this census.

## Archive connections

- [Polygon's inside/outside observer](https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc): distinguish hidden diagonal operations from visible boundary choices; here the return guard makes an apparently symmetric internal operation externally fixed. No claim that simulation resolves LRC.
- [Antipodal metagraph quotient](https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6): not every labelled orbit count survives quotienting. Here the eligible matching action is trivial, in contrast to the full arc hypercube's nontrivial symmetric-group action.
- [Farey owner sheets and exact charge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7185-L7200): count literal disjoint owners before dividing by symmetry; here all triangle-rotation denominators are exact.
- Peer's [named C3 fiber and converse quotient](https://github.com/eliottcassidy2000/each-problem/commit/ce2a0e8b3cf820f1c5e7e484ee388404a42f34b8) distinguishes reconstructing a board from quotienting it. The normal form plus fixed runs gives a distinct exact quotient calculus for the peelable-triangle fibre.

The next obstruction is finding a neutral modification that creates eligible pairs in a reduced core. This proves an exact isomorphism and automorphism counting law for the reversible part, not that all 3-divisible reduced cores have peelable alternatives or Chan–Pak completeness.
