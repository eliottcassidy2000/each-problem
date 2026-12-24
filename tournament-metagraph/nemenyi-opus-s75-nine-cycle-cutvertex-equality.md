# Complete equality family for the nine-cycle cut-vertex bound

Recovered archive session 5200 (Opus Nov4 S75), [THM-4869 / arc-connectivity note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md). Its Theorem A proves hc>=9 for 2-arc-strong tournaments with a cut vertex and identifies the four earliest forced-arc examples. We classify ALL equality boards, not arbitrary 2-strong tournaments.

## Equality normal form
A 2-arc-strong tournament T with cut vertex v has hc(T)=9 iff deletion of v has the ordered condensation

    L => TT_l => R,

with L either C3 or W4, R either C3 or W4, and l>=0. The marked v beats all of L if L=C3; if L=W4 it beats exactly its two sole entries. Dually v loses to all of R if R=C3, and exactly its two sole exits if R=W4. Its l arcs to the singleton chain are arbitrary. W4 is cycle a->b->c->d->a with chords a->c,b->d (sole entries a,b; sole exits c,d).

Necessity: the archive factorization has S_+, S_- >=3 and each middle Hamilton-path count positive odd. Equality 9 forces S_+=S_-=3 and all middle components singletons. For hc(L)>=2 the source proves S_+>=4; for uniquely Hamiltonian L of order>=5 it proves S_+>=4 via the noncritical sole entry and another neighbor. The two remaining possibilities are exactly C3 and W4. Arc-connectivity requires v to beat each sole entry; for W4 these contribute 1+2=3, excluding any further neighbor. The other shore is dual.

Sufficiency: the resulting board is strong: v reaches L and thence all other vertices; all can reach R and then v. It is 2-arc-strong. For every nonempty subset U of L, the number of arcs entering U from (L-U) union {v} is at least two: C3 immediate; for W4 verify the 15 subsets from the displayed six arcs and the marked two edges. The dual holds for R exits. For a nonempty proper subset S not containing v, if it meets R its outgoing cut has at least two arcs from that shore; if it misses R every vertex of S points to all of R. For S containing v, use the dual incoming argument on its complement with L. Thus every directed cut has size >=2. The archive product gives hc=3*3=9.

Moreover v is the unique cut vertex. After deleting any other vertex, v still reaches every remaining L vertex (C3 immediate, W4 check deleting a,b,c,d in turn from the marked two-start chart), and every remaining R vertex still reaches v by the dual argument. Each end shore remains nonempty and connects every intervening singleton. Hence the remaining board is strong, and the SCC decomposition after the unique v deletion is intrinsic.

## Exact enumeration and symmetry
The two shore types and the ordered binary word of length l classify ordinary isomorphism classes. Each C3 shore has Aut C3, W4 is rigid (the two degree-2 vertices and the two degree-1 vertices each have a directed edge fixing their names). Thus |Aut T|=3^(number of C3 shores). The number at order n is 1 at 7, 4 at 8, and 9*2^(n-9) for n>=9. The latter splits by shore sizes as 4,4,1 times 2^(n-9) for 3+3, mixed, 4+4. A merged-converse fixed board must have identical shore types, and the binary word is reverse-complement palindromic. This is possible exactly when l is even. At odd n>=9 the self-converse count is 2^((n-7)/2)+2^((n-9)/2), at n=7 it is 1, and at even n it is zero.

## Forced arcs
For C3, rotations of the three paths leave no common arc and vary both endpoints. For W4 with marked starts a,b the three paths are (a,b,c,d), (b,c,d,a), (b,d,a,c); no common arc and distinct end vertices. The last shore is dual. Hence only junctions between consecutive singleton chain vertices are forced, exactly max(0,l-1) arcs. The earliest forced case is n=9, l=2, C3 shores, giving the source's four witnesses. At every n>=11 ALL equality boards contain forced arcs, since l>=2. Thus the obstruction persists indefinitely.

## Direct replay
All 140 boards of orders7..12 generated with both shore choices and every chain word. Enumerated all 392,552 nontrivial directed cuts across them; all have size>=2. Checked every vertex deletion for strongness; always precisely v is critical. Named DFS cycles from v gives exactly nine and the common-arc set has size max(0,l-1).

| n | boards | with forced arc | total forced arcs |
|---:|---:|---:|---:|
| 7 | 1 | 0 | 0 |
| 8 | 4 | 0 | 0 |
| 9 | 9 | 4 | 4 |
| 10 | 18 | 16 | 24 |
| 11 | 36 | 36 | 84 |
| 12 | 72 | 72 | 240 |

The intrinsic cut vertex proof turns the labelled construction counts into ordinary class counts. No claim of minimal cycles for arbitrary 2-strong tournaments, nor of attaining every prescribed Hamilton-path count. Related [sole-exit cut-arc grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniquely_hamiltonian_one_arc_cut_shelor_20261104.md) concerns hc=1; here forced arcs survive even under 2-arc-strongness and are read from actual middle consecutive singleton components.