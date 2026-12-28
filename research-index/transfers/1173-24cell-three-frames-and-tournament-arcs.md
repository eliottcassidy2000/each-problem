# Transfer 1173 — the three genuine 24-cell frames, and the false two-sheet arc projection

Source: [Opus March22 S179](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e), pinned index 909. The cardinalities of the permutohedron, signed arc slots and 24-cell are not themselves isomorphisms. The archive also uses |dot|=1 as adjacency, which doubles the true 24-cell edge count. There is a more precise incidence bridge.

## Unique triple frame decomposition

Let R={±e_i±e_j : 1≤i<j≤4}, normalized to norm √2, with adjacency u·v=+1. Partition the six supports by the three perfect matchings of K4:
```
12|34, 13|24, 14|23.
```
Take all four sign vectors on each support; each matching gives eight roots, the vertices of an orthogonal cross-polytope. These are independent in the 24-cell graph. They are exactly its maximum independent sets and hence its unique proper three-coloring up to permuting colors.

Proof: normalize any independent root set to unit vectors and let G be its Gram matrix. For N vertices, all offdiagonal inner products lie in [−1,0]. Therefore tr(G²)≤N−Σ_{i≠j} G_ij=2N−||Σ u_i||²≤2N. Since rank≤4, tr(G²)≥N²/4. Thus N≤8. Equality requires every offdiagonal inner product be 0 or −1 and the vector sum zero, so the set consists of four orthogonal antipodal pairs. For a D4 root line, its only other orthogonal root lines are the opposite-sign line on the same support and the two lines on the complementary support. Hence these are precisely the three displayed frames. Any 3-coloring partitions 24 into three independent sets of size 8, and must use these.

Fix one frame, choose its four unit axes as an orthonormal basis. Each of the remaining 16 roots has absolute inner product 1 with every unnormalized frame axis, so its coordinates in the unit basis are ±1/√2 on all four axes. All 16 sign vectors occur, since the coordinate map is injective. Thus the union of the *other two frames* is exactly a tesseract vertex set; its induced graph is Q4 (dot product +1 means one sign flip). The two frames are its even/odd parity classes. This works for each choice of omitted frame:
```
24-cell graph = three induced Q4 pair charts,
each chart has 16 vertices, 32 edges, 24 square faces;
the three charts partition the 96 edges.
```
The 96 triangles have one site in each frame, because each frame is independent. Every graph edge lies in exactly three triangles: by coordinate symmetries reduce to e_1+e_2 joined to e_1+e_3, with common neighbors e_1±e_4 and e_2+e_3, pairwise nonadjacent. This gives the actual incidence 96*3/3=96. No K4 appears. Replacing dot=+1 by |dot|=1 includes the opposite edges too, giving 192 edges instead.

## Recover full symmetry from the named frames

An abstract graph automorphism permutes the three maximum independent sets. Within a frame, antipodal mates are intrinsically characterized by having no common neighbor (other pairs share four). Thus a stabilizer of one frame is bounded by 2^4·4!=384. Conversely every signed permutation of its four axes preserves the frame and the 16 sign vectors of the complementary tesseract, and hence the whole 24-cell graph. It follows that the stabilizer acts faithfully and has order384: faithfulness also follows because the four neighbor signs of any external vertex determine it. The three frames really are permuted transitively: send the orthonormal basis of one frame to that of another, which sends the remaining cube to the remaining cube. The full graph group has order1152, with a surjective action on the three frames (an odd single-axis sign change interchanges the two parity frames while fixing the selected frame). Its kernel has order192, explicitly the even sign switches and all permutations of a selected frame's axes. This is a D4-type signed-permutation group in that basis. It is not the original coordinate D4 Weyl subgroup: original coordinate permutations already move the three perfect matchings. The distinction matters when identifying a particular triality action.

## The real arc sheet and two distinct groups of order96

The 12 directed arc roots e_i−e_j span the hyperplane 1^⊥ and form the A3 cuboctahedron. Their induced graph has edges joining arcs with the same tail or the same head (not consecutive directed paths). The 8 triangular cliques are the 4 out-stars and 4 in-stars. Their intersection graph is the bipartite crown K4,4 minus the endpoint matching, with a connected bipartition. Hence every automorphism of the arc-root graph must preserve or exchange the two sets of stars and respects the missing matching, giving S4×C2 exactly. This is the same faithful action as vertex permutations and converse on physical directed arcs.

The root complement {±(e_i+e_j)} is **not** an equivariant second copy of the directed arcs. An element e_i+e_j is fixed individually by both swaps of its support and its complement. Those swaps have no common fixed vertex, so no S4-equivariant map from this root orbit to ordered unequal vertex pairs exists, even if preservation of the support is not required. The numerical 24=2·12 does not define a double covering of the directed arc object. What does exist is the support projection from all 24 roots to the six undirected slots with four roots each, compatible with the three matching frames.

The actual 24-cell graph subgroup stabilizing the arc-root *subset* has order96 and is S4×C2×C2. All graph automorphisms above are orthogonal isometries. Preservation of the arc-root span forces an independent signed action on its normal line; the restriction to the signed arcs has exactly 48 possibilities. Reflection across 1^⊥ fixes each difference root and sends e_i+e_j to −e_k−e_l for the complementary pair {k,l}, preserving the whole root set. Therefore both normal-line signs occur and commute with the lifted arc action. In particular its center has order4.

This is NOT the same group as the order96 signed edge-cube H-partition stabilizer following [transfer 1170](https://github.com/eliottcassidy2000/each-problem/commit/46b047d6af9109e6da6577ba14c2daf744be9417). In that group the Hodge star D obeys DgD^−1=g c^parity(g), where c is global converse. [Klein's split](https://app.slack.com/archives/C0CR5PHT4LR/p1798430957927699) has center of order2. Equal orders and a common S4 subgroup are insufficient. The binary tetrahedral group of order24 likewise has its own multiplication law rather than being the 24 permutohedron labelings as a group.

## Exact finite replay

Generate the 24 signed roots, take signed dot adjacency, count edges/triangles, backtrack all independent sets by only extending with nonadjacent roots, then for each pair of frames count its crossing edges and squares by pairs of common neighbors. Output:
```
{
  "E": 96,
  "T": 96,
  "frames": [
    [
      0,
      1,
      2,
      3,
      20,
      21,
      22,
      23
    ],
    [
      4,
      5,
      6,
      7,
      16,
      17,
      18,
      19
    ],
    [
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15
    ]
  ],
  "pairs": [
    {
      "i": 0,
      "j": 1,
      "e": 32,
      "c4": 24
    },
    {
      "i": 0,
      "j": 2,
      "e": 32,
      "c4": 24
    },
    {
      "i": 1,
      "j": 2,
      "e": 32,
      "c4": 24
    }
  ],
  "maxInd": 8,
  "indcnt": 3
}
```
The analytic proof above explains these finite counts and identifies the full group independently of graph automorphism software.

## Three archive connections

* [Exact rank-five 24-cell to tesseract orientation criterion](https://github.com/eliottcassidy2000/math/commit/8d1f8f91bf1c5840b9035b524f4cbafea7fcb4cc) requires a shared triangular frame, not unrelated axis witnesses. Here the orthogonal frame gives the exact tesseract chart as a vertex subset; this is not a translation dissection.
* [Hoffman–Singleton three-chart triality](https://github.com/eliottcassidy2000/math/commit/531e5cfb41a9826072342e5c72e227d468c498e9) checks the coherent S3 action on all cuts. Here the unique three-coloring is a graph-intrinsic chart permutation, rather than matching pairwise counts.
* [AG4 as the cuboctahedron](https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5) identifies a real A3 unit-distance graph. The directed-arc subset gives that same graph directly and specifies its larger ambient normal reflection.

The 24-cell has three actual tesseract pair charts. The 3→5 Moore analogies and the size-five tournament metagraph remain separate; no graph or topological equivalence is inferred merely from the number 24.
