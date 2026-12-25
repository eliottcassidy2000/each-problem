# Budget25: all remaining disconnected twelve-menu carriers excluded

Continues the [nine-site plus triangle split closure](https://github.com/eliottcassidy2000/each-problem/commit/bf7f038f904d5dd59784e528d946f668b3817ce4) and [K7+K6 rectangle proof](https://github.com/eliottcassidy2000/each-problem/commit/fb300428dff6db4da19a22c94b4d4220a520a6aa). The only remaining disconnected 36-edge, rank11, twelve-menu carriers are rank pairs (7,4) and (8,3), i.e. 8+5 and 9+4 sites. Both are excluded here analytically with small exact count tables, leaving the single connected twelve-site carrier. Not unrestricted Erdős #151, nor entire budget25 closure.

## A. Eight plus five sites

Use complementary pairs of balanced 4-shores on the 8-site large component (35 columns) and 2-shores of the 5-site small (10). The exact failure counts are the same upper counts as K7+K6: large one-edge 15, two-edge ≤7, pure three-edge ≤3 (four-tree1). Small one-edge4, two-edge ≤2 (incident1), pure three-edge ≤1. As before p,q pure large/small, r split 1+2, s split 2+1. Large component has E=3p+r+2s between26 and28 (capacity28, small cap10). p+q+r+s=12. The rectangle incidence margin, using true pure-big sum P≤3p, is at most 10+5q−3pq−2s. Exhausting the small integer equations leaves the following nonnegative cases:
```
p q r s E margin
5 0 2 5 27 0
5 0 3 4 26 2
6 0 2 4 28 2
6 0 3 3 27 4
6 0 4 2 26 6
7 0 3 2 28 6
7 0 4 1 27 8
7 0 5 0 26 10
8 0 4 0 28 10
```
For all, q=0 and margin≤10, so every pure large menu has maximum3 failure columns (else deficit20), each r small pair disjoint (else deficit15). Write U for union of pure-large failure masks, V its complement among the 35 columns. Pure overlap charge is 10(3p−|U|). For each r edge, its bad mask W has 15 columns; every intersection with U contributes two duplicate incidences because its small pair fails in two rows. Sum these charges over r menus even when multiple overlap the same cell (each extra failure is separately counted beyond the pure failure).

No two distinct edge bad masks can have intersection >7 (the joint failure test is a two-edge forest). Dual formulation: the separating-shore bank of any two different edges has at most12 columns (10 if incident). Thus if p≥5 and pure masks disjoint (|U|≥15), at most one edge can have W∩U empty; otherwise all U would separate both of two edges, impossible. If p≥7 and pure masks disjoint, every W meets U because |V|≤14. If overlap occurs, margin≤10 permits at most 1 missing pure union column, and consumes all10.

- p=5: pure masks disjoint, at least r−1 mixed edges meet U, giving ≥2(r−1), strictly exceeding margins0,2.
- p=6: pure masks disjoint, |V|=17. If no W misses U, r edges charge≥2r strictly above margin2r−2. If one W lies in V, any other distinct W' has |W'∩V|≤7+2=9, so meets U in ≥6 columns and alone charges≥12>margin. There are at least two r edges.
- p=7, pure disjoint: |V|=14. If W meets U exactly once, then V⊂W. At most one such W exists (two distinct W intersect in ≤7). Thus charge≥2(1+2(r−1))=4r−2>2r=margin. If pure overlap occurs (at most one column), |V|=15 and all slack spent; two distinct r masks cannot both lie in V, so there is an extra charge.
- p=8: |V|≤12 even allowing one overlap, so every W meets U in ≥3 columns, charge≥6r>margin10.

Thus the 8+5 split fails in all cases. No search of physical forests is required. Integer table obtained by looping over p,q,r,s≥0≤12; exact failure-mask counts are simple coefficient counts on part sizes, not numerical approximations.

## B. Nine plus four sites

Large component has 30..32 edges, small 4..6 because it is bridgeless and connected (rank3). Use the 126 four-shores of nine sites and only three complementary balanced 2-cuts of four sites. On the large side:
  one-edge bad56, two separate edges bad26 (incident21), pure three forest bad≤12.
On the small:
  every singleton cut serves any two disjoint edges; every balanced cut leaves exactly one perfect matching uncut. Each single small edge is uncut at exactly one balanced cut, each pair of disjoint edges also at exactly one, adjacent pair at none. Pure three-edge forests must be trees on four vertices, so always served by every nontrivial cut. Therefore for each of the three balanced small cuts, the necessary K9 coverage of its residual menus charges at most 12p+56r_j+26s_j, where r_j,s_j are the counts of mixed menus whose small edges all remain uncut. Need ≥126 on each. Since r+ s menus can be assigned to at most one column apiece, and 3q+2r+s∈{4,5,6}, the integer cases narrow to:
 p=7,r=1,s=4,q=0; p=8,r=2,s=2,q=0; p=9,r=1,s=2 or r=2,s=1 or r=3,s=0, q=0.
Here is the full logic. p≤6 impossible by summed charge 36p+56r+26s<378; p≥10 leaves ≤2 mixed menus, one balanced cut is free. For p=7 each column without r needs ≥2 s. With 4..6 small edges and p=7, only r1 s4 can distribute the needed 2+2 s. For p8 same threshold (≤1 s unable), only r2 s2. For p9 each column needs at least one mixed menu, so q=0 and r+s=3, r≥1 to spend ≥4 small edges. In every surviving case the r pairs must be disjoint: otherwise a balanced column loses a needed activation, leaving one under-covered. Moreover their small pairs occupy distinct uncut perfect matchings.

Let V be the K9 four-shores serving every pure large menu. |V|≥126−12p.

- p7,r1,s4: small side uses all six K4 edges; r occupies one perfect matching and the four s edges occupy the remaining C4 with two opposite edges per other balanced column. Any cut in V must leave at least one s failure in each opposite pair, otherwise one of those two balanced cuts serves everything. Every singleton small cut serves r; if at most two of the four s menus fail in the large component, they must be adjacent edges in C4 (one per opposite pair) and a singleton at their common vertex serves both. At least three s menus must therefore fail in K9 for each cut in V. Their summed failure counts ≤4·26=104, whereas 3|V|≥3·42=126. Contradiction.
- p8,r2,s2: r pairs occupy two perfect matchings, s edges the third. A singleton small cut always serves both r pairs and at least one s edge. If either s menu is served in K9, choose one of the singleton cuts intersecting the other s edge to serve everything. Thus V sits inside the simultaneous failure mask of the four distinct big edges of both s menus. A simple 4-edge graph has rank≥3 and contains a three-edge forest, whose bad mask ≤12 on four-shores. But |V|≥30.
- p9,r1,s2: the small component has 4 edges and is connected bridgeless, hence C4 (unicyclic). It consists of two perfect matchings; r one, the two remaining edges necessarily the other. Thus only two balanced columns can have a residual mixed menu, contradicting required occupancy of all three.
- p9,r2,s1: singleton small cut at an endpoint of the one s edge serves every mixed menu, including both separated r pairs.
- p9,r3,s0: every singleton small cut serves every mixed menu. In the last two cases any cut from nonempty V gives a serving cut.

This completes the disconnected rank11 carriers. The full budget25 problem is now reduced to **connected twelve-site simple graph with 36 edges, twelve disjoint three-edge forest menus**, average degree 6, no bridge. The connected proof remains open. The unrestricted conjecture still needs a separate general selector or alternative method.
