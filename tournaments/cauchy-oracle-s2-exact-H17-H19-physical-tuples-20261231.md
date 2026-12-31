# Exact physical alpha tuples at H=17 and H=19

Source [oracle S2](https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f) lists necessary arithmetic tuples. Using actual named odd directed cycles and the odd-cycle formula, the exact lists are:
- H=17: (8,0) or (6,1).
- H=19: (9,0) only.
All higher alpha vanish. These are all-order statements and all listed tuples occur.

## Proof
Write C=alpha_1 and Q=alpha_2. H<27 excludes a three-pack. The prior [Turán transfer](https://github.com/eliottcassidy2000/each-problem/commit/06fbf611f6c6c47a05ad5343ee792693fff3f711) excludes H=19:(3,3). It remains to exclude (4,2), (5,2), and (7,1). Because H=17 or 19 is prime and H factors over SCCs (each nontrivial SCC contributes odd H>=3), all cycles lie in one strong component.

If Q>0, two disjoint directed odd cycles give two disjoint directed triangles A,B, by choosing a triangle within each cycle. Fix them, label each as an oriented 3-cycle. The nine cross arcs have exactly 512 possible orientations. The exact six-vertex census below gives (C,Q)=(2,1) for uniform cross-arcs, and for every nonuniform cross pattern C>=6, with C=6 only when Q=1. In particular with C<=5 or with C<=7 and Q=2, the induced union must be uniform. This is a finite local check, not an enumeration of arbitrarily large tournaments.

Suppose A->B uniformly and both lie in one SCC. Choose a shortest path from any vertex of B to any vertex of A. It has length l>=2, internal vertices outside A and B. If l>=3, its first two internal vertices x1,x2 form a triangle b->x1->x2->b with its initial vertex b of B: x2 must dominate all of B or the path could be shortened. Similarly its last two internal vertices form a triangle with the final vertex of A, since all A dominate the penultimate internal vertex. These give two new disjoint pairs with A and B respectively, in addition to (A,B), contradicting Q<=2. If l=2, there is x with some b->x->a. If x has mixed orientations to both triangles, each forms another triangle with x (along a directed 3-cycle the two orientation classes have a directed transition), again giving two extra disjoint pairs. Otherwise x uniformly dominates A or is uniformly dominated by B, because it has the specified b->x->a. In either case there are at least 15 distinct mixed odd cycles through x: choose a starting a in A with x->a, and an ending b in B with b->x, then take the directed paths of i and j vertices within A and B, respectively, for (i,j)=(1,1),(1,3),(2,2),(3,1),(3,3). The all-uniform side gives three choices, and the other at least one. The cross arc exists since A->B. These cycles all contain x and are distinguished by their first A vertex, ending B vertex, and side lengths. Thus C>=17, impossible in the target tuples. This disposes of uniform unions.

Only the target C=7,Q=1 with nonuniform union remains. The six-vertex union must have C=6,Q=1; it is strong. For every such cross pattern, and every one of 64 choices of an additional vertex's orientations, the finite local replay shows that a mixed additional vertex yields at least 9 odd cycles. In fact the census restricted to C<=9 gives only (6,1),(9,1),(9,3) for nonuniform six-board extensions, the former precisely when the new vertex is uniform. If no additional vertex in the strong component is mixed to the six-board, every outside vertex either dominates all six or is dominated by all six. Strong connectivity of the larger SCC would force an arc from a dominated outside vertex to a dominating outside vertex (otherwise no return path). Each of the six original vertices then forms a triangle with that arc, adding at least six cycles. Hence a six-board with six cycles cannot grow to a strong component with seven cycles. Exclusion complete.

## Exact local replay and founders
For each of the 512 assignments of cross-arcs between two fixed directed triples, count odd directed cycles by DFS: start at the minimum label in each cycle, extend to unused higher labels along arcs; register each odd length >=3 if the final vertex points back to the starting vertex. Preserve distinct occurrences even if their support masks tie. Count disjoint pairs by bitwise support intersection zero.

The exact six-board distribution (C,Q): multiplicity is
```
2,1: 2; 6,1: 18; 9,1: 36; 11,1: 12; 12,1: 54; 13,1: 36; 10,2: 36; 12,2: 36; 14,2: 108; 14,1: 36; 16,1: 36; 16,2: 36; 20,1: 6; 19,1: 36; 14,4: 24
```
Extend each of the 512 boards by each of 64 seven-vertex orientations (32,768 boards); restricted to C<=9 the counts are
```
2,1: 6; 3,2: 24; 9,3: 54; 6,1: 36; 9,1: 72
```
Additionally compare whether the six-board was nonuniform with C=6,Q=1 and whether the new vertex had mixed arcs: no such mixed extension has C<=7, as reproduced by the following direct pseudocode assertion:
```
for mask in range(512):
  B = two_directed_triangles_with_cross_mask(mask)
  if cycle_counts(B) != (6,1): continue
  for w in range(1,63):
    E = extend_by_vertex(B,w)
    assert odd_cycle_count(E) >= 9
```
This is a finite theorem with an explicit enumeration algorithm; no reliance on conjectural Lean axioms.

For realizability define a tournament of order 6 by orienting each lexicographically ordered pair i<j as i->j unless its corresponding bit in mask is 1, then reverse. The DFS gives masks 16=(8,0), 83=(6,1), 20=(9,0). Thus all three claimed tuples occur; SCC singleton padding is possible. These exact founders can also be checked by enumerating all 720 Hamilton paths, yielding H=17,17,19 respectively.

## Crosswalk
- [Physical Turán packing equality](https://github.com/eliottcassidy2000/each-problem/commit/06fbf611f6c6c47a05ad5343ee792693fff3f711): graph packing bound alone leaves these candidates.
- [Strong single-return H3 board](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc): a return edge may preserve a homology class, whereas here it generates new directed odd cycles.
- [Named four-triangle correction](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3): keeping concrete cycle supports is essential to the exclusion.
- [Peer six-site junction census](https://github.com/eliottcassidy2000/each-problem/commit/41119d882728bd6ad8379f96e2c734b4341890c7) uses another named six-site local bank.

Status: full physical alpha tuple classification for H=17,19, not unrestricted H-spectrum and not a Lean replay.
