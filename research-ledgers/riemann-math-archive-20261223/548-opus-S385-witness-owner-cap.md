# Transfer 548 — S385: finite witness branching needs a height certificate

[Archived source THM-1180, HYP-7710 and scripts](https://github.com/eliottcassidy2000/math/commit/f9032eacbd4b4e2b8fcf9222b04343f21aee66fd). Local subtraction and the final one-comb rounding test are valid; the archived speed-up is not in general a complete all-height branching rule. We give two direct obstructions, an exact fast prefix compiler, and a new finite-height two-slot propagation rule. No new unrestricted Lonely Runner theorem is claimed.

## 1. Two missing guards in the source

Write D_v={t:||vt||<=1/14}; closed bad arcs characterize failure of STRICT safe measure. On an interval [a,b], exactly the integer tooth centers k with ceil(va-1/14)<=k<=floor(vb+1/14) can meet the interval. The one-comb containment test ceil(vb-1/14)<=floor(va+1/14) is exact since distinct teeth are disjoint. These parts transfer.

The source checks midpoint by STRICT inequality. But the teeth of 15 and 13 meet at x=1/14: the former tooth ends there, the latter begins there. [x-1/1000,x+1/1000] is covered by their union, yet neither passes the strict midpoint test. This is a local statement, not a 13-runner counterexample.

The more serious issue remains even with closed inequality. The original length bound B=floor(j/((7-j)L)) is a bound on the MINIMUM remaining speed, not necessarily the speed which covers the midpoint. (Here j<7, L is the longest component.) In the archived recursion the same bound is silently applied to midpoint owners. This is not a valid implication.

## 2. An unbounded owner/cap ratio, with only three combs

Let v=7k+6>=20, w=v+1, i=(6v-1)/7. The right end r of v-tooth i and left end s of w-tooth i+1 obey
r=(14i+1)/(14v), s=(14i+13)/(14w), s-r=1/(14vw)>0.
Their unreduced mediant x=(28i+14)/(14(v+w)) lies strictly inside the gap. The distances are x-r=1/(14v(v+w)), s-x=1/(14w(v+w)). Choose delta=min(x-(14i-1)/(14v),(14i+15)/(14w)-x) and E=[x-delta,x+delta]. Its midpoint is x and delta>=1/(7w). The two low teeth cover E except in (r,s).

Take h=14(v+w)*floor(v/14), a positive multiple of the mediant denominator. The h-tooth is exactly centered at x, with halfwidth 1/(14h)>=1/(14v(v+w)); hence it fills the entire seam. Neither low speed blocks x. Thus {v,w,h} covers E but the unique midpoint owner h exceeds B=floor(3/(4|E|))<=21w/8. In fact the ratio h/B diverges linearly, since floor(v/14)>=v/28 for v>=14, so h/B>v/3. At v=104,w=105, h=20,482, cap=274. At v=1000 the owner is 1,988,994 and cap 2,626. No midpoint-owned candidate bounded by B can recover this particular completion. The same examples with just h=14(v+w) already violate the cap.

This disproves the generic arbitrary-residual interval inference used to justify the enumeration; it does NOT automatically produce a missed tight founder completion. In particular the founder neighborhoods with up to six replacements are separately closed by the heavy-window method in [Transfer 544](https://github.com/eliottcassidy2000/each-problem/commit/34e575fef3e7a68babbcefd608b77203650191e0): branch on a speed covering at least L/j of the interval's mass, using an actual bound applying to that same named speed. The archived measured speed ratios remain measurements, not correctness guarantees.

There is a more general obstruction: **every fixed finite set of real witness points has arbitrarily large common blockers.** Pigeonhole the fractional vectors (kx_1,...,kx_m) in R^m/Z^m in N^m grid boxes; a difference 1<=w<=N^m has every ||wx_i||<1/N. As N increases either witnesses are unbounded, or one bounded value occurs infinitely often and annihilates every coordinate; its multiples then work. Thus no fixed finite point sample can itself provide a speed cap. A genuine interval budget or a prior finite height is necessary.

## 3. Sound point compiler once the domain is bounded

For a rational x=p/q in lowest terms, the allowed residues are w*p mod q in [0,b] or [q-b,q-1], where b=floor(q/14) for closed bad and b=floor((q-1)/14) for strict bad. The exact complete-period density is (2b+1)/q, not always 1/7; for closed q=2 it is 1/2 and q=13 gives 1/13. Even finite-prefix density depends on phase. This is a speed-domain dual of the actual unit-ball pricing in Transfer 547, but not the same count (here w runs through ALL residues).

Let F(N;q,p,c)=sum_{w=0}^{N-1}floor((pw+c)/q). The exact count of allowed w in [0,N) is

C(N)=N+F(N;q,p,b)-F(N;q,p,q-b-1).

The difference of floor shifts is the indicator of a residue in the chosen interval (or complement); the base terms cancel. Euclidean reciprocity computes each F in logarithmically many arithmetic steps: first extract integer quotients of p,c, leaving residuals p,c<q, then if pN+c>=q, replace (N,q,p,c) by (floor((pN+c)/q),p,q,(pN+c) mod q). This standard floor-sum recurrence follows by counting lattice points under the affine line with axes exchanged; the replay implements it and checks against direct integer enumeration. Interval count is C(H+1)-C(L). Recursive bisection detects an empty subrange without scanning and lists full subranges immediately. For h hits this costs O((h+1)log(H-L+2)log q) arithmetic plus output; one can also scan when that is cheaper. Uses exact closed/open conventions. 5,000 period and 40,000 count/list assertions passed. This is a sound finite-universe implementation of the original point-branch concept.

## 4. Two-slot compatibility strengthens finite-height antichain search

In Transfer 546, a packing of j disjoint live masks when j speeds remain forces exactly one selected speed in each packed slot P_i. Every mask which intersects exactly two slots gives a clause: choose x in P_a or y in P_b from that mask. For each x, intersect onto P_b all the masks not hit by x; delete x if that intersection is empty. Delete all y with no compatible x; iterate over every two-slot bank and the existing unary propagation. This is exact support/arc consistency of the conjunction, not separately charging the same partner twice. Constraints of arity >=3 are left untouched. No solutions lost; if a domain empties, no cover.

The companion C++ uses this rule only for j<=6 (a performance choice), and repeats when any slot narrows. It agrees with earlier global exact classification at completed heights 40,64,80,90,100. At H90, 4,709,233 nodes vs 4,752,713 for previous slots, including 33,131 pair-prunes and 73,378 pair-domain reductions. At H100, 16,077,905 vs 16,229,889 nodes, with 115,564 pair-prunes and 224,503 pair-domain reductions. This is a modest node reduction, not a claimed runtime win; larger heights being replayed. The global H110 classification from 547 remains certified; H128 incomplete.

## 5. Independent archive lenses and support layers

- [S51d hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): local obstruction directions need independent global tests; here the midpoint-owner direction escapes the bounded minimum. No homology equivalence is asserted.
- [Death-star S23 dilate doublet code](https://github.com/eliottcassidy2000/math/commit/8c34c1dcaffc2b2c4e73b2121d4be5de83c4b70c): a repeated local state preserves the period, not height. Our owner multiple changes the height without changing its marked midpoint phase.
- [Klein S57 curvature/genus and Schläfli boundary](https://github.com/eliottcassidy2000/math/commit/0e412886fd046f0cc1462d1bbc504a1cca2ed297): an exact threshold separates cases; the two closed teeth touching at 1/14 are the degenerate regime one cannot discard. The tiling analogy is a question, not a runner proof.
- Peer [all-odd-modulus bridge selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798316847390289) is a different exact way to control residue coordinates via CRT and shears. A phase hitting compiler similarly retains the named modulus; arithmetic reachability does not settle absolute Hamilton realization or physical safe intervals.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): sufficient statistic vs full marked witness. [Numerology](https://github.com/eliottcassidy2000/numerology): 14 enters both the unit interval and the mediant denominator, with explicit arithmetic rather than an unexplained match. [Translations](https://github.com/eliottcassidy2000/translations): finite rational point tests translate reversibly into floor-sum counts on a bounded speed interval; no inverse translation from a point bank to continuum coverage without a height bound.

Next: combine named heavy-window mass with two-slot restrictions or apply the Euclidean count to adaptive finite-height pivot choices. Do not reuse the invalid sorted-min cap for an arbitrary marked owner.
