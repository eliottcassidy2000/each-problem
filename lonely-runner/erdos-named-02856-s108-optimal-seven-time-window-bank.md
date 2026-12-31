# Named transfer 574 — S108: the optimal seven-time window bank

Source session: [Klein S108](https://github.com/eliottcassidy2000/math/commit/98b851faba943a4fde3970986c7a14fa4ceaf3d2), logical 2856. Read the actual [WindowPack2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCWindowPack2.lean#L1-L100) declarations, the first pack header and the entire [integer KernelGate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCKernelGate.lean). Historical report: 966 rows up to 18 and 5118 additional rows up to 20, with individual rational witnesses. This is an independent exact arithmetic verification/compression, not a new Lean replay.

**Theorem (finite window).** Let C be all 13-element subsets V of {1,...,20} having gcd 1 and containing a multiple of every integer q=2,...,14. Then |C|=6084. The seven rational times

    3/22, 4/23, 5/24, 6/25, 8/25, 11/23, 1/22

cover every V in C at clearance 1/14. No bank of fewer than seven times, even arbitrary real times, can cover C. Additionally the smallest possible maximum reduced denominator among all rational witness banks is 25. Thus both objectives are attained simultaneously.

For any pair a,b with b>0, the literal integer gate is b<=14 min(av mod b,b-av mod b) for every v. Enumeration of every size-13 increasing subset of [20], gcd and divisor coverage filters, and the first passing bank time gives these counts in the displayed order: 1372,1182,1002,1520,688,256,64. Total 6084. Exactly 966 have max<=18 and 5118 have max 19 or 20.

**Cardinality lower bound is all-real, not a grid artifact.** For i=1,...,7, V_i=[14]\\{i} belongs to C: every q in 2..14 still has a multiple (if q=i then 2i<=14), and the gcd is 1 even if i=1, since 2 and 3 are present. Distinct V_i,V_j have union [14]. If a time were safe for both, all differences between the 15 circular sites 0,t,...,14t would have circular distance at least 1/14. A smallest cyclic gap is at most 1/15 (coincident sites are even worse). Contradiction. Each of the seven cards needs a different actual time. This is independent of the bank construction and hence sharp.

**Denominator lower bound.** The covered card V={1,2,3,10,11,12,13,14,15,16,17,18,19} has no rational witness of reduced denominator <=24 (all a coprime to b, 0<=a<=b/2, exact checks; period and reflection justify the restriction). There are exactly 13 such cards in C. The given bank solves them with denominator 25.

Independent integer replay below is a compact alternative to thousands of witness-specific rows (JS integer operations executed for the same predicates, not this Python script or Lean). It enumerates all the stipulated speed sets, not a sample.

```python
from itertools import combinations
from math import gcd
from functools import reduce
C=[v for v in combinations(range(1,21),13)
   if reduce(gcd,v)==1 and all(any(x%q==0 for x in v) for q in range(2,15))]
B=[(3,22),(4,23),(5,24),(6,25),(8,25),(11,23),(1,22)]
def good(v,a,b):
    return all(b<=14*min(x*a%b,b-x*a%b) for x in v)
bins=[0]*len(B)
for v in C:
    bins[next(i for i,(a,b) in enumerate(B) if good(v,a,b))]+=1
assert bins==[1372,1182,1002,1520,688,256,64]
assert len(C)==6084 and sum(v[-1]<=18 for v in C)==966
small=[(a,b) for b in range(1,25) for a in range(b//2+1) if gcd(a,b)==1]
hard=[v for v in C if not any(good(v,a,b) for a,b in small)]
assert len(hard)==13 and (1,2,3,10,11,12,13,14,15,16,17,18,19) in hard
```

The peer [isolated-wall denominator bank](https://github.com/eliottcassidy2000/each-problem/commit/00353390441cfed0258ef31bb61678b8327609ce) locates individual physical equality times. The cover here instead optimizes reuse of actual times across *different* speed cards. Three independent archive lenses: [mixed Kummer sensor set-cover](https://github.com/eliottcassidy2000/math/commit/f97ad5adc01c656267625307bb65e1a3c95cec81) selects a minimum physical bank, [private witnesses for midpoint packets](https://github.com/eliottcassidy2000/math/commit/05853e7162f858fb58fa7fcb3733305891de1987) retains a mark per incompatible requirement, and [minimum Gram witnesses on the norm circle](https://github.com/eliottcassidy2000/math/commit/da04fb3b9bf153e69b5b5a43533ea3dc82ba1753) separates a sharp finite obstruction from smaller passing tests. In this setting seven pairwise-incompatible actual speed cards provide an elementary packing dual certificate, rather than a generic set-cover search.

Scope: exact bounded-window cover only. The previously refuted finite-offset DispatchComplete cannot be inferred from any finite census, and this result does not solve the unrestricted 13-moving-runner case. Next test: extend the maximum-speed window and separate growth in bank cardinality from growth in necessary denominator.
