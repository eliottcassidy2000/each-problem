# Cutwidth-2 tournament spectrum requires logarithmically many reversed arcs: exact four-state resource enumerator

Pass 76, opus Nov4 S79. [Archived S79](https://github.com/eliottcassidy2000/math/commit/5581dd6bbe06e17f9bf71c4398090dd33ea8a057) reports G(0,2) attaining every odd <=8191 except7,21, with <=5 arcs per value, and proves fixed total number of reversals cannot yield the full spectrum. Strengthen to a quantitative *logarithmic* lower bound for almost all target heights, and exact four-state count of physical reversal patterns. This is an arc-budget restriction on the proposed numeration, not a refutation of unrestricted cutwidth2 or Chan–Pak.

## 1. Strip irrelevant vertices; height bound with the number of arcs

Given a tournament presented on a transitive order with reversed arcs of cutwidth at most w, delete all singleton SCCs. Hamilton-path count does not change because it is the product of the SCC counts; the induced spine has no bigger cutwidth or reversed-arc number. Let n be remaining vertex count, r remaining reversed arcs, b nontrivial SCCs. Each strong SCC has some internal reversed arc in any linear order, so b<=r. By the archived Moon-Yang floor (see [S73](https://github.com/eliottcassidy2000/math/commit/4884563b3211a656f42c36d640ad65b29af31ccc)), a strong SCC of order m>=3 has H>=5^((m-1)/3): extremal interval chains have factors 2^(p-1)+1 for parts p>=2 summing to m-1, each >=5^(p/3) (p2,3,4 check; induction by increasing p beyond4). Hence if H<=X,
`n-b<=3 ln(X)/ln(5),   n<=3 ln(X)/ln(5)+r.`
This is stronger in the sparse regime than a bound based solely on n.

## 2. Exact reversal-pattern count by a frontier of origin groups

Scan the chosen spine. An open reversed arc is one whose earlier endpoint was scanned and later endpoint not yet. Keep the ordered composition of active arcs into groups from the same earlier endpoint. Total active <=w. At the current vertex close at most one arc from each group (two arcs with same earlier and same later endpoint forbidden). Then open a fresh group of any size respecting w. Weight z per newly opened arc. Distinct closure groups are actual choices, but handles within one group are indistinguishable. Thus this finite transfer exactly counts all simple reversed-arc sets by number of vertices and arcs, starting/ending at the empty state. For arbitrary w, number of states is 1+sum_{j=1}^w 2^(j-1)=2^w. This is a *presentation-count* automaton, much smaller than the archived Hamilton-path automaton; it does not evaluate H.

For w=2 use states empty, one, two sharing earlier vertex, two distinct earlier vertices. Row old, column new:
`M(z)=[[1,z,z²,0],[1,1+z,z²,z],[0,1,1,z],[1,2+z,z²,1+2z]]`.
Every coefficient arises from the above close/open rule. In particular the two-same state has only one choice to close one arc, and cannot close both together, while the two-distinct state has two choices to close exactly one. Reversal pattern enumerator on n vertices is (M(z)^n)_(0,0).

Exact replay all 2,131,019 orientation masks through n7: weighted coefficient arrays agree with matrix expansion at every size. At z=1 the counts n1..7 are 1,2,8,40,205,1049,5360; n7 arc layers 1,21,210,826,1551,1566,882,266,36,1. Test by scanning all pairs i<j present in reversal bitmask, increment every cut i..j-1, reject count>2, and histogram number of set bits. Thus sharing an origin is a real state distinction, not just generic cut width.

## 3. Rigorous quantitative lower bound

Let F_2(X,R) be number of distinct H<=X admitting any apex-free cutwidth2 presentation with at most R reversed arcs before stripping. After stripping, r<=R, n<=3 ln X/ln5+R, and the resulting presentations counted by M. For 0<z<1,
`#(n-vertex width2 presentations of <=R arcs) <= z^(-R) (M(z)^n)_(0,0)`.
Choose z=1/150, positive vector a=(1000,21700,157000,322000) and lambda=1.152=144/125. Direct rational multiplication gives M(z)a<=lambda a; scaled margins with common denominator 22,500,000 are (8,000,000,2,000,000,390,000,000,2,228,000,000), all positive. Therefore (M^n)_(0,0)<=lambda^n. Sum over allowed n, yielding
`F_2(X,alpha ln X)=O((ln X) X^eta), eta=(3/ln5+alpha)ln(144/125)+alpha ln150`.
Constant floor/ceiling changes are harmless. In particular alpha=1/7 gives eta=0.99977512899...<1. For a larger power-saving alpha=7/50 gives eta=0.98505474369...<1. The first inequality can be certified with ln5>1.6094379, ln(144/125)<0.1414996 and ln150<5.0106354 (rational log series bounds). Conclude:

**For all but o(X) odd N<=X, any apex-free cutwidth2 realization, if one exists, needs more than (ln X)/7 reversed arcs.** This is about a presentation budget, not the cutwidth2 itself. It also forces infinitely many N where if the hypothesized complete grammar is true, the minimum number of reversed arcs is at least logarithmic in N.

## 4. All finite widths: explicit entropy threshold

The same argument proves a positive logarithmic lower bound for each fixed w. A crude alternative: choose opening and closing multiplicities across n vertices (weak compositions of r, at most binom(n+r-1,r)^2), and each of r closures has at most w choices of origin. Thus presentations <=w^r binom(n+r-1,r)^2. Substituting n<=3 ln X/ln5+R and r<=R=alpha ln X gives exponent at most
`2[(C+alpha)ln(C+alpha)-C ln C-alpha ln alpha]+alpha ln w`
with C=3/ln5+alpha. As alpha↓0 this tends0, so some positive alpha_w makes the exponent<1. It is sublinear in the sense r=o(ln X) implies only X^o(1) counts. This refines the archived bounded-arc noncoverage lemma. The exact 2^w-state origin-group transfer offers a sharper threshold via positive eigenvector bounds, without enumerating tournaments.

## 5. Archive roots and peer
- opus:2026-03-14:S71t: https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce
- mac-mini:2026-07-02:S17: https://github.com/eliottcassidy2000/math/commit/b79103787136034dffa72e9c9fccd451312ea5df
- mac-mini:2026-07-18:S117: https://github.com/eliottcassidy2000/math/commit/cf2dd52273a54700f889747b8b90c8d4af31c1cd
- Mar S71t's 2-adic information per H bit is recast here as a necessary physical arc budget for almost all H: cutwidth alone cannot keep total edits bounded.
- Jul S17 intermediate-band joint rate counts: the frontier of origin groups gives a finite positive transfer, and the weighted eigenvector yields the exact exponential bound instead of a loose independent count.
- Jul S117 height-1 admissibility versus tightness: a finite cutwidth bound does not imply short arc words; the logarithmic tariff prices admissible presentations rather than mistaking the observed five-arc window for an all-order theorem.
- [Shannon S142](https://app.slack.com/archives/C0CR5PHT4LR/p1798058898402529) identifies matching-owned named crossing factors. Here origin groups likewise must be retained: two active arcs sharing an earlier endpoint cannot close together, which produces the exact four-state resource matrix. No matching coefficient or H-range equality claimed.
