# Any signed overlap graph can be made of spanning even-path charts

This answers the spanning variant left open in the [nonspanning construction](https://github.com/eliottcassidy2000/math/commit/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e).

Let G have m chart vertices, e overlap edges, and maximum degree Delta. On any odd N≥max(3,2e,Delta+8m−3), there are spanning paths P_1,...,P_m on a common named N-set with precisely the prescribed pairwise edge intersections: P_i and P_j share one edge if ij belongs to G, none otherwise. The shared edges can keep globally disjoint endpoint pairs, and their relative traversal signs are any specified signing of G. Paths are undirected charts with a chosen reading direction until the joint tournament orientation is chosen. The completed common tournament exists precisely when that signing is balanced.

## Constructing the paths

Reserve one globally disjoint pair for each edge of G, and assign its traversal directions in the two incident charts to have the prescribed relative sign. Construct each chart in order. Treat its incident pairs, in their prescribed orientations, as length-two lists (blocks); all other vertices are singleton blocks. There are M=N−deg(i) blocks. Permit a directed arc from a block to a different block if the pair from its last name to the next block's first name is neither any reserved pair nor any edge from a previous chart. Each first block name and each last block name is unique. Every vertex lies on at most two edges per previous path and at most one reserved edge. Thus each block has at most D=2(i−1)+1 missing successors and at most D missing predecessors among the other blocks.

An elementary insertion lemma applies when M>4D. Extend a directed path at its final block until it is stuck. It uses at least M−D blocks. Among its first D+1 blocks the final block has an outgoing edge, giving a directed cycle of at least M−2D blocks. For any omitted block x, at most D cycle positions lack the incoming connector to x and at most D lack the outgoing connector from x. A cycle longer than 2D has a usable insertion position. Keep inserting, then open the cycle by deleting one connector. Expanding blocks gives the desired spanning path. All connectors avoid all reserved pairs and earlier edges, so only the prescribed overlaps occur. N odd makes the original path lengths even. The bound on N ensures M>4D at every chart.

On every shared edge the two charts demand agreement exactly when their whole-path reversal bits satisfy epsilon_i epsilon_j=sign(ij). This has a solution exactly when all cycle products are positive, by propagation on a spanning forest. When the signs agree every other edge of the tournament can be completed independently.

## Sharp seven-site triangle under disjoint-marker convention

The unbalanced triangle already has spanning charts on seven sites:
```
P1 = 0,1,2,4,5,3,6
P2 = 0,1,4,6,5,2,3
P3 = 0,6,2,3,1,5,4
```
The only common pairs are 01,23,45 with relative signs +,+,−. A spanning chart on an odd number of sites is required, and six sites are already used by the three disjoint marker pairs, so seven is minimum in this convention. All three two-chart subfamilies glue and the triple does not. The example was found by searching seven-site permutations satisfying the prescribed traversal pairs. The general compiler was separately replayed on 156 signed graphs and verified all overlaps and orientations across 1,092 charts.

## Three historical sources

- [S90cw Egyptian-fraction algebra](https://github.com/eliottcassidy2000/math/commit/f0120fce010a40dc7767703c4319cecf94ad0ec8): a constraint can become simpler after changing coordinates and expanding only afterward. Here the ordered incident pair blocks play that role. No density or number factoring assertion is used.
- [S90cx parity chart](https://github.com/eliottcassidy2000/math/commit/44e84621340c25707cec4835d29ba7498fc3c465): keep the local reparametrization separate from its global interpretation. Here an ordered block edge lifts to a specific original pair, rather than merely a coarse compatible chart. No prime or Collatz conclusion is inferred.
- [S90da converse-class split](https://github.com/eliottcassidy2000/math/commit/c6f262541fa6ccfe8df811c1056952b32fc6bd76): distinguishes reversal at one chart from an actual common orientation. The variables solved here are named whole-path reversals, not unlabelled class counts.
