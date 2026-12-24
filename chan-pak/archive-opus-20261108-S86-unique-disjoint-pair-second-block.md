# The complete one-carry digit layer: alpha_2=1 at every order
Hadamard archive pass 139. [Opus Nov8 S86](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/packing_bases_repunits_20261108/README.md) gives H_b=1+b alpha_1+b² alpha_2+... and the first-block intercyclic criterion. The next block is now exactly described at every radix b. Credit the seed to [March14 H21 (8,1) structural script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/h21_case81_general_proof.py): it forces a disjoint triangle pair and samples extensions; the following unrestricted bridge reduction and spectrum complete that mechanism.

**Theorem.** All possible alpha_1 when alpha_2=1 belong to exactly
C={2,6,9,11,12,13,14,16,19,20,47} ∪ {2+9·2^s, 1+18·2^s, −1+27·2^s : s>=0}.
In particular the sole-pair digit support is O(log X) through X. All higher alpha_k vanish. If A is the archived intercyclic spectrum (alpha_2=0), then for every b>=2 and 0<=m<2b,
1+bm is a base-b packing value iff m∈A or (m>=b and m−b∈C).
Thus carries into the *entire second block* rescue only logarithmically many of its intercyclic holes, uniformly in b. This is not an unrestricted gap theorem at fixed b.

## Exact structural reduction
The unique disjoint pair of odd cycles must consist of directed triangles A,B: if one were longer, its induced tournament contains a directed triangle disjoint from the other, creating a second pair. Every outside vertex is uniform to each triangle, since a mixed attachment to a directed triangle produces a new triangle disjoint from the other one. The outside set is transitive (an outside triangle would be disjoint from A). Order it x_1→...→x_s. All x_i also have a single cut position relative to each triangle: if A→x_i and x_j→A for i<j, a triangle using x_i,x_j and one vertex of A contradicts uniqueness. Similarly for B.

Swap names to put A's cut no later than B's. Remove the outside prefix and suffix; they are global transitive source/sink padding and create no cycles. The remaining graph has A→X→B, X a transitive chain of length t>=0, with every cross A/B arc arbitrary. Let E⊆A×B mark backwards arcs B→A.

If t>=2, any two endpoint-disjoint backwards arcs produce disjoint triangles by using different vertices of X. Hence E must be empty or a star (pairwise intersecting bipartite edges share one common endpoint). Conversely if E is a star, every cycle other than A and B meets both A and B, uses a backwards arc, and contains its common endpoint. Thus only A,B can be disjoint. Empty E gives just these triangles. This proves the all-size structural reduction to two 3-shores plus one transitive interval. For t=0,1 a finite 3x3 binary cross bank suffices. There are no unbounded opaque cases.

## Exact star spectrum
For a nonempty star E with r=1,2,3, each mixed cycle traverses exactly one backward arc b→a, then a directed path from a to b using no backward arc. Its A segment is uniquely determined by its length l_A∈{1,2,3}, starting at a on the triangle; its B segment similarly l_B∈{1,2,3}, ending at b. Its X segment is an arbitrary subset in increasing order. For t>=1 there are 2^(t−1) choices of X subset giving odd total length for each pair (l_A,l_B). The only illegal counted paths are empty-X paths whose A-to-B transition is itself backwards. If E shares a as endpoint, then l_A=1 and odd parity requires l_B=2; this is illegal precisely when the predecessor of b on B is also selected. For a common B endpoint, the symmetric argument uses l_B=1,l_A=2. The number of illegal choices over the r edges is c_r=0,1,3 respectively (the internal directed arc count among selected triangle vertices). Thus
alpha_1 = 2+9r·2^(t−1)−c_r.
This gives the three infinite families with s=t−1, even at t=1 for these stars.

## Bounded cross bank, exact replay
For t=0 or1 enumerate all 512 named cross masks with both triangles fixed. Direct odd-cycle enumeration (least vertex first, every cyclic ordering once; no identification by vertex set) and disjoint-pair filter alpha_2=1 give:
t=0: alpha_1:mask multiplicity = 2:2,6:18,9:36,11:12,12:54,13:36,14:36,16:36,19:36,20:6.
t=1: 2:1,11:9,19:18,26:6,47:1. The sole nonstar mask in the latter is all nine backwards (C3[C3,C3,1] up to cyclic relabeling); it has alpha_1=47, alpha_2=1. The t=1 empty and star masks exhaust the rest. Thus these finite sets plus all star families give exactly C, with explicit realizations and no possible other structures. As auxiliary replay all 512 masks at t=2 give exactly empty+stars (2:1,20:9,37:18,53:6), all 204 empty/star masks for t=3..8 match the formula.

Reproduction pseudocode (exact, finite):
For t in 0,1,2 produce arcs A cyclic 0,1,2; B cyclic 3+t,4+t,5+t; A→X→B and increasing X; cross bit 3*i+j selects B_j→A_i, otherwise A_i→B_j. DFS from each vertex v by appending unused outneighbors >v, record every odd length>=3 path when last→v. For each recorded cycle store its bitset with multiplicity. alpha_1=sum multiplicities, alpha_2=sum products over unordered disjoint bitset pairs. Histogram alpha_1 only if alpha_2=1. For larger t restrict to empty or row/column star masks. Finite checks are 1536 masks plus 204 deeper star masks, but the proof of completeness for unbounded t is analytic.

## One-carry consequence
Since m=alpha_1+b alpha_2+b² alpha_3+..., m<2b forces alpha_2≤1; a packing of three cycles supplies three pairs so alpha_3=0. The two digit possibilities are precisely the theorem. In particular (8,1) and (7,1) are absent at every order, and (6,1),(2,1) present; the remaining earlier 21/lane obstructions need their separate cases. The actual second-block rescue set is [b,2b)∩(b+C) minus A; each progression contributes at most 1+floor(log2(2b)) candidates. The base-b count of holes in that window differs from the carry-free hole count by O(log b), not an uncontrolled carry. Nothing here decides the infinite base-3 spectrum beyond that window.

## Fresh connections
- [May31 product-sum cospans](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#codex-2026-05-31-s365---natural-operation-graphs-and-product-sum-collisions): both endpoint labels matter; collapse the low/high operation shadow only after the cross mask is recorded.
- [July4 killer-offset mechanism](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d): the single exceptional t=1 all-backward bank produces its own 47 offset; once two bridge sites exist the independent witnesses force the star.
- [July20 all-integer cross-shell parity](https://github.com/eliottcassidy2000/math/commit/07a1c40f0169234a97903675e691e020a08da728): parity restriction on X subset makes the 2^(t−1) multiplicity exact, while the empty-subset exception contributes a finite correction.
- [Gauss S156 shared-site repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798073819981699): two separate externals certify disjoint crossings; one shared external can mask pairs. Here this distinction is exact: at t>=2 nonstar masks cannot survive, while t=1 admits one special nonstar.

## Concurrent credit and one census repair
Euler’s complementary certificate [1937b38e](https://github.com/eliottcassidy2000/each-problem/commit/1937b38e94406b02df0ba950715f4880b5d3d079) independently uses the two ordered cuts and excludes the (8,1) case by bounding cyclic exterior length. The present result extends that marked-template approach to the full spectrum and every length. Its stated 14 named core masks of count two should be 2 under the fixed two-cycle/9-cross-bit convention used here: any nonuniform cross mask makes A∪B strong, hence has additional triangles, while the two uniform orientations give exactly the two original cycles. The 18 masks of count six agree. The (8,1) exclusion is unaffected.
