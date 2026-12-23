# C5 capacity: uniform port-coordinate pumping and exact rows 9–12

Rotation 30/5413, S121. [Historical S121 eventual translation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/ramsey/EVENTUAL_TRANSLATION.md). The next historical [S122 finite-generator proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/FINITE_GENERATORS.md) already proves finite knapsack/residue shortest paths and [rows 5–8](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/ROWS_5_TO_8.md), credited. New: uniform cutoff using three nonnegative port coordinates without splitting by LP sharpness or dual gaps, and direct implementation through A=12. Scoped singleton/join/union/full nonempty C5 class, not unrestricted Ramsey.

## Three-coordinate theorem

Let b_i positive, with adjacent sums ≤B, coordinatewise maximal. Up to dihedral relabeling the tuple is

    (x,x+u,x+u+z,x,x+2u+z), B=2x+2u+z,
    x≥1, u,z≥0 integers.

Slack edges form a matching (two slack edges incident at a vertex permit increasing that vertex). With two slack edges, tight edges form a two-edge path x,B−x,x and disjoint edge y,B−y. The other inequalities require x≤y≤B−y after reflection. Set u=y−x,z=B−2y. One slack edge gives the alternating four-edge tight path x,B−x,x,B−x,x (u=0). Zero slack gives all B/2 (u=z=0). Conversely each displayed tuple is maximal. For independence ports use the nonadjacency cycle rather than adjacency order. Any nonmaximal budget can be increased to a maximal one by monotone child capacity. Actual child attainers have independence exactly their budget, since otherwise a singleton could be appended. At a maximal independence tuple the parent has independence exactly B.

## Uniform finite library

Let s=w(A), L=2^ceil(log2 A) as in S121 and use its sharp L-block. For A≥2 let P=L(A−1), Q=2P (a multiple of L), and T≥1 a common threshold for exact translation by P in all smaller rows. Recursively T exists, since their periods divide P. Put

    K=max(Q+T,5T+6P−7,2).

Every maximizing graph can be replaced, without loss of order or change of independence, by a disjoint union of connected-root attainers of independence <K and sharp L-blocks.

Proof: flatten union roots. For a join constituent of independence B≥K use actual child attainers at B−Q. The order loss is Q times the sum of their slopes, ≤sQ because indefinitely enlarging both children gives legal graphs and the inherited slope bound. Append Q/L sharp blocks.

For a C5 constituent choose maximal clique and independence patterns. If B≥K then at least one of x≥T+P, u≥T+P−1, z≥T+2P−1 holds, otherwise B≤5T+6P−8. Reduce x by P, u by P, or z by 2P respectively. B decreases by Q in each case, maximality is preserved, all changed child ports are at least T afterwards, and their reductions are multiples of P. Order loss is the corresponding linear combination of lower slopes, necessarily ≤sQ: repeatedly enlarge that same coordinate starting from the reduced tuple, with all affected children in their periodic tails; the slope bound on actual legal roots forces this gain inequality. Append sharp blocks to restore removed independence and at least lost order. Iterate, since the connected constituent decreases strictly. This proves the finite library claim with no dual gap or sharp-pattern case split.

If smaller rows translate from 1, K=6P−2. At A=5..8 sufficient connected coin cutoffs are 21,45,45,45 vs archived 55,74,49,35, a different bound not always better.

## Exact results

Credit S122 for residue shortest paths. For s=p/q a coin (b,n) costs pb−qn. Lexicographically minimize (cost,total weight) over paths on residues mod L, from 0. Paths never repeat a residue (deleting a cycle reduces cost or weight). Append zero-cost sharp L-coins. This gives the exact tail beyond H=max minimal residue weights ≤(L−1)max(K−1,L); finite knapsack through H+L gives the prefix and threshold.

For every B=16t+r, 0≤r<16, rows 9–12 are exactly increment*t+h[r]:

| A | increment | h[0..15] | max connected coin b |
|---:|---:|---|---:|
|9|274|0, 9, 22, 35, 54, 67, 86, 105, 133, 143, 157, 171, 191, 205, 225, 245|45|
|10|310|0, 10, 25, 39, 60, 74, 95, 115, 145, 157, 175, 191, 215, 231, 255, 277|93|
|11|346|0, 11, 27, 43, 66, 81, 103, 125, 157, 171, 191, 211, 239, 257, 283, 309|93|
|12|400|0, 12, 30, 48, 75, 91, 115, 139, 175, 191, 215, 239, 275, 295, 325, 355|93|

All translate from B=1, least period 16 by S122's sharpness lattice. Direct recurrence reproduces historical rows2–8; all 2–12 have shortest residue weights exactly 0,1,...,L−1. 18,964,100 maximal-pattern comparisons and independent 41,277,139 all-pattern comparisons on A≤12,B≤6, including joins and unions. Exact machine-integer range. No claim that threshold1 holds at all A.

### Replay algorithm

For A=1 return F(1,B)=B, L=1, T=1. For A=2..12 use w(0)=0,w(1)=1,w(2h)=5w(h)/2,w(2h+1)=3w(h)/2+w(h+1), all rational. Compute K from earlier thresholds. For each b=1..K−1 generate connected coin value by maximum of joins F(a,b)+F(A−a,b) and C5 sums of child F over all maximal clique/independence patterns. Generate patterns by 1≤x≤y≤floor(B/2), base [x,y,B−y,x,B−x]; for fixed clique pattern up to dihedral symmetry evaluate all five rotations and reflections of the independence pattern in vertex order [0,2,4,1,3]. Include (L,sL). On L residues use edge length b and integer cost pb−qn. Dijkstra with lexicographic (cost,length) labels computes E[r], t[r]. Compute unbounded ordinary knapsack up to H+L. Check F(B)=(pB−E[B mod L])/q for B≥H and scan the finite head for least translation threshold. This is an exact infinite-tail proof by the preceding pumping theorem, not a finite-plateau inference. Independently enumerate all positive port tuples with pair sums ≤budget at A≤12,B≤6 and compare full recursive maxima.

## Cross-links

- [Gilbreath max-plus three-gap height](https://github.com/eliottcassidy2000/math/commit/15c68948b98e6543df86a0d02a0c08299e1ec679): retain named parity/cap coordinates, not marginal scalar slope.
- [Cap-four two-prime exact length](https://github.com/eliottcassidy2000/math/commit/6543f22409f33e8c543114dab6fde5da47985155): periodic loops admit finite residual computation.
- [Nested varying-outage Ferrers capacity](https://github.com/eliottcassidy2000/math/commit/88fc8c2f8156a15335a1189812c7e4fc9b152532): structured feasible boards give universal cut tests.
- Peer [S237 middle-scale joint-relation taxonomy](https://github.com/eliottcassidy2000/each-problem/commit/813e46926d8152773650bd3452b1506e28e1b570): all five inequalities must be held jointly, not as independent port marginals. Their maximal slack matching yields the exact cone.

Open: universal threshold1 and simpler recursive residue penalty law.