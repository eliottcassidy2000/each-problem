# S126 waggly filtration: an induced K3,3 obstructs actual map graphs at every order >=5

Source: [mac-mini S126 / THM-1390](https://github.com/eliottcassidy2000/math/commit/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c). The explicit open question was whether the waggly graph really has the planar bipartite witness of a map graph. For the first layer the answer is **no, for every n>=5**. This answers the literal analogy without claiming every higher power fails.

Use the fixed descending Hamilton spine on labels 0,...,n−1 and optional arc tiles (x,y), x>=2, 0<=y<x−1, ordered by increasing x then y. A mask reverses those forward-in-the-spine-order arcs. On n=5 the tile list is (2,0),(3,0),(3,1),(4,0),(4,1),(4,2). The six tournament classes represented by masks
```
left: 4,8,13
right: 2,12,16
```
have pairwise minimal fixed-spine Hamming distances
```
0 2 2 1 1 1
2 0 2 1 1 1
2 2 0 1 1 1
1 1 1 0 2 2
1 1 1 2 0 2
1 1 1 2 2 0
```
The same matrix holds for unrestricted labeled arc-edit distance after minimizing over **all** vertex bijections, independently of the mandatory spine. Exact proof certificate: for the six representatives the complete sets of spine-compatible masks are
```
[4]
[8,11,21,23,31,38,54,56,62]
[13,14,18,25,28,35,41,42,44,47,49,59,61]
[2,3,5,6,7]
[12,29,43,46,57]
[16,20,36,48,52]
```
These are found by iterating all 120 permutations and keeping those whose consecutive arcs point downward. Taking bit differences proves the first matrix; comparing every physical arc for the 120 bijections per ordered pair proves the unrestricted matrix. The complete certificate can be replayed by generating permutations and performing these two tests; no isomorphism package or Hamilton invariant needed.

## Padding lemma: distances are preserved

If T and U each have a dominating singleton source x and y, some optimal unrestricted vertex bijection maps x to y. If not, let p(x)=v != y, p(z)=y, and swap these two images. The (x,z) edge was mismatched and becomes matched because both x,y are sources. For any other label t, compare the two affected edges. If v→p(t), their old and new total discrepancy is identical; if p(t)→v, the old total is at least one and the new total at most one. Thus no increase. Remove matched x,y and repeat. Therefore padding both boards by the same number of ordered universal sources preserves all unrestricted edit distances. Spine padding also preserves the upper bound by extending existing descending-spine representatives with the identical new sources above them; the unrestricted lower bound then makes the displayed spine matrix unchanged. In particular the six marked classes remain distinct, induce K3,3 at layer one, and give the same matrix at every n>=5.

A map graph is a half-square on one color class of a planar bipartite graph ([Chen–Grigni–Papadimitriou, Theorem 2.2](https://arxiv.org/abs/cs/9910013)). Deleting vertices in the represented class shows that induced subgraphs are map graphs. A triangle-free half-square must have each witness vertex in the unrepresented class of degree <=2, since any three neighbors make a triangle. Delete degrees 0 and 1 and suppress degree-two witnesses (and drop duplicate edges). This would produce a planar drawing of the represented graph. K3,3 is triangle-free and nonplanar. Hence it cannot be an induced subgraph of any map graph. This explicitly rules out the d=1 wiggly graph being a map graph for all n>=5, whether using fixed-spine or unrestricted flip adjacency. At n=4 the source's five-edge four-vertex graph is planar, thus a map graph; no claim about all higher layers d>=2.

## Independent saturation replay and source caveat

The archived literal Python tiles(n) includes n−2 inert adjacent pairs, since tour ignores x−y=1. It would report m=C(n,2)−1 rather than C(n−1,2). The redundant bits do not change minimum distance between classes (choose equal inert bits), but the output sizes in the source refer to the corrected nonadjacent bank. Using precisely C(n−1,2) active bits, independently regenerated all class fibers by relabeling the first unseen representative and retaining downward consecutive arcs. At n=4,5,6 the distance maxima are 2,3,4; at n=7 a multi-source BFS on the 32,768-mask cube for each of 456 class fibers gives d_sat=7 and exactly 20 unordered diameter pairs. The full n7 matrix has 4,086 layer-one edges and no triangle inequality violation (direct triple comparison). Even so the language "S_n quotient of Q_m" needs care: generic vertex relabelings do not preserve the mandatory spine; the metric here is literally minimum distance between fibers, and a general equivalence partition is not automatically a metric quotient. The computation only confirms triangle inequality at these tested orders; no all-order statement.

The graph obstruction uses only six order-five classes and the elementary padding lemma; it is not an empirical inference from density or a bound on Chan–Pak.
