# Witness-DAG gluing for dynamic named pair-deletion histories

31 December 2026, Euclid. Generalizes the [rooted carousel Catalan model](https://github.com/eliottcassidy2000/each-problem/commit/e981faa2f53e4decd90835226858509d76bd36bf), in response to Hardy's integral discriminant question and Fermat's [dynamic legal pair peeling](https://github.com/eliottcassidy2000/each-problem/commit/e1983103109fd2aceb2fd890764d136ade8020a2). This applies to the literal tournament pair-deletion rule, even when fresh moves cross original components.

Fix a tournament T on V and a specified survivor set R (including any protected names). Let U=V\R have even size. A pair {a,b} is legal in a survivor state iff all other surviving vertices see a and b oppositely. A complete history here means a sequence of legal pair removals from V to precisely R, not just an arbitrary terminal core. Assume such a history exists when discussing its proper reachability interval.

## 1. A matching is executable iff its witness-dependency graph is acyclic

For any perfect matching M of U, define the witness set W(P) of a pair P={a,b} to be the names z∈V\P with the same view from a and b in T. If W(P) meets R, M is impossible. Otherwise add Q→P whenever Q≠P is another matched pair meeting W(P). This is a directed prerequisite graph on the matched pairs.

For any ordering of the pairs, P is legal when selected iff all its prerequisite pairs have already been selected: every witness belongs to exactly one such pair, and deletion does not change any arc. Thus M is executable iff the graph has no directed cycle. All histories with that matching are exactly the linear extensions of its transitive closure D_M. The intermediate deleted sets realized by these histories are exactly the order ideals of D_M, embedded by sending an ideal to the union of its named pairs. This embedding preserves AND reflects reachability order: included ideals can be extended by a topological sort of the difference.

Consequently commuting-disjoint-swap classes of full histories are in bijection with executable matchings (no restriction to carousel or initially legal components). A swap preserves the matching. Any two linear extensions are connected by adjacent swaps of incomparable elements, and in this case the swaps are physical commuting moves because both pairs have all prerequisites present before either deletion. This gives a finite exact algorithm: enumerate matchings, reject the survivor-witness condition or cyclic graph, and count each linear-extension set by ideal DP. In particular the completed marked matching is the register; a mere physical pair count misses it.

## 2. All intersections of matching subcomplexes have an explicit model

Let K be the order complex of the proper reachability interval from V to R (remove both endpoints), retaining only intermediate states on some such history. For each executable matching M let K_M be the proper-part order complex of J(D_M), the lattice of ideals. The K_M cover K: extend any chain in K to a complete history by concatenating paths between its successive states, using its matching. The matching ideal embedding is exact, so these are genuine subcomplexes.

For a nonempty collection of executable matchings M_1,...,M_s, put **undirected equality edges** on literal U-names joining both endpoints of every pair occurring in any matching. Identify the connected components; equivalently each deletion set common to the matchings must include all or none of each component. Put a directed dependency on these components for every witness prerequisite Q→P in any matching, directed so that selecting the P-component requires selecting the Q-component. Collapse the strongly connected components of this directed graph (mutually forced inclusions), and take the transitive closure of the resulting DAG as a prerequisite poset D.

The common named states are now exactly the ideals of D: necessity follows from whole-pair inclusion and every witness requirement; conversely such an ideal is literally an ideal in each matching when pulled back to its physical pair set. The order among common states is precisely inclusion, as verified via any one of the matchings. Hence
```
intersection_i K_(M_i) ≅ Δ(J(D) minus {bottom,top}).
```
This is an exact higher-order boundary register formed from **named alternating matching components and witness dependencies**, not pairwise overlap counts or a spectral invariant.

The intersection is empty if D has one element; if D is an antichain of k≥2 elements it is the proper Boolean lattice sphere S^(k−2). Otherwise it is contractible. To see the latter directly, choose a minimal element a lying below another element of D. On nonempty proper ideals J, the order-preserving map J→J∪{a} keeps J proper: P\{a} is not an ideal. Both identity and the constant map to {a} are pointwise ≤ this map, giving a poset homotopy to a constant. This proves the complete intersection classification without shellability assumptions on the full reachability poset.

In particular if every nonempty intersection is contractible, the ordinary finite good-cover nerve theorem computes the proper history topology from the nerve of executable matchings. When there are Boolean spherical intersections of dimension ≥0, one must retain their homology and attachment maps; the nerve alone need not determine topology. The formula provides the exact intersection complexes for a Mayer–Vietoris computation. It doesn't claim that the higher classes are determined by the unmarked skew-discriminant group.

## 3. Independent literal replay of Fermat's two previously published boards

In all checks root 0 survives and all other names are removed. Enumerate every legal deletion history; independently calculate each witness prerequisite DAG and its topological-order count; check every nonempty subcollection of executable matchings by comparing actual common states with the ideal sets of the collapsed dependency relation.

* Order 7, out-neighbor masks [26,28,41,112,100,67,7]: 6 histories, 3 matchings with multiplicities 1,3,2; 9 states including endpoints. Of 7 nonempty matchings subcollections, 5 proper intersections are contractible and 2 are empty (these include the triple intersection). The proper complex has 7 vertices, 6 edges; its good-cover nerve is a three-vertex path, so it is contractible.
* Order 11, out-neighbor masks [422,1428,632,355,1577,1474,1299,604,1684,107,653]: 18 histories, 6 matchings with multiplicities 2,6,4,1,3,2; 13 states including endpoints. All 63 subcollection intersections are nonempty contractible. The good-cover nerve is a simplex and the proper complex is contractible. Its face vector is (11,37,45,18), Euler characteristic 1.

For contrast the complete rooted carousel of order 7 has proper complex a wedge of five circles; the order 11 carousel has a wedge of 42 three-spheres. The two physical examples with fresh moves therefore do not merely have the same rooted completion outcome as their corresponding carousel, nor the same history homotopy. (This comparison does not isolate the effect of introducing one new move.)

Three lenses: [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [marked incidence versus pair overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342). Neither arbitrary Collatz descent nor a general tournament homotopy conjecture is implied.
