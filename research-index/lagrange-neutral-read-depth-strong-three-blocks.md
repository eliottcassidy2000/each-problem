# Linear neutral-read depth in linearly vertex-connected tournaments

An arc is neutral when reversing it preserves the isomorphism class. The neutral graph has these arcs as undirected edges. For a uniformly relabeled tournament, a joint read for a specified set of k pairs is the probability they are all neutral.

Let C(x,y,z) be the cyclic join of three transitive tournaments with x,y,z≥2. Its neutral graph is exactly P_x + P_y + P_z, where P_l is a path on l vertices. Its vertex connectivity is min(x,y,z). Hence for a,t≥2 the pair
```
C(a,a+2,t)    versus    C(a+1,a+1,t)
```
has the same order N=2a+2+t and matches every joint read through order a, but the named (a+1)-edge path separates the two. With t=2 this reaches depth N/2−1 (nearest integer at a fixed even N); with t=a, it gives depth (N+1)/3 and connectivity (N−2)/3. This extends the [ordinal-join collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798564317953079) to strong and linearly connected tournaments.

## Exact neutral graph

An adjacent pair inside a block can be swapped and reverses exactly its common arc. Nonadjacent pairs inside a block have scores differing by at least two. Reversing an arc from tail of score d to head of score e replaces these scores by d−1,e+1; the multiset survives only when d=e+1.

Consider now a cross arc. Every cross arc before the flip belongs to at least two directed triangles, because the opposite block has at least two vertices. Reversing one arc destroys at least two triangles. If no triangles are created, the triangle count changes. Otherwise each new triangle has two vertices in one transitive block, since a transversal triangle through the reversed arc becomes transitive. Its internal arc previously lay on no directed triangle anywhere. Every other cross arc loses at most one triangle, since any triangle containing two specified arcs has determined support, and the flipped arc itself still has a new triangle. Consequently the number of triangle-bearing arcs strictly increases whenever a triangle is created. Either invariant excludes neutrality.

Deleting fewer than min(x,y,z) vertices leaves all three blocks nonempty, hence the tournament strong; removing a smallest block leaves an ordinal join, proving the cut value.

## Joint reads

For a connected test graph F with r≤a edges, fix a root of F at the origin on the infinite integer path. Every homomorphism into this path has coordinate span s≤r; there are finitely many rooted assignments and each has exactly max(l−s,0) translates into P_l. Thus hom(F,P_l) is affine in l for l≥a. Connected hom counts agree on the two path unions because the total of the first two lengths is fixed and the t term is identical. Disconnected hom counts multiply over connected components. Inclusion-exclusion on identified vertex pairs gives injective hom counts from these hom counts; deleting loops as zero terms and merging parallel edges does not increase r. Divide by the common number of injective placements of named vertices to get equal reads. For the named (a+1)-edge path, the differing two blocks give exactly two injective placements on the first side and zero on the second; the common P_t term cancels.

The same exact argument gives every two-block path dictionary collision a strong lift once the input is realized as a cyclic three-block join. No claim that the bound is extremal for strongly connected or module-free tournaments.

Archive lenses: [tiling boundary/apex decomposition](https://github.com/eliottcassidy2000/math/commit/ccec37f10f83a57e664b1c2067b16360631888fa) similarly separates internal from boundary operations; [metagraph adjacency criteria](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) treats global arc flips, whereas here an augmented invariant completely detects cross flips; [Sigma degree and spectral residuals](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) motivates retaining triangle incidence rather than just total triangle count. The two elementary rejection tests were independently replayed on all 42,768 single-arc flips in the displayed pair for 2≤a≤12, 2≤t≤9.