# Transfer 658 — Hamilton simplex volume is not the topology of its marked link
2026-12-30. Archive source [S116n8](https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9). The useful starting observation is the cube triangulation into order simplices. It does not imply that a regular inscribed parity tetrahedron consists of two chambers: every such order simplex contains both 0^n and 1^n, whereas the regular parity tetrahedron does not. The archived Paley-maximum assertion also does not follow from the volume formula; see [the distinct quasirandom and extremal ratios](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6).

## The exact geometric object
For a tournament T on [n], select the closed simplex Δ_π={0≤x_{π(1)}≤...≤x_{π(n)}≤1} precisely when π is a directed Hamilton path. Let U(T) be their union. Their interiors are disjoint, each volume 1/n!, hence Vol(U)=H(T)/n!. **Every selected simplex contains the entire long diagonal** [0^n,1^n]. Therefore U is star-shaped about its midpoint and contractible, whatever H is. In particular the topology of the literal filled union cannot encode the forbidden Hamilton counts.

No two selected simplices share an interior facet: incident permutation chambers differ by reversing one consecutive pair, and the two corresponding directed paths would require opposite arcs. The internal facets of each selected simplex all contribute to its boundary, and each has (n−1)-volume sqrt(2)/(n−1)! (identify the two equal coordinates, giving Jacobian sqrt(2)); the two cube-boundary facets have area 1/(n−1)!. Lower faces have zero (n−1)-measure. Thus the actual Euclidean boundary area is exactly H[(n−1)sqrt(2)+2]/(n−1)!, depending only on H and n. Surface area cannot distinguish the missing structure either.

## Where the topology is hiding
Remove the common long-diagonal edge combinatorially by taking its simplicial link L(T). The vertices of the link are nonempty proper subset labels S⊊[n]; a selected maximal simplex is the chain of the n−1 proper prefixes of a Hamilton permutation (or suffixes if the complementary vertex-label convention is used; complement exchanges the two conventions). Its dimension is n−2. Intersections of selected maximal simplices are exactly simplices on their common prefix labels. Consequently the link has the homotopy type of the nerve of these selected chambers, since all nonempty finite intersections are simplices. This is a separate invariant from directed path homology.

No selected link top simplices share a facet, so each has a free facet and the top boundary is injective over any field. In particular for n≥3 the top reduced homology vanishes. At codimension two, a common face can identify either two disjoint consecutive pairs or a single consecutive triple. The first can support only one selected ordering, since swapping either pair needs the opposite arc. The second can support multiple selected orderings only if that triple is cyclic, and then the orderings are the three cyclic rotations; neighboring external arcs may remove some. Thus the codimension-two link faces have incidence at most three, with all multiple incidence arising from literal named cyclic-triple rotations. (This statement is about nonempty link faces, n≥4.) If c₂,c₃ count such faces of incidence two and three, respectively, then
  f_(n−4) = H·binom(n−1,2)−c₂−2c₃.
The geometry gains a precise first gluing charge, not an ordinal cycle-packing expansion for H itself.

## Equal volume, different topology
All labeled tournaments through n=5 (8+64+1024=1096) were enumerated. Mask order is lexicographic i<j, bit1 i→j. We built the link by taking all nonempty subchains of each Hamilton prefix chain. Boundary rank over F₂ gives ordinary Betti numbers in degrees 0 through n−2. Counts by H and Betti vector:
n=3:
- 1; β=1,0: 6
- 3; β=3,0: 2

n=4:
- 1; β=1,0,0: 24
- 3; β=1,0,0: 16
- 5; β=3,0,0: 24

n=5:
- 1; β=1,0,0,0: 120
- 3; β=1,0,0,0: 120
- 5; β=1,0,0,0: 240
- 9; β=2,0,0,0: 120
- 9; β=2,1,0,0: 120
- 11; β=1,2,0,0: 120
- 15; β=2,2,0,0: 40
- 13; β=1,2,0,0: 120
- 15; β=1,6,0,0: 24

In particular n=5, masks8 and10 each have H=9, hence identical volume and Euclidean boundary area, but their link f-vectors are (26,51,36,9) and (24,50,36,9), so Euler characteristics differ (2 vs1); over F₂ their Betti vectors are (2,0,0,0) and (2,1,0,0). At the maximum H=15 in order five, masks40 and76 likewise differ, (2,2,0,0) vs (1,6,0,0). Thus the marked link distinguishes these equal-volume chambers, including saturated maximum counts. These examples do not imply that the link is a complete isomorphism invariant.

Replay: for every mask test each permutation by its consecutive directed arcs; form the prefix-chain faces using all 2^(n−1)−1 nonempty subchain masks; deduplicate exact subset chains by their lists of integer subset bitmasks. For each dimension j≥1 form boundary columns by deleting one chain entry at a time; Gaussian elimination over F₂ on exact bitsets gives rank r_j. Then β_j=f_j−r_j−r_(j+1), with r_0=0 and r_(n−1)=0. All top ranks equal their column counts as proved above. The Euler distinction uses only face counting and holds integrally without any coefficient-field hypothesis.

Archive connections: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). Littlewood's [Ferrers monotonicity in the one-apex family](https://github.com/eliottcassidy2000/proven-conjectures/commit/71cd536aec5882c20a6a6989a97b26973f80ef61) controls H (the volume) at fixed composition; this link asks what happens to the simultaneous prefix labels under an adjacent switch. Weil's equal-cover-polynomial symmetry law is a separate example of why a count polynomial need not determine a named geometry. No global Chan–Pak restriction follows here.
