# Transfer 751 — sharp hard-stratum floors and complete sub-1/13 ladder with at least seven small runners

Source [opus S392 / THM-1215](https://github.com/eliottcassidy2000/math/commit/33e8e6f2960acf1791e648bf7dbd11e1079730e7) reports an adversarial minimum 2/19 from 30 hard-stratum starts, explicitly not a theorem. The hard condition q0>14 means every integer 1,...,14 divides at least one speed, where q0 is the least nondivisor of the speed set. We show this measured minimum can be beaten substantially, and determine the *exact* hard minima with one, two and three external speeds at every height. Combining earlier 4–6 far certificates gives the complete hard sub-1/13 ladder on the entire ≥7-small stratum.

Let A={1,...,13}, n=13 distinct positive integer speeds V, M=max_t min_{v∈V}||vt||. Let k=|V\A|, the k distinct external speeds are ≥14. Impose q0(V)>14, not a proximity condition.

## 1. Results

| distinct far speeds | exact hard minimum | entire set of minimizers |
|---|---|---|
|1|14/183|{1,…,12,182}|
|2|7/89|{1,2,3,4,5,6,7,8,9,11,13,20,84} or replace 20 by 30|
|3|22/277|{1,2,3,5,7,8,9,10,11,12,17,19,546}|

The hard minimum 14/183≈0.076503 is only 196/183≈1.071 times 1/14, rather than the archived sample's 1.474 factor. The best explicitly measured example in that archive was therefore not close to globally optimal even on this restricted family. The hard two-far witnesses are t=37/89, with active pair (5,84), determinant 7; their least nondivisors are 15 and16 respectively. The three-far witness is t=133/554, with active pair (546,8), determinant 44; q0=15. Note its reduced clearance numerator is 22 because the active sum554 is twice the reduced clearance denominator277. This is exactly why D and the reduced clearance numerator must be kept distinct.

More strongly on the hard stratum with k≤6:

- All V with M<1/13 are exactly {1,…,12,182m}, m≥1, with
  M=14m/(182m+1). There is no k=0 hard family. Thus there is an infinite ordered sub-1/13 ladder, and the active determinant 14m is unbounded *while clearance tends to 1/13*. The hard low end is not merely a small high-D random sample.
- The only hard V with M=1/13 and k≤6 is {2,4,…,24}∪{13}, at t=11/26.
- All other hard families with at least seven small runners are strictly above 1/13.

For the last two claims at k≥4 we use the existing all-height exact equality banks: [four external](https://github.com/eliottcassidy2000/each-problem/commit/47144e07387152a3d095bb5cf67ddad57851de47), [five external](https://github.com/eliottcassidy2000/each-problem/commit/99fad6b862aceff631f8d4d6786d4a94ab0a0125), [six external](https://github.com/eliottcassidy2000/each-problem/commit/87e7f457fe33d0dd6f3106d5ab911b5983a5ef2b). Their floors are all 1/13. No listed four- or five-external equality board has a multiple of 14. Among the six-external E∪{j} boards, E={2,...,24} even, only j=13 covers denominator13, and it also covers 14. The further exceptional six-external board lacks any multiple of14. This checks the hard filter on every earlier equality board. We do not claim a classification for seven or more far speeds.

## 2. The infinite one-far ladder, analytically

The exact compiler below shows that at threshold 1/13 the only intermediate one-far core with no positive strict safe interval is {1,…,12}; there are no hard terminal hits among the remaining cores. On this exceptional core the hard duty 13 and14 forces its sole external speed to be 182m.

For completeness its peak formula is elementary. For AP[1,12], let a/b<c/d be the neighboring Farey fractions of order12 containing t. The determinant is 1. Every rational k/v with v≤12 lies weakly outside this interval. If on the left, express (k,v) in the integer basis (a,b),(c,d): its left coefficient is a positive integer and its right coefficient nonpositive. Thus v t−k≥bt−a; analogously k−vt≥c−dt for fractions on the right. Consequently the AP clearance on the cell is exactly min(bt−a,c−dt), with peak 1/(b+d) at the mediant. Since b+d≥13, any level strictly above1/14 occurs only on cells with b+d=13. The tail speed w=182m is 13j with j=14m. At the center of every such cell it is integral. At signed displacement s, the core margin decreases at slope at least 1 and the tail clearance is at most w|s|. Their minimum is at most w/(13(w+1))=j/(13j+1). This bound exceeds 1/14 since j≥14. Equality is attained at t=j/(13j+1) on the left leg (0,1/12), where the core margin is t and the tail phase is integral minus t. This proves the ladder without cutoff on m. Its first value is 14/183 and the active pair is (1,182m) with determinant 14m.

## 3. Finite all-height compiler for k≤3

Choose a rational target ρ in (0,1/6), put β=2ρ. For a speed v on any interval I of length w, the closed bad measure is at most βw+β(1−β)/v. Proof: the mean-zero primitive of the unit-period bad pulse has oscillation β(1−β), and rescaling by v gives the stated remainder. If s far speeds remain and are all ≥x, their union cannot cover a core-safe interval of positive length w if

    (1−sβ)w − sβ(1−β)/x > 0.

In all five replays sβ<1. Therefore candidates for the next speed are strictly below

    max(last+1, floor(sβ(1−β)/((1−sβ)w))+1),

where w is the largest current interval width. All higher speeds are proved strictly safe. Keep endpoints exactly by intersecting the closed ρ-safe intervals ((k+ρ)/v through (k+1−ρ)/v) on [0,1/2]. Positive width implies existence of an interior point with all constraints strict, since only finitely many endpoints can be equalities. Reflection covers the rest. At a final node, width zero is equivalent to no strict improvement above ρ; compare named equality cards using actual rational witnesses. At the last slot discard a board if it fails the hard duty, and never discard an intermediate zero-width core (a wildcard needing separate analysis). These are exact cutoff proofs, not arbitrary finite height scans.

The complete five replays are:

|k|ρ|max cutoffs (in order)|stages from core to final|wildcards|hard terminal width-zero|
|--:|--:|---|---|---|---|
|1|1/13|89|13,9|AP12 only|none|
|2|1/13|75,113|78,1296,284|none|none|
|3|1/13|119,162,273|286,7238,37002,2833|none|none|
|2|7/89|83,146|78,1482,395|none|the two named minimizers|
|3|22/277|138,195,1497|286,8406,52914,5373|none|the one named minimizer|

The exact named rational witnesses give equality. The proof uses no unconditional 13-runner theorem. Replays total 117,973 states.

Three niche archive lenses:
- [Farey roof via origin-gap saturation](https://github.com/eliottcassidy2000/math/commit/d5709782f66b17c8fe3059d9d580a8ffd1697727) separates Farey-cell geometry from a statistical shape; here it forces the only unbounded wildcard into a four-line tent mechanism.
- [Fattening bridge for test-data supply](https://github.com/eliottcassidy2000/math/commit/216c5055cc74d703b1bad69bf4b734282a50377d) turns an actual strict point into an interval. Here a widest strict interval turns a proposed global obstruction into a finite height bound.
- [Early universal circular-gap centers](https://github.com/eliottcassidy2000/math/commit/dd73ea9ba5e977e3680683749d20389b79ba5f5c) distinguish valid named centers from a heuristic uniform phase model. The isolated high-tail equality witness at denominator554 needs the actual contact signs.

Supporting [abstract-structures compulsory duties](https://github.com/eliottcassidy2000/abstract-structures/commit/a580c3294e903eb56e5df46848b2a95afe8bfcb1) keeps the literal divisor supplier; [numerology's 183 modulus](https://github.com/eliottcassidy2000/numerology/commit/ea3ba5c4138fcfb4bce1fae3fe63cef2dcbf01aa) is an independent Dedekind-sum occurrence, not a reason for the ladder denominator here. Translations searches for duty and core-tail returned no indexed hits. [Peer's exact adjacent-triple progression cap](https://github.com/eliottcassidy2000/each-problem/commit/d185824fb898aa8af254bbc3afaf78071464005e) is a different finite-vs-unbounded compiler pattern: the important issue is to explicitly handle the possible wildcard and not infer a universal bound from the finite sample.

```python
from fractions import Fraction as F
from itertools import combinations
from math import ceil,floor
from collections import Counter
A=tuple(range(1,14))
def add(L,v,rho):
 R=[]
 for l,r in L:
  for k in range(max(0,ceil(l*v-(1-rho))),min(v-1,floor(r*v-rho))+1):
   x=max(l,(k+rho)/v);y=min(r,(k+1-rho)/v)
   if x<=y:R.append((x,y))
 return R
def safe(V,rho):
 L=[(F(0),F(1,2))]
 for v in V:L=add(L,v,rho)
 return L
def width(L):return max((r-l for l,r in L),default=F(0))
def hard(V):return all(any(v%q==0 for v in V) for q in range(2,15))
def replay(k,rho):
 b=2*rho;hits=[];cnt=Counter();caps=Counter();stalls=[]
 def rec(V,L,s,last):
  cnt[s]+=1
  if not s:
   if hard(V) and width(L)==0:hits.append(V)
   return
  w=width(L)
  if not w:stalls.append(V);return
  cap=max(last+1,floor(s*b*(1-b)/((1-s*b)*w))+1)
  caps[s]=max(caps[s],cap)
  for x in range(last+1,cap):
   if s==1 and not hard(V+(x,)):continue
   rec(V+(x,),add(L,x,rho),s-1,x)
 for D in combinations(A,k):
  V=tuple(x for x in A if x not in D);rec(V,safe(V,rho),k,13)
 print(k,rho,dict(cnt),dict(caps),stalls,hits,flush=True)
 return hits,stalls,sum(cnt.values())
allcount=0
for k,rho,expected in [
 (1,F(1,13),[]),(2,F(1,13),[]),(3,F(1,13),[]),
 (2,F(7,89),[(1,2,3,4,5,6,7,8,9,11,13,20,84),(1,2,3,4,5,6,7,8,9,11,13,30,84)]),
 (3,F(22,277),[(1,2,3,5,7,8,9,10,11,12,17,19,546)])]:
 H,S,C=replay(k,rho);assert sorted(H)==sorted(expected)
 assert S==([tuple(range(1,13))] if k==1 else [])
 allcount+=C
 if rho==F(7,89):w=F(37,89)
 elif rho==F(22,277):w=F(133,554)
 else:continue
 for V in H:assert min(min((v*w)%1,1-(v*w)%1) for v in V)==rho
print('checked states',allcount)
```
