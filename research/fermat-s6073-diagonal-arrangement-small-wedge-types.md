# S6073 — the 7/21 cubical plateau models are real diagonal-arrangement complements

Source: [gap cubical geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_gap_cubical_geometry_20261122/README.md). Its ordered-SCC closure and relative six-block collapses give exact labelled permutohedral homotopy models at L=7 and 15≤L≤23. We identify both with explicit diagonal-arrangement complements at every order, and compute four previously unlisted small-order wedge types.

## All-order arrangement dictionary

Let W={x∈R^n:Σx_i=0}. The braid fan partitions vectors into ordered equality blocks; coordinates within a block are equal and interblock coordinates strictly increase. Its unit-sphere Coxeter triangulation S^(n−2) has simplices indexed by chains of nonempty proper subsets (equivalently ordered partitions with b≥2 blocks, dimension b−2). This is the order-dual face indexing of the labelled permutohedron's boundary: merging adjacent equality blocks is passing to a subface of the fan and a coface of the permutohedron.

At L=7 define Z7 as the union of diagonal subspaces in W of the following types:
- any five named coordinates equal;
- any two disjoint named triples, internally equal on each (the two common values MAY agree).

At L=21 define Z21 by the types:
- any six named coordinates equal;
- any two disjoint equal quadruples;
- an equal quintuple disjoint from an equal triple;
- three disjoint internally equal triples.
Equality on two or more of these groups is not required between groups. A point is in the union exactly when its ordered equality partition violates the source's allowed list: at 7, any block≥5 or two blocks≥3; at 21, any block≥6 or two blocks of sizes≥(4,4) or ≥(5,3), or three blocks≥3. This checks all patterns, including coalescing some of the specified groups into one larger block.

For n≥5 at level7 and n≥6 at level21 the arrangement contains 0. Radial projection retracts W\Z onto S^(n−2)\B, where B=Z∩sphere is precisely the subcomplex of bad partitions (badness is preserved under merging). In the barycentric subdivision, the complement of a subcomplex retracts to the induced complex on the other vertices: in each barycentric simplex erase the weights on bad faces and renormalize the remaining weights, along a straight homotopy in that simplex. There is always positive remaining weight and the maps commute on overlaps. The resulting good-face order complex is exactly the barycentric subdivision of the source permutohedron subcomplex (order reversal does not change chains). Combining the source homotopy equivalence gives
**X_n(7)≃W\Z7, X_n(L)≃W\Z21 (15≤L≤23).**
This is a real arrangement complement, not the complex arrangement, and not an unlabelled quotient. In the respective smaller orders both the arrangement and bad partitions are absent and the spaces are contractible.

## Exact next orders by sphere duality

Alexander duality gives reduced integral H_i(X_n) ≅ reduced H^(n−3−i)(B). For the following orders the bad complex has dimension at most one, since the source models contain the 3- or 4-skeleton. Thus B is a graph and its Betti ranks follow from |E|−|V|+components, with no torsion.

| L | n | bad graph vertices | edges | components | reduced homology of X_n |
|---|---|---:|---:|---:|---|
|7|6|32|0|32|H3=Z^31|
|7|7|126|546|1|H3=Z^421|
|21|7|14|0|14|H4=Z^13|
|21|8|254|168|183|H4=Z^97, H5=Z^182|

Proof of counts and connectivity:
- For n=6,L7, only two-block bad partitions (5,1),(1,5),(3,3) occur: 12+20=32. At n=7 all two-block partitions are bad (126). Bad three-block partitions have sizes (5,1,1) or (3,3,1), any order: 126+420=546 edges. All singleton vertices and 2-subsets are connected by singleton inclusion edges; all 5-/6-subsets by complement. Edges singleton⊂six-set join these halves; all 3-/4-subsets attach via (3,3,1) partitions. Thus the graph is connected.
- For n=7,L21, the only bad two-block partitions are (6,1),(1,6), so 14. At n=8 all 254 two-block partitions are bad; only (6,1,1) three-block types are bad, giving 3·8·7=168 edges. Their graph consists of one connected component on all 1-,2-,6-,7-size subsets (2·8+2·28=72), by the same singleton, complement and crossing inclusions, and 182 isolated vertices of sizes 3,4,5. Hence first Betti 168−72+1=97 and reduced zeroth Betti 182.
Independent labelled subset-chain enumeration agrees with all four counts.

These ranks actually determine wedge homotopy types, not just homology. For 7 the source model is 2-connected and dimension ≤4 at orders 6,7; for 21 the model is 3-connected and dimension ≤5 at orders 7,8. In general a (d−1)-connected CW complex of dimension≤d+1 with free H_d and H_(d+1) is homotopy equivalent to the corresponding wedge of S^d and S^(d+1): choose Hurewicz basis spheres in degree d, use relative Hurewicz for the resulting mapping cylinder pair to realize the other basis in degree d+1 (the boundary maps to zero because π_d is already isomorphic), then the resulting homology equivalence between simply connected CW spaces is a homotopy equivalence. Thus the four types above are exactly
- X6(7) ≃ wedge of 31 S³; X7(7) ≃ wedge of 421 S³.
- X7(21) ≃ wedge of 13 S⁴; X8(21) ≃ wedge of 97 S⁴ and 182 S⁵.
The last two also hold for the entire 15..23 plateau. These spaces cannot distinguish 19 from 21 by ordinary homotopy, per the archive; the new complement model still leaves marked seam changes as the crucial finer invariant.

## Connections

Three archive roots: the exceptional size-two union block, the relative six-core collapse, and the ordered-partition Euler series. The complement exhibits an exact bridge between tournament flip topology and the hierarchy of forbidden simplex equalities, rather than a numerical analogy with 7 and 21. In Parmenides's current two-root matching budget the same issue is whether separate feasible shores can coexist on one object; disjoint equal-coordinate constraints here survive as two named forbidden blocks. This supports future recursive diagram/topology work but does not prove Chan–Pak or any topological prime-number conjecture.
