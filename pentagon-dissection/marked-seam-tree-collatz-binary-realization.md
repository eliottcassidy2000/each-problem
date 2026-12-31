# A marked Collatz realization of the thirteen-seam pentagon tree

2026-12-31. This extends the team's exact reconstruction, not the unpublished animation mesh.

Sources: [reconstruction](https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/contractible-four-sets-exact-reconstruction.py), [independent exact coverage and collapse replay](https://github.com/eliottcassidy2000/each-problem/commit/89c907ccfafdab8ce0c662d531a6627bbb606adc).

## The marked seam quotient
Contract the eleven base components C1,...,C11. The four off-base junctions are J251,J308,J501,J534. The exact quotient reads, per stroke:
```
1 C2-C8
2 C3-J251
3 C1-C2
4 C4-C2
5 C1-C5
6 J308-C6
7 C10-J534
8 J251-C2
9 C11-J534
10 C2-J308-C7
11 J501-C11
12 C2-C11
13 C9-J501
```
The resulting 15-vertex graph has 14 edges, is connected, and hence is a tree. Each stroke owns a bridge. Therefore no proper subset reconnects the base; the independent subset replay checked all 8192 possibilities. The reconstruction's 13 supporting lines are distinct. In the relative interior of each off-base bridge, a small open segment of the final closed set is only a line. Any finite straight-segment repair within that same final set has to cover a nontrivial subinterval of every such bridge in order to connect. One straight segment cannot cover subintervals on distinct lines, so at least 13 are needed. This is a minimum inside the fixed final set, not a ruling out of different routes through the wider boundary graph.

Reproduction of the quotient: decode scaled-by-320 coordinates in the source's ordered quadratic coefficient field t^2=1-t. Sort all polygon-edge and stroke endpoints lexicographically by their real coefficient pair in the basis (1,z), with z the fifth root; J labels are zero-based indices. Split edges at every listed vertex on them; union elementary polygon edges and number components by least endpoint index. The existing exact crossing audit ensures no missing proper crossings. Map base vertices in each split stroke to C labels. Check distinct support lines by exact collinearity.

## A necessary trivalent resolution, then actual arithmetic arrows
C2 has degree six, so this tree cannot be literally embedded in the shortcut Collatz inverse graph (maximum degree three away from the 1↔2 cycle), even by subdivision. Replace C2 by a path a-b-c-d, attaching {C8,C1} to a, C4 to b, J251 to c, and {J308,C11} to d. Root at C8. Contracting the three added edges recovers the seam tree. The resolved tree has 18 vertices and maximum degree three.

For T(n)=n/2 (n even), T(n)=(3n+1)/2 (n odd), start at 8 in its known basin. At a marked n≡2 or 8 mod 9, the inverse branches start with 2n and (2n-1)/3. The latter is a positive odd integer. Continue on each branch by doubling to its first marked residue. On the first branch the residue orbit is 2→4→8 or 8→7→5→1→2, so it needs 2 or 4 steps. On the second branch the child residue is respectively one of {1,4,7} or {2,5,8}; at most 3 doubles are needed. Each marked-to-marked edge has length 1–4. Distinct child subtrees cannot collide, because each integer has exactly one forward parent, and the basin branch rooted at 8 has no directed cycle. This embeds the full rooted infinite binary tree as a subdivision, and hence any rooted binary subtree. All of its integers already reach 1; no new claim about arbitrary starting values.

Here is the concrete embedding of the resolved seam, independently replayed arrow by arrow with no collisions (50 distinct integer vertices).
```
C8-a     8 16 32 64 128
a-C1     128 256 512
a-b      128 85 170
C1-C5    512 1024 2048 4096 8192
b-C4     170 113 226 452
b-c      170 340 680 1360 2720
c-J251   2720 1813 3626
c-d      2720 5440 10880
J251-C3  3626 7252 14504 29008 58016
d-J308   10880 7253
d-C11    10880 21760 43520 87040 174080
J308-C6  7253 14506 29012 58024 116048
J308-C7  7253 4835
C11-J534 174080 116053 232106 464212 928424
C11-J501 174080 348160 696320
J534-C10 928424 1856848 3713696
J501-C9  696320 1392640 2785280 5570560 11141120
```

## Banach and the hyperbolic heptagon
The vertex-edge graph of the regular hyperbolic {7,3} tessellation is cubic. Its graph universal cover is the infinite 3-regular tree (not the 1-skeleton itself, which has heptagon cycles). Rooting a branch of the cover makes precisely the full binary tree above. Thus there is a common combinatorial object prior to imposing the arithmetic labels or the geometric heptagon relations. This does not assert that quotienting by face relations preserves arithmetic labels.

On a rooted tree assign length λ^j to an edge from depth j to j-1, λ>1. The parent map fixes the root and is 1/λ-Lipschitz on vertices: every path edge either maps to an edge of length λ^(j-1) or collapses at the root. The metric is complete because distinct vertices have distance at least λ. Banach therefore yields the unique root fixed point. In the arithmetic embedding this applies to marked parent steps, each representing at most four real shortcut iterations. Its hypotheses require a globally defined rooted tree (or an independently proved, proper contracting metric on all integers). Merely extending a physical drawing or a contraction of a known basin does not establish these hypotheses for Collatz globally.

A meaningful next task is a minimum straight-seam repair through the intersection of all four pulled-back boundary graphs. Separately, arithmetic coverage would require every positive integer to enter a rooted branch (or a globally defined decreasing, proper height). Neither follows from the graph universal cover.
