# Three missing Moore-57 stars: forbidden Latin boundary has a literal cycle conflict graph

2026-12-25. Extends [Fermat's full Gram cycle-multiset decoder](https://github.com/eliottcassidy2000/each-problem/commit/074f6744e61b91e2c9b678423f05131ea758f9bd) and [our sharp 42-trace decoder](https://github.com/eliottcassidy2000/each-problem/commit/d11359aef486ceb572525d6c7eb2653c90108366). Conditional on actual Moore-57, three missing root branches have b=56 leaves each; their three reciprocal contact matchings form 2-regular components of length 3ℓ, ℓ>=2, with sum ℓ=b. That is an actual degree-two cycle structure. This note computes the exact obstruction to extending the complementary triple design, not an obstruction to Moore-57 itself.

## 1. Literal forbidden pair graph

Each old leaf has exactly one neighbor in each missing branch. Record those three neighbors as a triangle (a row of a three-column contact table). For each old branch the b old leaves give a parallel class of b disjoint triangles covering every missing leaf, since cross-branch contacts are matchings. The Moore unique-route identities (equivalently Fermat's Q^tQ formula) say that each pair of missing leaves in different branches appears in exactly one old triangle, except when the pair has a direct missing adjacency or a two-step path via the third missing branch; in these two cases it appears zero times. The pair types are disjoint by girth at least five. Thus the 54 old branches give a resolvable partial transversal design of 54*56 triples, with exactly two forbidden incidences per leaf on each other branch.

Normalize the three missing matchings by relabeling: A_i−B_i, B_i−C_i, C_i−A_(P(i)). For one cycle of permutation P, index i modulo ℓ with P(i)=i+1. On its three shores the forbidden pairs are exactly

    A_i B_i, A_i B_(i-1);
    A_i C_i, A_i C_(i-1);
    B_i C_i, B_i C_(i-1).

There are no forbidden contacts across different ℓ-components. The indices in this formula retain the actual named matching, not just the spectrum.

## 2. Sharp hole-only triangle packing

For ℓ>=3, precisely three forbidden-only triangles are available at each A_i:

    P_i=(A_i,B_i,C_i),
    Q_i=(A_i,B_i,C_(i-1)),
    R_i=(A_i,B_(i-1),C_(i-1)).

The fourth combination A_i,B_(i-1),C_i is not a triangle because i is neither i-1 nor i-2 modulo ℓ (the latter only when ℓ=2). Put a conflict edge between two triangle occurrences when they share a **physical pair edge** (not merely a vertex). Within index i, Q_i conflicts with P_i and R_i, while P_i and R_i have disjoint pair edges. Across different indices precisely P_i and R_(i+1) share B_i C_i. Thus the conflict graph is exactly one cycle C_(3ℓ), in the order ... R_i,Q_i,P_i,R_(i+1),... .

Consequently the maximal edge-disjoint hole-only family has size floor(3ℓ/2). There are 6ℓ forbidden edges and a full packing would need 2ℓ triangles, so the exact local shortage is ceil(ℓ/2). For even ℓ>=4 the optimal packings are the two alternating choices on the conflict cycle; for odd ℓ>=3 there are exactly 3ℓ optimal packings, with one adjacent pair of unused triangle occurrences, then strict alternation.

For ℓ=2, the forbidden graph is K_{2,2,2}; its eight triangles have conflict graph the ordinary three-cube Q_3 on their binary index tuples. Its maximum independent size is 4, realized exactly by the two parity classes. (A size-4 independent set meets every edge of the cubic cube, hence its complement is independent and the connected cube's bipartition is unique.) In particular the graph is fully triangle-decomposable for this component **but not resolvable into two parallel classes of triples**. Any maximal packing is a parity class; a pair of triangles with disjoint vertices would have complementary binary addresses, of opposite parity, which cannot both belong to the packing.

## 3. Consequences for the three-star completion interface

For the full forbidden graph define D= sum_(ℓ>=3) ceil(ℓ/2) over its normalized cycle multiset with multiplicity. The sharp maximum of mutually edge-disjoint forbidden triangles is 112−D, by summing the independent-component results. The graph is triangle-decomposable iff every component has length six. EVEN in that case no triangle decomposition can be resolved into two parallel classes: in each isolated K_{2,2,2} a round would need two vertex-disjoint triangles, impossible within either parity packing.

Thus adjoining two more parallel classes to the 54 original ones, without modifying any old triple or its class, is impossible for every permitted three-star cycle type. More generally, a nonresolvable full Latin square preserving every existing old triple is possible using exactly the two missing incidences per pair iff all cycles have length six; the two parity choices in each component supply an explicit completion in this special case (not a completion of Moore-57).

If one is allowed to remove t existing old triples (keeping all others fixed) before seeking an arbitrary full transversal design, a lower bound is t>=ceil(D/2). There are 112+t new triples to insert, at most 112−D can use only originally forbidden edges; each of the others uses at least one of the 3t pair edges freed by removal. Thus D+t<=3t. This is a necessary local trade budget, not asserted sharp. A single 168-cycle (ℓ=56) has D=28, so at least 14 old triples have to change. If every ℓ=2, D=0 but there is still the separate parallel-class obstruction.

Crucially none of these Latin boundary completion properties is a required axiom of Moore-57: the actual full graph supplies the missing direct/two-step pairs by graph routes, not by triples of the hypothetical extra Latin rounds. Therefore the result rules out the tempting immediate resolvable-extension strategy, not a Moore graph. It supplies a cycle-type-dependent repair tariff readable from the 42 observed traces without reconstructing individual old rows.

## Actual archive roots and peer connection

- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) distinguishes the five/six-site threshold for cycle packing. Here the six-site hole component has a completely different conflict object from the longer degree-two cycle.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) uses two vertex-disjoint triangles on six names; the parity packing lacks exactly that pair, even though all physical pair edges are covered.
- [Obstruction carrier / named-contact atlas](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) cautions that a scalar quotient may forget the physical contact. The conflict edge must name an actual pair, not just its endpoint-count signature.
- Fermat's cycle decoder identifies the normalized components from the Gram spectrum. The new exact map sends that same multiset to triangle-packing shortages and resolution behavior, without asserting that the multiset suffices for the actual Moore row split.

Next: find a condition from the old-to-old Moore unique-route equations that forces a resolvable boundary or budgets the allowed old-row trades. No unrestricted proof or disproof.
