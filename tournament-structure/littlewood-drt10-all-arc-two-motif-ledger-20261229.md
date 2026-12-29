# Order-19 DRTs: entire length-10 marked repeat profile

Independent extension of [the two founders](https://github.com/eliottcassidy2000/each-problem/commit/410ded1f16c4813547cee2308284e42b526a5910) and [the single-arc quotient census](https://github.com/eliottcassidy2000/each-problem/commit/c04999a9cd6028dfa2c4546e71cd5bd9b670214b). Paley minus alternate counted with sign alternate−Paley below.

For a rooted length-10 cycle, partition Möbius inversion gives injective hom count as Σπ μ(π) hom(C10/π), with μ=∏_{B∈π}(-1)^{|B|-1}(|B|-1)!. Fix vertices 0,1 at endpoints of the physical marked arc. A quotient containing a loop or reciprocal pair contributes zero. Parallel arcs collapse because adjacency entries are binary. Quotients of treewidth ≤2 have hom counts depending only on DRT order and marked arc direction by elimination in the closed adjacency algebra span(I,A,Aᵀ), retaining the marked edge at the root of the elimination decomposition; see peer proof. Thus only the high-treewidth bank matters.

Generated 21,147 restricted growth words of length ten beginning 0,1 and having no consecutive repeats; 1,654 survive loop/reciprocal filtering (including the closing contact); 412 have treewidth >2. Canonical rooted support is the lexicographically least row-major 0/1 string under relabelings fixing root vertices 0 and 1. Aggregate μ by these strings: 98 types. For every one of the 171 directed arcs in the alternate DRT compare hom counts to Paley's rooted 0→1 (all Paley arcs are conjugate by translation and multiplication by a quadratic residue). Only **six** rooted support types ever differ in this full bank; five differ on root 0→1. They reduce to two unrooted directed supports. The complete lists (A rows are bit masks, first two vertices the roots; coefficients are partition μ sums, hP is common Paley hom count):

```
2,12,9,16,5 | -6 | 52 | 0000100010110001010001100
10,20,9,18,5 | -11 | 10 | 0001110001110000110000110
10,12,17,20,3 | -11 | 10 | 0001110001110000110000110
10,4,9,16,3 | -3 | 52 | 0000100010110001010001100
18,4,24,1,10 | -3 | 52 | 0000100010110001010001100
10,12,1,16,6 | -3 | 52 | 0000100010110001010001100
```

The eight-arc support's aggregate and regular-five support's aggregate have this joint distribution (both signed contributions to alternate minus Paley):
```
eight-arc,regular-five,number of arcs
-15,-33,12
0,0,54
-9,-11,54
-3,-11,6
-18,-22,9
3,-11,12
-21,-33,6
-6,-22,12
-12,-22,6
```
The full histogram of losses is {"0":54,"-48":12,"-20":54,"-14":6,"-40":9,"-8":12,"-54":6,"-28":12,"-34":6}. The sum of all differences is -3060, hence exactly -306 unrooted simple directed 10-cycles (each counted at ten arcs). 54 arcs are perfectly tied, and each of the other 117 loses between 8 and 54. In twelve cases the eight-arc term actually has the opposite sign, +3, so the regular-five count alone is not the correction.

## Exact replay recipe
1. Enumerate restricted-growth words w of length10, w0=0,w1=1; next entry is any current label or the next new label, excluding its predecessor. Construct A[i] bitsets by inserting all ten directed contacts including closure; reject loops and opposite contacts.
2. Test whether underlying undirected graph is partial 2-tree by repeatedly removing a degree≤2 vertex and, at degree2, adding its neighbor edge. This greedy operation is safe: in a partial 2-tree a degree-2 suppression is a minor (contract one incident edge), so it preserves treewidth≤2; conversely reverse elimination reconstructs width≤2 decomposition. If no such vertex remains, retain high-treewidth quotient.
3. Canonicalize rooted support under all permutations fixing 0,1. Sum μ by key, keeping one representative adjacency. Also canonicalize unrooted support to classify the two carriers. 
4. For each representative and each physical arc, set images of 0,1 to its two ordered endpoints. Recursively choose an unassigned quotient vertex with the fewest feasible images, where each already assigned out/in contact restricts the image by intersection of the appropriate host in/out-neighborhood; sum 1 on a complete assignment. Do not forbid equal images unless a directed edge requires it. Compare alternate and Paley hom counts, multiply by μ, sum.
All counts are integers. This is a finite pair certificate, not a universal two-motif assertion for every DRT.

Cross-index: [connected overlap ledger](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61), [endpoint-rooted transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab5a8a20b516522edd4da8ac270444452e74a854).
