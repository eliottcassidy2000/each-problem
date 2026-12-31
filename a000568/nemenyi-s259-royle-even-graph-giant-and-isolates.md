# Royle even-graph edit graph: permanent isolates and an asymptotic giant

Source: [Opus S259](https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22), and [Royle–Praeger–Glasby–Freedman–Devillers, Theorems 1.1, 3.3 and 4.4](https://link.springer.com/article/10.1007/s10801-022-01197-0). Even means every automorphism preserves orientation parity on the graph's edges, NOT Eulerian. The paper counts odd graphs by counting odd automorphisms, exactly half of the automorphism group when the graph is odd. It proves class equinumerosity but does not identify edit graphs.

Let Q_n be the simple quotient of the single-edge-toggle graph on labeled Royle-even graphs by relabeling. Set N=binom(n,2), V=A000568(n).

## All-order obstruction and explicit isolated families
Empty is isolated since its only one-edge target admits the transposition of its sole edge. Since V≥2 for n≥3 while the tournament cube quotient is connected, the edit graphs are nonisomorphic at every n≥3. Q_n is bipartite by edge-count parity.

Additional isolates:
* Complete r-partite graphs with r≥2 equal even part sizes a≥2. Orient by a linear part order. Internal permutations reverse zero edges; part permutations reverse a² times their inversion count. Adding an internal edge creates adjacent twins (their swap reverses odd orientation parity). Removing a cross edge admits a swap of the two equal parts matching the absent endpoints, reversing a²−1 edges modulo two; contributions to intervening parts come in equal pairs.
* K_(1,2,...,2) with at least one pair. The singleton stays fixed, pair permutations have even signs. Removing a pair-to-pair edge is odd as above; removing a singleton-to-pair edge creates adjacent twins, as does adding an internal pair edge.
* Even cycles C_n, n≥4 even. Orient cyclically, every rotation preserves all arcs and every reflection reverses n even arcs. Deleting an edge leaves a path whose reflection reverses n−1 arcs; adding a chord admits the reflection exchanging its endpoints, which reverses n+1 arcs.
* Complements of C_n for n≡3 mod4, n≥7. For any common automorphism of a graph and complement, the product of their signs is the sign of the vertex permutation (orient all pairs by a common linear order). Odd-cycle rotations have sign positive on both registers; a reflection reverses n arcs and has vertex sign (-1)^((n−1)/2)=-1. Thus the complement is even. Adding a missing cycle edge to the complement corresponds to deleting it from the cycle: path reflection reverses n−1 arcs, vertex sign -1. Removing a complement edge corresponds to adding a chord: a chord-endpoint-swapping reflection reverses n+1 arcs, vertex sign -1. So all neighbors are odd.

The adjacent-twin test is orientation independent: swapping their outside incident edges has even aggregate sign and their common edge contributes a single reversal. These are explicit families, not a classification.

## Giant and degree asymptotic
Q_n has a unique giant of relative size 1-O(n³2^-n), and has (N/2)V[1-O(n³2^-n)] edges.

Proof. A permutation with support s fixes at most binom(n-s,2)+s/2 pair coordinates. Its rank I-g on the full F2 pair-coordinate space is at least s(2n-s-2)/4, since a nontrivial pair-orbit loses at least half of its coordinates. For s=2, exact rank n−2: independent comparisons of the two sites' outside incidences. The sum of nonidentity fixed probabilities is O(n²2^-n). Indeed transpositions contribute binom(n,2)2^(-(n-2)); for 3≤s≤n/2 use at most n^s permutations and rank≥s(3n/2−2)/4; the resulting geometric sum is O(n³2^(-9n/8+O(1))). For s>n/2 rank Ω(n²), and at most n! permutations. Hence the odd-graph fraction B=O(n²2^-n).

The probability some nonidentity g has |X△gX|≤2 is O(n³2^-n): a transposition permits zero or one mismatching incidence pair out of n−2, while for s≥3 multiplying the preceding bound by 1+N+binom(N,2) remains negligible. Outside this exceptional event, all N neighbors are even and distinct quotient neighbors, none a loop. Indeed an odd neighbor has a nonidentity automorphism and a loop or identified neighbor also furnishes a nonidentity near-symmetry of X. Every degree is at most N. Convert an invariant exceptional set to class fractions via Burnside: count≤(2^N/n!)(its labeled fraction + sum nonidentity fixed probabilities), and V≥(2^N/n!)(1-B). The degree sum yields the edge asymptotic.

For the giant, an elementary cube edge-isoperimetric inequality gives boundary≥s log₂(2^N/s) for a subset of size s. Proof: internal edges≤s log₂(s)/2 by induction splitting one coordinate; at the split, use binary entropy H(p)≥2 min(p,1-p), by concavity. Delete odd graphs, at most B2^N. If no surviving component exceeds half the cube, select a component or union with size between one-quarter and one-half, contradiction since its boundary enters deleted vertices and is at most NB2^N. For large n a unique giant exists, which is invariant. Let S be the union of remaining even components, with x=|S|/2^N≤1/2. Then x log₂(1/x)≤NB. First x≤NB=O(n⁴2^-n); hence log₂(1/x)≥n-O(log n), giving x=O(n³2^-n). The same Burnside conversion yields the claim for quotient class proportions. This does not show every nonisolated class belongs to the giant.

## Exact orbit replay
All 12751058 adjacent-transposition actions through n=7. To determine evenness, traverse the labeled graph orbits by adjacent site swaps, carrying accumulated sign (the bit for each adjacent swap is the presence of the edge between the swapped sites). Conflicting parity on a revisit is exactly an odd stabilizer. At each even representative, toggle every edge, look up the target orbit, discard odd targets and deduplicate. Results:
```
n V simpleEdges componentSizes labeledEven
2 1 0 1 1
3 2 0 1,1 4
4 4 1 2,1,1 20
5 12 9 10,1,1 396
6 56 128 53,1,1,1 16432
7 456 2363 453,1,1,1 1312056
```
Corrected in an independent S260 replay: the n=5 simple edge count is 9. An earlier implementation incremented counts before deduplicating targets (18 at n=5); the component sizes and isolated masks were already calculated from deduplicated sets and remain valid. Isolated masks, lexicographic pair indexing least significant bit first:
```
3 0,3
4 0,30
5 0,495
6 0,1880,15870
7 0,454524,1015743
```
At n=7, nonempty isolates are complement C7 and K_(1,2,2,2). The finite absence of smaller nonsingleton components beyond the main one through seven does not prove it at all orders.

Archive mechanisms: [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguishes cycle-space parity from sign conditions; [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) retains moves; [source-padding moat](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) keeps the boundary register. [Littlewood's reviewed nearest-transitive monotone repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/66497302e83e086934d05afaf006a4da1a0f6253) instead has connected low-height tournament sublevels for small SCCs. Equal class counts do not preserve dynamics.
