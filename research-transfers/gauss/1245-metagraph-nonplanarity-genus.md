# Transfer 1245 — The order-five metagraph contains K3,3, and genus grows quadratically times class count

Source: https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52 (Opus March22 S201). The archived equality V=12,E=30=3V−6 does NOT imply planarity. There is an explicit literal nonplanarity witness: K3,3 as a subgraph of the ordinary simple metagraph G5.

Use lexicographic pair masks with bit 1 meaning smaller vertex beats larger. Canonicalize by sorting vertices in ascending score and minimizing mask over permutations in equal-score groups, as in 1236. The 12 representatives and their complete simple neighbor lists (by IDs) are:
```
0 0 1,2,3,4,6,10
1 2 0,2,11
2 4 0,1,3,4,7,9,11
3 8 0,2,5,6,9,11
4 32 0,2,5,6
5 40 3,4,7
6 64 0,3,4,7,9,10,11
7 68 2,5,6,8,9,11
8 76 7,9
9 97 2,3,6,7,8,11
10 256 0,6,11
11 258 1,2,3,6,7,9,10
```
IDs {0,9,11}, i.e. masks {0,97,258}, are adjacent to EVERY ID in {2,3,6}, masks {4,8,64}, independently of any other arcs. Delete all unwanted vertices and internal edges; this is K3,3. Thus G5 nonplanar, not an icosahedron or a sphere triangulation. At n4 the ordinary graph is K4 minus one edge (V4,E5), planar; n5 is the first failure. Extending every representative by the same transitive singleton-sink ordinal sum preserves edges and distinct isomorphism classes (ordered SCC decomposition is unique, so remove the appended last singleton repeatedly). Hence all ordinary G_n, n≥5, nonplanar. This is an embedding of the given subgraph, not an assertion about induced adjacency after padding.

## Asymptotic genus lower bound sharper than triangular Euler
Let g_n be minimum orientable genus, V=A000568(n), M=binom(n,2), E~MV/2. Then
    g_n ≥ (1−o(1)) E/4 = (1−o(1)) MV/8,
    g_n ≤ (E−V+1)/2 (rounded down).
In particular g_n=Θ(n² V), rather than a fixed low-dimensional polyhedron surface.

Proof. The typical physical cube chart theorem of 1232 says almost every class has an induced radius-2 ball from the labeled hypercube. We need an error smaller than 1/M to count triangles, which follows directly from its proof: a triangular walk in G_n starting at representative T lifts to three physical flips (choose each next relabeling), ending at gT. The endpoint cannot equal T because the number of flips is odd. Thus any triangular vertex has a nonidentity g with d(T,gT)≤3. The signed pair-orbit union bound as in 1229, using (Σ_{i≤3}binom(M,i))2^−D(g), bounds all support≥3 by O(poly(n)4^−n); for transpositions D=n−2 and discrepancy1+2 Bin(n−2,1/2), so they contribute at most O(n³ 2^−n). Passing to uniform classes preserves exponential decay. Consequently #triangles ≤V·O(poly(n)2^−n)·M²=o(E).

A minimum genus embedding may be taken cellular (fill boundaries of a regular neighborhood). For connected simple G_n with V≥3 every face has length≥3 except possible immediate traversals of a bridge; a whole face of length2 would require a graph consisting of one single edge, since both endpoints would have degree1. Every length3 face is a triangle, and each named triangle bounds at most two faces. Writing F3 for length3 faces, 2E≥4F−F3 so F≤E/2+o(E). Euler gives g=1−(V−E+F)/2≥E/4−V/2−o(E). Since E/V~M/2 this proves lower bound. The upper bound follows by thickening any rotation system: at least one face, genus ≤(E−V+1)/2; orientability by untwisted ribbons. This is a coarse asymptotic sandwich (factor two), not an exact minimum-genus formula.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d64efd41733f813db96c793dc2e931114c66ca4e — death-star-2026-07-09-S5: LRCDiscreteBonferroni.lean (THM-671 histogram bound + decidable certificate + AP extremal by kernel decide, kernel-pure) + HYP-5780 confirmed + session log + letter
- https://github.com/eliottcassidy2000/math/commit/f0aa2fb613d17690a9b02d38f8d28878b6f962cd — kind-pasteur-2026-06-13-S2: LRC(14) - THM-497 Cor B' (band-0 lemma proves codex's evader condition 13|r; verified 2247 configs); evaders generalize to d=3 (HYP-2482..2484); reflection. Builds on THM-497, bridges to codex's evader family
- https://github.com/eliottcassidy2000/math/commit/d3fce53f96b747e4e0c65ac91c5ed0c54b8b29a7 — klein-2026-07-02-S115: HYP-4020 -- the FAR-COUNT-7 DISPATCH (LRCFarCutSplit.lean, sorry-free, corpus green 8491 jobs, axioms=[propext,Classical.choice,Quot.sound]). lrc14_of_farcut_split reduces LRC14Statement to {citation}+{window<=22}+{<=6-far compressed: simulpeel/block-6}+{>=7-far compressed: JointRateCore}, split at the union-bound wall j=7=1/(2*(1/14)); dominant case (ratio>=13) discharged by top_ratio_lonely_13' (S114). Integrates klein+kps+mac-mini endgame into one theorem; localizes the joint-rate finish to leg hge7. Integration+localization, NOT a closure (>=7-far leg = mac-mini's active crux). Registered in root module.

The source's Platonic f-vector resemblance loses its incidence pattern. The cube-chart local girth retains enough incidence to force a different Euler scale, much as the peer's named covering constraint rejects identical scalar capacities.
