# Degree-57 Moore trade: any change cover of size at most 98 forces relabeling

25 Dec 2026. **Theorem.** If A,B are two actual degree-57 diameter-two girth-five Moore adjacency matrices on the same 3250 vertices, and their signed difference D=B−A has a vertex cover C of size at most 98, then B is obtained from A by a permutation supported in C. Extends the [previous cover≤56 theorem](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf). The new proof does not bound the number moved by rank(D), and does not settle rank20 in the absence of a cover of this size or the existence of a Moore graph.

The Moore property used throughout is that distinct adjacent vertices have no common neighbor and distinct nonadjacent vertices have exactly one. Each degree is 57.

## 1. Private columns and the residual Gram data

Let c=|C|, O its complement. On O the induced board is unchanged. For x∈O write S_x=N(x)∩C. The sizes |S_x| and pair intersections |S_x∩S_y| are identical in A and B: regularity gives sizes and the common-neighbor rule subtracts the common neighbors already in O. Thus the entire binary row Gram is a named invariant.

Whenever a center has a private outside neighbor (|S_x|=1), its private bank identifies the corresponding center in B. Distinct banks identify distinct centers, by the intersection numbers; one witness per bank suffices. The membership of any other row in that center is recovered by its intersection with the witness, except for the witness itself whose membership is already known. Align all such centers and subtract their contributions to sizes and pair intersections. Any unmatched center has no private neighbor in either graph. If c≤57, every center has a private neighbor by the earlier proof's counting bound 58−c, so the cross-board is aligned immediately.

Assume now 58≤c≤98 and put δ=c−58. For a still-unmatched center v define h_v=|N(v)∩O|=57−d_C(v). Every original outside row incident with v has size≥2. Moreover
    Σ_{x∈O, x∼v} (|S_x|−1) ≤ c−1−d_C(v),
because every other center can share at most one neighbor with v, and adjacent centers share none. Hence
    Σ_{x∈O, x∼v} (|S_x|−2) ≤ δ.
In particular no more than δ incident rows have original size≥3. Each residual row (after subtracting the aligned columns) is a subset of its original S_x.

## 2. Large cliques seeded by pair rows recover the remaining high-degree stars

Form a graph on named outside rows of positive residual size, with adjacency iff two residual rows have intersection size one. This graph and every row's residual size are identical on the two sides. Distinct residual rows intersect in at most one point by girth five.

A clique containing a residual row of size one automatically has a common center. Suppose instead it contains a residual pair x={u,v}, but the clique has no common center. Every other row meets x in exactly one element; let there be a rows meeting only u and b rows meeting only v. Both a,b≥1. Every row in the first family meets every row in the second. These b intersections are at distinct labels, since two rows of the second family already share v and therefore cannot share any other label. Thus each first-family row has residual size≥1+b. Its original size is no smaller. Summing the available extra-size budget at u gives a(b−1)≤δ. Symmetrically b(a−1)≤δ. In particular a+b−2≤δ (if b≥2 use the first inequality, since a(b−1)−(a+b−2)=(a−1)(b−2); if b=1 use the second). Therefore any nonstar clique containing a row of size≤2 has size at most
    1+a+b ≤ δ+3.

A center with h_v≥δ+4 has an incident clique containing a row of size≤2, since at most δ of its incident rows have original size≥3. This clique is maximal: adding a row not containing v would create an impossible nonstar clique of the same large size containing a small row. Conversely any maximal clique of size≥δ+4 containing a small row must be a full center-star, since it has a common center. The star is unique (two distinct rows in it cannot share two centers). Thus the named Gram data identify ALL high-degree unmatched centers on both sides, without any guessed permutation. Align their columns and subtract their contributions.

## 3. At most ten low-degree centers, and at most two unresolved columns

For each remaining center, h_v≤δ+3, hence its internal degree satisfies d_C(v)≥54−δ=112−c≥14. For k distinct centers, their internal-neighbor sets intersect pairwise in at most one point, so the sum of their sizes is at most c+binom(k,2) (union bound with first two inclusion-exclusion terms). Eleven remaining centers would need total at least 11·14=154, but c+55≤153. Therefore at most ten remain.

Now repeat the private-bank procedure with respect to just these remaining centers. Any such center having more than nine outside neighbors has a private neighbor RELATIVE TO THIS SMALL SET, since it shares at most one outside neighbor with each of the other ≤9 centers. Align every center with a residual singleton row. A center left unaligned after that must have h_v≤9, so d_C(v)≥48. Three such centers would have total internal degree≥144>c+3. At most two unresolved columns remain.

For one column, the residual row sizes determine it. For two columns, rows of size 2 meet both; rows of size 1 partition into one or two banks according to their pair intersections, up to swapping these two remaining center labels. Rows of size 0 meet neither. This completely aligns the outside×C board under a single permutation of C. All row-size and Gram operations here are literal integer operations on the two actual Moore graphs, not assumptions about an abstract incidence completion.

## 4. Internal edges cannot change after cross-board alignment

Relabel B by that permutation; from now on both cross boards and both outside-induced boards agree. Their internal degrees d_C(v) agree because the total degrees are equal. Any remaining D is supported entirely on C×C.

For a changed edge uv, suppose first D_uv=+1. For every outside neighbor x of u, the Moore matrix equation AD+DA+D²+D=0 gives (AD)_xv=0 (D has zero x-row). Since x is adjacent to u and D_uv=+1, there is some neighbor w of x with D_wv=−1. Such w lies in C and is an old A-neighbor of v. Each w can share at most one outside neighbor with u, so 57−d_C(u)≤d_C(v). If D_uv=−1, use the equally valid B-version BD+DB−D²+D=0: the necessary opposite sign corresponds to a B-neighbor of v, and gives the same bound as its internal degree agrees. Thus
    d_C(u)+d_C(v) ≥ 57
for every changed edge.

A nonzero symmetric zero-diagonal ternary matrix with row sums zero has two vertex-disjoint nonzero edges. Indeed each vertex in its support has both signs and hence degree at least two. A simple graph whose every pair of edges intersects is either a star or a triangle (take two intersecting edges and inspect edges meeting them both); a nonempty star has leaves, and on a triangle one cannot assign signs balancing every vertex. Therefore if D is nonzero take two disjoint changed edges: their four endpoints have internal-degree sum≥114, while the pairwise common-neighbor bound gives sum≤c+6≤104. Contradiction.

This proves all internal edges agree after the cover permutation. The result is conditional on the actual graphs, with no small-rank or local graph-completion assumption. The case c=99 is not excluded by the above certificate (the simple low-degree count at that threshold no longer forces ten columns); larger-cover uniqueness needs further structure.

Archive connections: [Kuratowski contact decomposition](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/07-reflections/the-alcuin-boat-tax-is-the-ideal-gas-and-kuratowski-counts-overlapping-odd-cycles-kps.md) keeps overlap graphs rather than aggregate counts; [full-span bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) keeps named witnesses; [Moore moved-slot support](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/slack_seminar_moore57_moved_slot_support_and_167_rounding_20261210.md) distinguishes the affected physical centers. The recent [Latin-cycle incidence register](https://github.com/eliottcassidy2000/each-problem/commit/f3d60898b4508aab923f39b17171de6e6a92a60b) is a contrast: there three overlapping coordinate families produce genuine integral torsion; here sparsity of named pairs is strong enough to reconstruct the binary columns exactly.
