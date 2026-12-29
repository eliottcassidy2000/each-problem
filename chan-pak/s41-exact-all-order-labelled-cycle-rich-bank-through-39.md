# S41 transfer: exact all-order labelled cycle-rich low-height bank through 39

Historical [S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) exhaustively checked n=8 and asked whether the cycle-rich min-H≥25 could be proved at every later order. The known H=7,21 exclusions and later [Busch strong-size bound](https://github.com/eliottcassidy2000/math/blob/f2245ac814905f3305a332b341d46fa96684b2ac/05-knowledge/results/chanpak_even_odd_order_bucket_arrangement_20261209.md) provide the correct global finite reduction. Here we produce a more detailed all-order labelled count: for each H≤39, all possible active orders and exact numbers of labeled tournaments having no singleton SCCs.

A tournament is cycle-rich in the original sense iff every vertex lies on a directed triangle (equivalently all SCCs are nonsingletons, by Moon's vertex-pancyclic theorem within each strong component). This is stronger than merely having no source or sink. The odd-cycle packing formula implies multiplicativity of H over SCCs. For any strong n-tournament with n≥3, Busch's bound 5^(n−1)≤H³ forces n≤7 when H≤39, since 5^7=78125>39³. Thus every nontrivial SCC of every low-height tournament in this range occurs in a finite order≤7 bank, even when the whole tournament has arbitrarily high order by singleton padding.

## Core census

The exact labeled strong counts a_{n,h} are:
```
n=3: 3:2
n=4: 5:24
n=5: 9:240, 11:120, 13:120, 15:64
n=6: 15:1440, 17:1440, 19:1440, 23:2880, 25:1440, 27:480,
     29:2880, 31:1440, 33:2640, 37:3600
n=7: 25:5040, 27:15120, 29:10080, 31:10080, 33:15120,
     35:10080, 37:10080, 39:10080
```
This records labeled counts, not isomorphism classes or sample frequencies.

**Replay method.** Use the [all-order ten-cycle dictionary code](https://github.com/eliottcassidy2000/each-problem/commit/323fcf523a8f3552a27e5ab2493d06b94e1d8994) with cutoff H=39 instead of c=10: before building the board filter t3>19−Σ_(odd k=5..n)(n−k+1), and retain exactly the same strongness checks and literal triangle-pair count p. Then stop DFS precisely when c+2p>19, not c>10; reject before DFS if t3+2p+Σ_(odd k=5..n)(n−k+1)>19. Since n≤7 all disjoint pairs are pairs of triangles and no triple pack is possible, so H=1+2c+4p is exact. The DFS fixes the least vertex as start, includes both possible oriented orders only if actually legal (in a tournament only one direction on any given cycle), and never conflates different directed cycles on the same support. In the final accepted-count line set the dictionary key to H instead of (c,p). All remaining orientations through order seven were enumerated exactly; these are not inferred from the prior c≤10 scan.

## Exact all-order convolution

Let B_h(n) count all labeled tournaments of order n with H=h and no singleton SCC, allowing the empty object B_1(0)=1. The SCC order is canonical, so
    B_h(n)=Σ_(d|h,d>1) Σ_s binom(n,s) a_{s,d} B_(h/d)(n−s).
The first factor chooses actual labels of the first strong component, the second its orientation, and the remaining orientation is uniquely the ordered chain of later components. Thus no SCC permutations or isomorphism factors may be divided out. Dynamic convolution yields the following complete bank h : (active order, labeled count):
```
1: (0,1)
3: (3,2)
5: (4,24)
9: (5,240) (6,80)
11: (5,120)
13: (5,120)
15: (5,64) (6,1440) (7,3360)
17: (6,1440)
19: (6,1440)
23: (6,2880)
25: (6,1440) (7,5040) (8,40320)
27: (6,480) (7,15120) (8,53760) (9,13440)
29: (6,2880) (7,10080)
31: (6,1440) (7,10080)
33: (6,2640) (7,15120) (8,26880)
35: (7,10080)
37: (6,3600) (7,10080)
39: (7,10080) (8,26880)
```
Here 7 and 21 are absent as independently known. For every n≥8 every cycle-rich tournament has H≥25, as S41 anticipated; at n=8 equality has exactly 40320 labeled realizations, the two ordered strong four-vertex H=5 blocks (this also matches the old exhaustive count). At n=9 its minimum through the exact bank is 27, attained by three directed triangles, with 13440 labeled realizations. At n≥10 no cycle-rich H≤39 is possible. These are all-order consequences because each core has order≤7.

For unrestricted labeled tournaments let A_h(n) count all orientations with H=h. Add the singleton first-component term:
    A_h(n)=n A_h(n−1)+Σ_(d|h,d>1) Σ_s binom(n,s)a_(s,d) A_(h/d)(n−s),
with empty initial data A_1(0)=1 and other A_h(0)=0. This now determines the exact labeled low-height multiplicity at *every* order, not merely active order or an eventual polynomial in unlabelled isoclasses. Equivalently the ordinary generating series for A_h(n)/n! is the corresponding ordered core series times the singleton-run factors (1−z)^(-1).

A historical correction worth recording: the older S41 sampled assertion c=8,p=3 conflicts with the complete c≤10 dictionary. On c=8 the only strong-core second coefficient is 0, and any nontrivial SCC split produces at least 1·7=7 disjoint pairs. Thus p=3 cannot occur on any actual full odd-cycle conflict graph, likely a legacy cycle-read normalization error. The historical c=8,p=1 and c=10,p=0 gaps remain true.

Archive bridges: [S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) gave the n=8 hard-case count, [even/odd labelled panels and Busch bound](https://github.com/eliottcassidy2000/math/blob/f2245ac814905f3305a332b341d46fa96684b2ac/05-knowledge/results/chanpak_even_odd_order_bucket_arrangement_20261209.md) bounds the strong support, and [strong tournament long-cycle envelope](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/strong-tournament-packing-long-cycle-envelope.md) supplies the early exact cutoff. This is a low-height labelled enumeration theorem with a mathematical size fence, not an unrestricted Chan–Pak proof or claim that the unlabelled global spectrum is now known.
