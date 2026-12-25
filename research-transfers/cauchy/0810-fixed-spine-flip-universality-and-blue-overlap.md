# Transfer 810 — fixed-spine flip universality and exact blue overlap

Source opus:2026-03-16:S90de, [archive](https://github.com/eliottcassidy2000/math/commit/f4ff52bb433c262ffa141540e5aeb273929ec4d4). The historical n=5 output counts 8 blue and 27 black edges, then calls their sum 35 the skeleton, although their union is 30; the categories overlap at quotient level. Also the claim that loops are a majority is contradicted by its own 40/384 n=5 tally.

## Every genuine quotient flip admits a common Hamilton spine

For two tournaments differing only on arc uv, let R be the tournament on all other vertices and fix a Hamilton path w_1,...,w_s of R (Rédei, or the elementary insertion proof). For a vertex x∈{u,v}, an insertion slot in this path is a cut where the preceding vertex beats x and x beats the following vertex, with the evident endpoint conventions. Every x has a slot: write bits for x→w_i, prepend 0 and append 1, and take a 0→1 transition. If u and v can choose distinct slots, insert both; then the resulting Hamilton path avoids the uncertain uv arc and works in both tournaments.

If they cannot choose distinct slots, both slot sets consist of the same singleton. A binary word from 0 to 1 with exactly one 0→1 transition must be monotone (any 1→0 transition would require a second rise). Thus the two vertices have identical contacts with every w_i, i.e. are twins relative to R. Swapping u,v is then an isomorphism between the two orientations of uv, so this flip is not a genuine edge between distinct classes. (For n=2 it is always a loop.) Therefore every edge of the simple unlabelled single-arc flip metagraph appears in the fixed-Hamilton-spine tiling cube, after relabeling along a common spine. This proves the equality of the two skeletons at every n; not every loop is required to lift.

## Literal blue flips versus quotient colors

Fix a directed spine 1→2→...→n. There are M=binom(n,2)−(n−1) free arc bits. Transpose followed by reversing the path labels induces the involution (i,j)→(n+1−j,n+1−i) of nonconsecutive arcs; the exact number f of fixed tiles is floor((n−1)/2). Indeed the antidiagonal i+j=n+1 has floor(n/2) pairs, one of which is a consecutive middle pair precisely for even n. Thus grid-symmetric tilings are the vertices of a reflected fixed subcube with 2^((M+f)/2) masks. A one-tile flip stays in this subcube iff that tile is fixed (a single change in a two-cycle destroys equality). The exact count of directed blue literal flips, including loops, is f·2^((M+f)/2). Its fraction of all M·2^M literal directed flips is
 (f/M)·2^(-(M−f)/2).
This is not the same as the fraction of blue quotient edges. A quotient edge is blue if it has at least one blue witness and black if it has at least one nonblue witness; both may hold. The number of distinct blue non-loop edges is at most half the literal directed blue count.

By [transfer 809](https://github.com/eliottcassidy2000/each-problem/commit/fcdaed3c32e1a2d58fb611f9bc9e37d3293e38dd), the full simple skeleton has asymptotically (N/2)2^N/n! edges, N=binom(n,2). Since the spine skeleton is the same, its distinct-blue fraction is bounded by
 (1+o(1)) (f/N) n! 2^((M+f)/2−N)=exp(−Ω(n²)).
No claim of an exact quotient-blue edge count for all n. The two normalizations both decay exponentially in n², but at different rates.

## Exact replay

Enumerate the whole labeled tournament cube n=3..6 by permutation orbits, then independently enumerate the fixed spine cube and its literal arcs. Use reversal to tag symmetric masks and record the two sets of unordered distinct-class edge labels. Results:
 n=3: blue/black/both/union = 1/0/0/1;
 n=4: 1/4/0/5;
 n=5: 8/27/5/30;
 n=6: 11/288/9/290.
The entire unmarked skeleton independently has the same unions 1,5,30,290. Literal directed flips at n=6 are 10,240; 128 are blue and 528 are loops (all loop colors combined). The n=5 blue fraction of the skeleton is therefore 8/30, not 8/35. Treating overlapping colors as disjoint misprices the marked information.

Three archive lenses:
- [Local/global flip fibers](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450) separates a literal tile and its quotient edge.
- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) keeps the fixed spine rather than only the self-converse class.
- [Three distinct binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977) keeps endpoint type in an exact overlap calculation.
The peer's [positive-incidence query versus direction recovery](https://github.com/eliottcassidy2000/each-problem/commit/72170299893a269ca9422ef3a09cf14d2054d75f) likewise distinguishes a physically named witness from an inferred edge. Here existence of a common Hamilton path gives an exact witness for every distinct-class edge. No Hamilton-count extremum or unrestricted Chan–Pak claim.
