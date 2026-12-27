# Pass 1100 — The anti-diagonal tiling bank is a disconnected union of Ferrers lattices

Source [Kind-Pasteur March 22 S20bs](https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b), index 836/raw 837. The source confirms 1+2^(n−2) base-path tilings for the anti-diagonal neighbor of the transitive tournament at n≥4, but the general formula is **H(T)/|Aut(T)|**, not H(T). Indeed choose each Hamilton path as a labeling in order on a fixed standard path; two choices give the same labeled tiling iff related by an automorphism. The group acts freely on ordered paths. This explains the triangle example where the count is one, not three. For a single reversed arc of range d≥2 the nontrivial strong component is rigid, because its outdegree classes have sizes at most two and a tournament automorphism group is odd. The remaining ordered singleton components cannot be permuted, so the formula H=1+2^d does give exactly the tiling multiplicity. The source's SC means self-converse, not strong connectivity. A single flipped long arc gives a self-converse class precisely when the reversed core is centered among the outside singletons (the converse reverses the ordered strong-component chain), including the whole-board anti-diagonal.

The new result describes the **actual Hamming geometry** of the complete tiling bank, rather than its cardinality or distance to a single reference path.

## 1. Named decomposition

Work on the d+2 vertex core, d≥2, in increasing order with sole reversed arc (d+1)→0. All Hamilton paths are the increasing path, plus
```
A in increasing order, d+1, 0, B in increasing order
```
where A⊂{1,…,d} and B is its complement. Indeed a path not using the reversed arc must increase throughout; if it uses it, the two increasing runs have the displayed form. There are 1+2^d choices and no automorphism identifications by the rigidity argument. Transitive singleton padding outside the core forces the same prefix/suffix in every path, so embeds this tiling bank isometrically into the larger staircase.

Use **1-based path positions** and record backwards comparison bits as the tiling; immediate base-path arcs are always forward. Let a=|A|, b=d−a. In a fixed-a slice:
- mandatory backwards scaffold M_a={(i,a+2):1≤i≤a} ∪ {(a+1,j):a+3≤j≤d+2}; cardinality d;
- optional rectangle A×B with 1 iff A_i>B_j in original increasing label order;
- all other entries are zero.

The optional bits are nondecreasing down columns, nonincreasing along rows: exactly all Ferrers diagrams in an a×b rectangle. The binary interleaving word of the two ordered subsets is the unique boundary of such a diagram. Thus the slice contains binom(d,a) tilings, and is an isometric median graph in the coordinate cube. Its Hamming-one edges are exactly the addition/removal of one Ferrers cell (equivalently adjacent unequal bits swapped in the interleaving word). The majority of any three cell ideals is an ideal, so this also proves the median assertion directly. The ordinary Hamming/geodesic metric within a slice is symmetric difference area: remove maximal cells to the intersection, then add minimal cells to the other shape.

## 2. Sharp distance between slices

For 0≤a<c≤d, let δ(a,c) be the minimum Hamming distance of any tiling in slice a to any tiling in slice c. Then
```
δ(a,c)= d−1    if c=a+1,
δ(a,c)= 2d−2   if c≥a+2.
```
The increasing-path tiling has minimum distance d−1 to the union of these slices.

Proof. For consecutive a,c, the a mandatory pairs (i,a+2) in M_a are forced zero in slice c (these point to its large endpoint); and the d−c mandatory pairs (c+1,j) in M_c are forced zero in slice a (these leave its small endpoint). That gives d−1 compulsory differences. Both full Ferrers rectangles attain equality: their optional common rectangles coincide, and the other cross rectangles agree with the counterpart scaffold.

Now let t=c−a≥2. The following compulsory differences occupy disjoint coordinates:
- a entries of old column a+2 and t−1 entries of old row a+1 (columns a+3,…,c+1) are zero in slice c;
- t−1 entries of new column c+2 (rows a+2,…,c) and d−c entries of new row c+1 are zero in slice a.
Together this is d+t−2 differences. There are two additional disjoint costs from monotonicity. For each i≤a, the old optional row over columns a+3,…,c+2 is a prefix of ones, but the target has t−1 zeros then the mandatory one at c+2. It costs at least one difference. For each j≥c+3, the new optional column over rows a+1,…,c is a suffix of ones, but the old values are one at a+1 then t−1 zeros. This costs at least one difference too. Total ≥d+t−2+a+d−c=2d−2. Both **empty** Ferrers rectangles attain equality: their scaffolds each have size d and share just the pair (a+1,c+2).

The increasing-path tiling has exactly one nonzero bit at (1,d+2). All other tilings have at least d nonzero bits, so distance at least d−1, attained in a=0 or a=d (the corresponding scaffold includes the anti-diagonal). Hence this assertion does not require comparing inversion counts after forgetting actual positions.

## 3. Connected components, topology of one-bit moves, and full affine rank

For d≥3 all inter-slice distances and distances from the increasing-path tiling are ≥2. Therefore the complete induced Hamming-one graph is a disjoint union of d+1 Ferrers order-ideal graphs plus the isolated increasing-path tiling:
```
number of components = d+2
component sizes 1 (increasing), binom(d,0),…,binom(d,d).
total Hamming-one edges = (d−1) 2^(d−2).
```
Indeed within the a-slice there are (d−1)binom(d−2,a−1) unordered adjacent swaps, and sum over a. This is stronger than counting tilings: moving one physical chord **while staying in the same isomorphism class with the fixed base path** cannot move the pivot position across slices. Yet each slice is an isometric median graph, and its coordinates span an a(d−a)-dimensional subcube affinely.

Remarkably, the disconnected complete bank still affinely spans the **entire d(d+1)/2-dimensional core tiling cube**, over the reals and over F₂. Every tile coordinate (i,j) with j−i≥3 belongs to at least one optional rectangle: choose a=i if i≤j−3, or any a between i and j−3. For each such cell there are two order ideals differing in just that cell, so their difference supplies its unit coordinate. Quotient out all these long-chord directions. The remaining distance-two coordinates (i,i+2), i=1,…,d, see the increasing-path tiling as zero and the scaffold at a as e_a+e_(a+1), omitting out-of-range terms. In order from a=0, these vectors recursively span every e_i, over either field. The affine rank is full despite d+2 components. This is a concrete obstruction to equating information rank with one-flip connectivity.

Exception d=2 (four-site core): five tilings form a four-cycle with a pendant leaf (not a pentagon). d=1 (three-cycle) the group has order3, so there is one tiling. The d≥3 theorem includes exactly the source's anti-diagonal length≥3 ladder and all centered blue neighbors with such ranges. No statement is made about the graph allowing intermediate tilings of different isomorphism classes.

## 4. Exact finite replay

For d=2,…,11 build all 2^d non-increasing-path tilings by literal relabeling along their named Hamilton paths, plus the increasing-path tiling. Use a BigInt arc bit mask; reverse all inversion bits except the reversed original endpoint pair is toggled once again to account for its actual orientation. Pairwise Hamming distances are popcounts of XOR. Check minimum between each pair of slices, minimum from the increasing path, and one-bit edge formula. 2,798,246 pair/distance calculations, no duplicates for d≥2 and all checks passed. At d=2 masks in lexicographic all-pair coordinates are 4 (increasing) and 6,18,22,20 (subset order 0,1,2,3); edges 4--6--22--20--4 and 18--22. At d=3 the two nontrivial slices are three-vertex paths; all three other vertices are isolated.

Archive lenses:
- [Pascal tiling cuts](https://github.com/eliottcassidy2000/math/blob/4eb8d1118a4572b533f720a54b743165963ab230/research/chan-pak-pascal-tiling-cuts.md) gives the one-apex Ferrers dictionary and a separate Rule-90 obstruction; the pivot-Hamming distance and full affine rank above are different results.
- [Hardy's multi-apex shared Ferrers toll](https://github.com/eliottcassidy2000/math/blob/4eb8d1118a4572b533f720a54b743165963ab230/research/hardy/2026-12-22-multi-apex-metagraph-shared-fas-ferrers-toll.md) distinguishes endpoint Hamming from legal move costs.
- [Rooted Ferrers tournament integral homology](https://github.com/eliottcassidy2000/math/blob/4eb8d1118a4572b533f720a54b743165963ab230/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md) shows another exact Ferrers component condition but in a different complex; no homology implication follows here.
- [Lagrange's named-deck component theorem](https://github.com/eliottcassidy2000/math/blob/4eb8d1118a4572b533f720a54b743165963ab230/research/tournament-triangle-deck-hamilton-deck-exact-components.md) concerns preserving named triangle/H decks. Our graph preserves only ordinary isomorphism class under a pinned base-path chart, which is a different fiber.

The new square/median geometry and distance fence provide a named analogue to the Zeckendorf/Ferrers and tournament metagraph themes, not a proof of unrestricted Chan–Pak or a universal relation between rank and edit connectivity. Next: compute the full inter-slice distance **enumerator**, rather than just the closest distance, using the coupled Ferrers boundaries.
