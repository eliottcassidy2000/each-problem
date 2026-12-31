# June 9 mac-mini S2b: a three-line hand proof of the Specker-grid cutoff and sharp rectangular classification

[Archived S2b harvest](https://github.com/eliottcassidy2000/math/commit/3ca44e56d4f74a7625111ef7513698c4f08eb9fa) records R(2,2)=5 as twice SAT-certified. Here is an elementary proof and a stronger rectangular result; no SAT or finite tariff computation is required.

## Exact rectangular theorem
Let a graph on an r×t rectangular array be triangle-free. A binary height-two grid means two distinct rows with two vertices chosen independently in each row (column indices need not coincide). Then:
- If r>=3 and t>=5, every such graph contains an independent binary grid.
- If r<=2 or t<=4, there exists a triangle-free graph with no independent binary grid (including the trivial cases when there is no grid at all).

Thus the archived symmetric grid cutoff R(2,2)=5 follows, and in fact the threshold is rectangular: three rows suffice once each has five columns. More generally any three rows with at least five vertices each force the same conclusion, even if their sizes differ.

## Proof of impossibility
Suppose no independent binary grid. Call a vertex high **toward a specified other row** when it has at least two neighbors in that row.

1. In any row there can be at most TWO vertices not high toward any fixed other row having at least five vertices. Otherwise among three low vertices, triangle-freeness supplies a nonadjacent pair u,v. Together their neighborhoods in the other row have size at most two. At least three vertices remain in that row with no edge to u or v; triangle-freeness supplies a nonadjacent pair there. These four vertices form the forbidden independent binary grid.

2. No vertex can be high toward TWO different other rows. Otherwise select two neighbors in each of those rows. All four neighbors of the vertex are independent (triangle-freeness); their two-plus-two split is the forbidden grid.

3. Choose three rows R,S,T, all of size >=5. In R the high sets toward S and T each have size at least |R|-2 by step 1; their intersection has size at least |R|-4>0. Contradiction to step 2.

This is a named high-neighbor capacity argument rather than a global sum of edges: each literal leaf has one high-port budget.

## Sharp construction
For r<=2 use the complete bipartite graph between the two rows with no within-row edges (one row is vacuous). For t=4 and arbitrary r, use the explicit construction from the [reviewed minimum f_grid(4) proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/5c2ec8bf14029de6d4ebb5df289c6e04a0c150b1): each row is a claw, with leaves indexed by F3; for each row pair i<j join leaf x in row i to leaf x+1 in row j, with no other cross edges. Triangles within a row are absent; triangles involving two rows are absent because cross edges touch only leaves; a triangle across three rows would require 1+1=1 mod3, impossible. Each independent pair within a row lies in the leaf triple. Two such pairs in two rows cannot avoid the translated matching, since two 2-sets in a 3-set intersect. So no independent binary grid. Restrict to any t<=4 columns to obtain the remaining cases.

This proves failure at width4 for the infinite number of rows as well; the finite cutoff is determined by the literal width, not by a symmetric t×t SAT encoding. It does not settle the distinct Chang tower games, which require stacked differently-shaped grids, nor does it constitute the transfinite Erdős 592 proof.

## Analogy and scope
This is the exact sparse capacity version of the archived visible rectangle Schur constraints, and gives the hand-proof requested on S2b. It explains why pairwise existence of two-row witnesses is insufficient: pairwise complete bipartite constructions cannot be jointly glued when three rows have width five. The method keeps the named vertex and the two high-neighbor ports, like [the three-way cocolouring overlap](https://github.com/eliottcassidy2000/proven-conjectures/commit/0a99ab0d81c69c43b6c472d7cee8931b05789b7c).

Three archive lenses: [complement/support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). The reusable high-port method may supply a finite local certificate for other tree-grid cutoffs, but no analogous global threshold at higher ordinal ranks is asserted.
