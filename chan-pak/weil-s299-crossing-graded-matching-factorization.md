# S299: highest run coefficient is a weighted matching permanent
2026-12-30, extending the [two-hole archive packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md), especially its coefficientwise matching lower envelope. Read check.py and the three distinct multiplicative mechanisms. Not a general realization theorem.

Fix any tournament T, named root v, out-neighbors O, in-neighbors I. Let E be the crossing bipartite graph of arcs o->i, o in O, i in I. Let nu be its matching number. Write A_{r+1}(z) for the generating polynomial of legal spanning exterior words with r+1 indistinguishable copies of v (no consecutive copies); give weight z to each actual O->I transition in the word and 1 to everything else. Its evaluation at 1 is the archive coefficient a_{r+1}. For r>=1 define for an r-subset X of O:
F_O(X) = number of ordered-by-endpoint disjoint path covers of O, with one nonempty path ending at each x in X and one additional arbitrary possibly empty suffix path. Similarly F_I(Y) has one nonempty path starting at each y in Y and one arbitrary possibly empty prefix. Endpoint labels are fixed, not divided by any symmetry.

**Exact theorem**
```
A_{r+1}(z) has support in [r,nu].
[z^r] A_{r+1}(z) =
 r! sum_{X⊂O,Y⊂I, |X|=|Y|=r}
      F_O(X) F_I(Y) per(E[X,Y]).
```
In particular the highest nonzero slot count a_{nu+1} equals the displayed weighted permanent sum with r=nu, with no unaccounted excursions. For nu=1 this reads a2=sum_{o->i} F_O({o})F_I({i}), and a3=0. For arbitrary r the formula is an exact leading crossing coefficient, not a formula for every word in the sector.

Proof: between successive root slots the word starts in O and ends in I; it must traverse an O->I arc. Every such arc occurring anywhere in any legal word has disjoint endpoints from all other such arcs because all exterior vertices occur once and the shores are disjoint. Hence their total number lies between r and nu. If the number is exactly r, each excursion has exactly one crossing; neither the prefix nor suffix has one. A nonempty prefix ending in I must then consist entirely of I, because entering I from O would be a further crossing. Dually a suffix consists entirely of O. The excursions themselves have O*I* form. The actual crossings select an r-matching and its order. The remaining named O paths end at its tails, I paths start at its heads, and the unused prefix/suffix are exactly the two additional paths. Conversely every such pair of covers and ordered matching glues uniquely and legally. The covers depend only on the endpoint sets, the permanent counts their matchings, and the r! orders are all distinct. At r=nu there cannot be extra crossings. Taking arbitrary chosen paths on unmatched vertices and singleton selected endpoints recovers the older matching lower envelope.

**Transitive-shore specialization.** Index each shore in its transitive order (forward arcs from smaller to larger). For X⊂O, Y⊂I,
```
F_O(X)=prod_{u in O\X} (1+#{x in X : u<x}),
F_I(Y)=prod_{w in I\Y} (1+#{y in Y : y<w}).
```
Assign each unmarked vertex to the unrestricted path or one of its eligible marked paths; all orders are unique. Thus the top slot is an explicitly weighted rectangular subpermanent of the named crossing graph. If |O|=|I|=nu=r, the top coefficient is simply r! per(E), with all endpoints marked.

**Strictness at lower slots.** Bit-row tournament [20,1,2,7,14], root0, has coefficient A2(z)=5z+5z², so the matching-weighted read really needs the grade. A second board [24,1,3,6,14] has A2(z)=9z+8z². No theorem about multiplication by 3 follows from forgetting the crossing degree.

Replay: every labeled orientation at n=3,4,5 and 100 deterministic random n=6,7 boards (LCG seed42, multiplier1664525 increment1013904223 mod2^32, choose bit30 per arc). 1,196 boards; recursively enumerate legal repeated-root words, histogram actual crossing arcs, and separately enumerate matchings, partition the two shores into the named endpoint paths plus free path, then count each path by direct permutations. 6,066 sector checks, 4,802 top-slot equalities, 1,264 strictly higher-crossing lower sectors. No conditioning on strong connectivity in this replay.

Archive lenses: named root-return ideal (S293/S295), matching lower envelope (S299), and the two-hole contrast with spanning-tree creator. The recent topological light-label return-cut criterion suggests extending this crossing grading to many marked roots; separate path capacities are needed, not only an unmarked matching number. Open: whether physically renewable exact target generators can be derived from these weighted subpermanents.
