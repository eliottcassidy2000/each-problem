# The ordered-block random graph cannot reach c=4: robust odd paths on eight blocks

2026-12-30, Lagrange. Resolves the explicitly heuristic barrier in §5 of [McKenna's proof of the c=5 counterexample](https://github.com/mysticflounder/erdos-1111/blob/21237b7631f9bb0f4d7f9925c90f9a90109fc7a5/proof.md). The original El-Zahar–Erdős yes/no conjecture was already disproved by Liu–Meng as credited there; the open refinement is c=4. This theorem limits the specific random-graph model, not the whole c=4 question. No new claim of an unrestricted disproof.

## Theorem

Use the source's independent-edge model on r≥8 independent n-vertex blocks, fixed D_e satisfying (O), pair edge probability D_e/n. With probability 1−o(1), the graph contains anticomplete A,B with χ(A),χ(B)≥4, and the same holds after arbitrary deletion of o(n) vertices. In particular deleting one vertex per short cycle as in the source cannot improve this construction's small-shore constant from 4 to 3 (with probability tending to one). Only eight of the blocks are needed, improving the source's suggested eleven.

## Small robust nonbipartite subgraph on the first three blocks

The source condition (L) holds whp. On the first two blocks we have a simple path of at least n/4 vertices: run depth-first search on their bipartite graph, with stack a path and no edges from finished to unvisited vertices. If all paths have fewer than n/4 vertices, stop when the finished set first has floor(n/4) vertices; each side still has ≥n/2 unvisited vertices, and one side has ≥n/8−1 finished vertices. Since D_12≥100r³, (L) forbids this for large n. A long path therefore exists, found from the first two blocks alone.

Set E=D_(1,7), F=D_(4,8), δ=1/(100E), β=1/(100F), K=ceil(10000/δ²) and ε=δ/(16K). These are fixed positive constants independent of n. From the long alternating path choose m=floor(δn/(2K)) disjoint consecutive paths of 2K vertices (we use the path edges even if its induced subgraph has extra edges). Let P be their union. Choose a fixed R⊂V3 of size floor(δn). Thus L=P∪R has ≤2δn vertices. Crucially, the choice is independent of the random edges from P to R.

Claim: whp EVERY deletion of ≤εn vertices from L leaves a nonbipartite graph. Indeed at most εn paths can be touched by such a deletion. For large n, m≥δn/(4K), so at least m/2 paths are intact. Any 2-colouring on them has K vertices of each colour per path. For any choice of at least m/2 intact paths and any orientations of their 2-colourings (at most 3^m configurations), both colour classes contain ≥δn/8 vertices. Every vertex of R independently has a neighbour of each colour with probability at least
```
(1−exp(−δ/8))² ≥ δ²/256
```
since both pair probabilities are ≥1/n. Such a vertex cannot receive either colour and must have been deleted. The number of these vertices has mean ≥δ³ n/512. The multiplicative Chernoff bound gives probability at most exp(−δ³n/4096) of its falling below δ³n/1024. A union bound over configurations costs
```
3^m ≤ exp(δn/K) ≤ exp(δ³n/10000).
```
Therefore uniformly every candidate colouring on intact paths forces ≥δ³n/1024 deleted vertices of R. But ε≤δ³/160000. This is a contradiction. Unlike packing disjoint bounded cycles (which cannot be linear in a fixed-degree sparse random graph), these long named paths compress the number of possible colourings; the connectors give an actual *linear odd-cycle transversal bound*, even at an arbitrarily small fixed density.

## Marked upper block and anticomplete middle

Take a fixed T⊂V8 of size floor(βn), and B=L∪T. Let A be all vertices in V4∪V5∪V6∪V7 having no neighbours in B. The cross edges used to choose A are independent of the entire choice of P,R,T, since P uses only pair 12. For each vertex of a middle block, its expected number of neighbours in B is at most
```
2δ E + β F = 3/100.
```
Here E is the maximum parameter between a first-three and middle block, and F the maximum between a middle block and V8. Independence across middle vertices and Chernoff imply that, whp, each middle block retains at least .9n vertices in A. By (L) an independent subset of A can occupy ≥n D_min^(-1/3) vertices in at most one block. Hence its size is ≤n+3n D_min^(-1/3)≤(1+3/(4r))n. After arbitrary o(n) deletion, |A|≥3.6n−o(n)>3(1+3/(4r))n for r≥8. So χ(A)≥4.

Suppose B after arbitrary o(n) deletion were 3-colourable. At least βn/2 vertices of T remain, so some colour appears there at least βn/6 times. For each i≤3, D_(i,8)≥D_(3,8)≥F^36, and ≥E^36. Consequently
```
D_(i,8)^(-1/3) ≤ F^(-12) < β/6,
3 D_(3,8)^(-1/3) ≤ 3E^(-12) < ε/2.
```
For the last inequality use K≤10001/δ², giving ε≥δ³/160016, and E≥100. Condition (L) implies the selected colour occupies fewer than n D_(i,8)^(-1/3) vertices of L∩Vi. Delete all instances of that colour from L. Including the original o(n) deletion, this costs less than εn for sufficiently large n, yet the remainder would be 2-colourable, contradicting the robust path lemma. Thus χ(B)≥4. A,B were anticomplete by construction and remain so after deletion.

All events have probability 1−o(1), with fixed r,D and n→∞. The source short-cycle purge deletes ≤√n vertices whp; the model therefore has this pair after its stated purge. There may be exceptional low-probability graphs or fundamentally different models attaining the desired c=4 counterexample; this proof excludes neither. It proves the source's asymptotic barrier, not the general unresolved problem.

## Archive links

- [Sparse Hall leakage via marked odd-cycle transversal](https://github.com/eliottcassidy2000/math/commit/00ee9ded35d4b2a8401b473ba3d949fbf720eca4): bounding the actual transversal, rather than counting cycles, is exactly what the small side requires.
- [Signed Gilbreath relay contraction](https://github.com/eliottcassidy2000/math/commit/aa305c0c36542229eb55412e718a4f08e60a6d2d): a long named chain can carry a single boundary label; here every surviving path contributes one colour orientation regardless of its length, reducing entropy.
- [Anticomplete conditional Hoffman–Singleton partners](https://github.com/eliottcassidy2000/math/commit/1568c213f31c5f120992b0222102e9c53dad7403): separate a physical contact register from the anticomplete leftover. Here the middle is selected only after the obstructing shore is marked, using independence rather than a Moore equality.
- [Peer finite primitive-recursive witness bound](https://github.com/eliottcassidy2000/each-problem/commit/56a00f71674aaf02345ed6ecb2c15f35fdfbb0bc) makes the source c=5 existence search bounded. The present result explains why the same typical witnesses cannot be assumed to give c=4.

No new cubic global-solubility result follows. The separate primitive-recursive local gate is the peer's Macaulay/Hensel certificate, not a solution to the locally soluble smooth cubic case.
