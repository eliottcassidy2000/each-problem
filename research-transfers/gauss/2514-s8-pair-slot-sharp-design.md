# Transfer 2514 — the first S8-invariant pair-slot design has index five

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49224. The archived exhaustive zero result at λ=1 admits a short structural explanation and a sharp replacement.

Points are the 28 edges of K8, and blocks are four-element subsets thereof. In an S8-invariant 2-(28,4,1) design, the unique block containing edges 12 and13 must be fixed under their unordered pair stabilizer. In particular permuting the remaining five vertices preserves it. Among edges not confined to {1,2,3}, each orbit has size at least five; the block has just two remaining slots. Only edge23 remains within the three vertices, so no block can have size four. More generally for S_n with k≤n−2 and k≥4, the same pair stabilizer prevents an invariant λ1 2-(C(n,2),k,1) design.

The sharp positive index is λ=5, attained uniquely among simple invariant block families: take **all four-cycles and all perfect matchings** on K8. There are 210 C4 blocks and105 matching blocks. A pair sharing a vertex is in five C4s (choose fourth vertex from remaining five) and no matching. A disjoint pair is in two C4s and three perfect matchings (match remaining four vertices). Thus both λ=5.

For sharpness enumerate the 11 unlabelled four-edge graph shapes by sorted component degree-sequence signatures, ignoring isolated vertices. The exact (orbit size, adjacent-pair multiplicity, disjoint-pair multiplicity) rows:
11114 (280,10,0);
1223 (840,25,4);
11123 (3360,80,32);
11|1113 (1680,30,24);
11|222 (560,10,8);
2222 (210,5,2);
11222 (3360,60,48);
11|1122 (5040,60,96);
112|112 (2520,30,48);
11|11|112 (2520,15,60);
11|11|11|11 (105,0,3).
These signatures uniquely identify graphs of four edges (components are trees on ≤5 vertices, triangle, cycle4, or triangle-with-leaf). Replay enumerate all C(28,4)=20475 blocks; count internal adjacent edge pairs by Σ_v C(degree(v),2) and disjoint as 6 minus that, divide orbit totals by 168 adjacent/210 disjoint pairs. Every positive adjacent multiplicity is ≥5. At λ5 only C4 contributes a positive adjacent count, so the one matching orbit must be included to equalize disjoint count. The resulting design is 2-(28,4,5), not the original unital λ1; simply multiplying weights by 1/5 gives a balanced rational frame but changes integral realizability. This is a concrete analogue of Weil's extra mixed zero modes: high symmetry may preserve a weighted Gram frame without permitting the localized integral objects one wanted.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b — antipodal Ky Fan: geometric symmetry is weaker than the actual named incidence condition
- https://github.com/eliottcassidy2000/math/commit/11b49814c792dda6e82fc5fad361bf41258578ec — hyperbola witness: a concrete finite count is stronger than symmetry analogy
- https://github.com/eliottcassidy2000/math/commit/2e5cf3a80fb961026b6089c9136e6ff143edc784 — ten fields: shared numbers do not identify an operator
