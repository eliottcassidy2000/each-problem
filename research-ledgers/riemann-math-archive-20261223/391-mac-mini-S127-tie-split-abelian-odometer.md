# Transfer 391 — tie-split walk is an Abelian chip-firing clock

Source: [mac-mini S127 archive](https://github.com/eliottcassidy2000/math/commit/30c57d6c077b0686c6129db33de6a70b2c984bec). Read both [TieSplitWalk.lean](https://github.com/eliottcassidy2000/math/blob/30c57d6c077b0686c6129db33de6a70b2c984bec/04-computation/lean/TournamentH7/TournamentH7/TieSplitWalk.lean) and [FragmentationCount.lean](https://github.com/eliottcassidy2000/math/blob/30c57d6c077b0686c6129db33de6a70b2c984bec/04-computation/lean/TournamentH7/TournamentH7/FragmentationCount.lean). The archived log reports a clean kernel run, but the pinned FragmentationCount statement arcIdx_card_le omits bounds on L and lam. For w=1,x=0,L=-2,lam=1/13 its index interval is empty and its asserted RHS is -11/13. Thus the literal universal statement is false; the reported compile status cannot certify this statement as written. This is independent of the valid downstream fragmentation statement, which assumes hL and hlam. Repair the arithmetic lemma by adding 0 ≤ wL+2lam+1, or replace RHS by max(0,wL+2lam+1). The exact closed index count is max(0,floor(wx+wL+lam)-ceil(wx-lam)+1). There is no new Lean run here (the executable was unavailable).

## Exact odometer theorem

Let n≥2, c_s be the count of vertices of outdegree s (s=0,...,n-1). A legal tie-split reverses an arc between two vertices with score s. Its score histogram effect is -2 at s, +1 at s-1 and s+1, independent of the arc orientation. No two vertices have outdegree 0, or n-1. On any tournament with a tie at s, that move is therefore legal at an interior site.

Let C count cyclic triangles. The identity C=binom(n,3)-sum_s c_s binom(s,2) counts every transitive triple once at its source. Each tie split decreases C by precisely one. Hence every maximal legal walk terminates: no tie means all scores 0,...,n-1 occur once, which forces a transitive tournament (strip the vertex of score n-1 and induct). Its length is exactly C, in agreement with the archived centered-score +8 arithmetic.

**Stronger:** every legal maximal walk fires each site s exactly
```
u_s = sum_{j<s} (s-j)(1-c_j),    s=0,...,n-1.
```
In particular u_0=u_(n-1)=0 and u_s≥0. Proof: count firings at each score; the stabilized histogram obeys 1=c_s-2u_s+u_(s-1)+u_(s+1), with zero boundary firing. Solving the integer second-difference equation from the left gives the formula uniquely (u_1=1-c_0). Its sum is C. This determines the entire score-level firing inventory even when labeled endpoints and resulting transitive orders differ. The physical operations at disjoint vertices commute; the histogram statement is stronger than a single choice of matching. It does not say every prescribed final labeled order is reachable.

## Fastest disjoint parallel rounds, an exact cellular automaton

A round consists of a set of vertex-disjoint tie splits legal at the beginning of the round. At each score choose any floor(c_s/2) disjoint pairs. Let r_s be the remaining odometer computed from the current histogram, with r_0=r_(n-1)=0. Then c_s=1+2r_s-r_(s-1)-r_(s+1). So a maximal parallel round has the exact update
```
r'_s = floor((r_(s-1)+r_(s+1))/2).
```
Boundary remains zero. This is an integer rounded heat automaton, not Rule 90; the subtractive parity bit of the neighboring sum is the local rounding loss. Unlike a scalar triangle budget, it preserves every named score-level firing debt. For any legal round using fewer pairs, the new r is coordinatewise at least this update. The floor-average map is monotone, so the maximal pairing policy finishes no later than any other legal disjoint-round policy, and its completion time is independent of pair selection. This concerns parallel tie splits only, not arbitrary arc edits.

**Worst score class:** among integer histograms with n entries and fixed total score n(n-1)/2, the balanced histogram minimizes every convex hinge sum sum_j c_j(s-j)_+. Indeed balancing any two scores differing by ≥2 can only decrease each convex hinge by discrete convexity. Hence the balanced histogram maximizes every u_s simultaneously, and by monotonicity also maximizes the optimal number of rounds. It is realized by a regular tournament at odd n and a nearly regular tournament at even n (delete one vertex of a regular tournament of order n+1). Its starting r_s is binom(min(s,n-1-s)+1,2), except at the even central pair where this same formula still holds. The worst parallel clock is therefore exactly this single deterministic automaton, for all n, with no tournament search.

The worst round count is Ω(n²): balanced C=n(n²-1)/24 at odd n, n(n²-4)/24 at even n, and a round fires at most floor(n/2) times. It is O(n² log n): drop the floors, compare with the expected residual along a simple nearest-neighbor random walk killed at {0,n-1}; expected absorption time starting at s is s(n-1-s)≤(n-1)²/4, by solving the discrete Poisson equation. In blocks of (n-1)² steps survival probability is ≤1/4 by Markov and the Markov property. Since max r initially O(n²), after O(log n) blocks the bound is <1, and integer r is zero. Finding a sharp asymptotic constant, or an O(n²) upper bound without the logarithm, remains open in this transfer.

## Exact replay

Enumerated the nondecreasing Landau score sequences (prefix sum ≥ binom(k,2) and total binom(n,2)), through n=14; 228,599 profiles. For each, constructed u, verified its sum C, nonnegativity, coordinatewise balanced domination, each histogram round and its identical floored-heat update, and the terminal total site firings. Results (n, number of profiles, maximum rounds, profiles attaining maximum):
```
2 1 0 1
3 2 1 1
4 4 1 3
5 9 3 2
6 22 4 3
7 59 7 2
8 167 7 18
9 490 11 10
10 1486 13 5
11 4639 17 10
12 14805 19 16
13 48107 25 10
14 158808 26 7
```
Reproducible core:
```python
def odo(c):
 return [sum((s-j)*(1-c[j]) for j in range(s)) for s in range(len(c))]
def clock(c):
 n=len(c); r=odo(c); rounds=0
 while any(r):
  f=[a//2 for a in c]
  c=[c[i]-2*f[i]+(f[i-1] if i else 0)+(f[i+1] if i<n-1 else 0) for i in range(n)]
  r=[0]+[(r[i-1]+r[i+1])//2 for i in range(1,n-1)]+[0]
  assert r==odo(c)
  rounds+=1
 return rounds
```
Enumerate sorted scores recursively in [previous,n-1], rejecting a prefix whose sum is below binom(prefix length,2), or whose minimum/maximum possible completion excludes binom(n,2).

## Three other lenses and literature-internal peer comparison

* [Rule 30 odd-characteristic winding assay](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_rule30_odd_characteristic_15_entropy_20261211.md), reached through [local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/archive-notes.md): the exact parity loss of the sum, rather than a ring-width analogy, is the next useful register. Can the killed heat clock be sharpened by tracking runs of rounding losses?
* [Vieta/aliquot triangular carrier](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/04-computation/vieta_perfect_aliquot_carriers_s644.py), from [numerology 8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md): the balanced initial odometer consists of triangular values, where 8u+1 is an odd square exactly. Are there any later rounds with a closed triangular carrier? This does not identify the original Pell/aliquot process with heat evolution.
* [Marked degree/book ledger nonreversibility](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md) from [translations](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md): keeping both deficits recovers total mass, not the book capacity. Here the entire odometer recovers counts of fires at each score but not the actual arcs. Can marked endpoints be added with a similarly small correction?
* Peer [quartic integer evaluation bank](https://github.com/eliottcassidy2000/each-problem/commit/7af35b68df2603291028f33d75222dd3f6901f38) separates an integral lattice from rational rank. The present inverse second difference is integral because the two boundary conditions and total score are retained; the new nonlinear floor clock is sensitive to parity after that exact linear inversion. Neither result follows from the other.

LRC(14), Chan–Pak and unrestricted Erdős #151 remain open. This is an exact tie-split/score-level result and a source audit, not a new formal verification or a Hamilton monotonicity claim.
