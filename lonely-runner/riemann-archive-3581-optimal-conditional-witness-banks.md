# S202: optimal conditional witness banks, and a sharp 27-to-28 transition

Source [opus S202](https://github.com/eliottcassidy2000/math/commit/398295efa1a76b35cfad61c36ae2b4cb143ae90f). The archived LEM-024 proof uses six extra rational witnesses for min=1 covering 13-tuples in [22]. Credit kps S127 for those witnesses and opus S202 for kernel-pure pigeonhole compilation; S203's later root audit confirms it landed. Our S200 pass supplied universal fourteen-row banks for N=22,24 and a forty-row N30 certificate. This pass optimizes the **conditional** bank, retaining the covering and minimum-speed assumptions rather than accidentally comparing it to the universal bank.

## Theorem

For 13 distinct positive speeds A subset [1,N], containing 1 and covering every divisor 2..14, the minimum number of extra fixed real witness times needed to guarantee a non-strict 1/14-lonely instant is

    N                  22    23    24
    minimum witnesses  6     6     8
    least denominator cap
       at minimum size 27    28    28

For N24, the least denominator cap of ANY sufficient bank is 27 (by previous S200 and its explicit covering obstruction at cap26), but at denominator cap27 exactly NINE extra witness times are necessary and sufficient. Admitting denominator28 drops the optimal fixed bank to eight. Every statement is exact for the named conditional domain and all fixed banks, not arbitrary adaptive strategies.

## General lower bound and equality obstruction

Write B(t)={v in [N]: ||vt||<1/14}; failure at t means A meets B(t). Covering is equivalent to meeting the seven divisibility sets C_b={v:b divides v}, b=8,...,14 (each smaller required q divides at least one of these b). Add C_1={1}. Let C be these eight constraints and let r=tau(C), the minimum size of a hitting set. All bad masks are nonempty since [1,14] has no 1/14-lonely time (15 circular points 0,t,...,14t).

For t extra fixed witness rows, tau(C union rows)<=r+t: start with any minimum hitting set for C and add one site per row. Thus success for 13-sets requires t>=14-r. If equality t=14-r holds, every successful bank has pairwise disjoint bad sets, all avoiding the union U of every minimum hitting set for C. Indeed any two intersecting rows can be hit with one additional site, or any row hit by a minimum cover saves one slot. Either would give a hitting set of size<=13, extendable to a 13-set.

For disjoint rows B_i there is a stronger exact formula:

    tau(C union rows) = t + min_{A hits C} (|A| − #{i : A intersects B_i}).

The lower bound follows by completing any fixed C-transversal with one site in each unmet row; the reverse follows by taking an optimal full transversal itself. Equivalently the budget is outside sites plus surplus sites within occupied rows. In the tight t=14-r case, every cover using r+j sites must hit at most j rows. Avoiding all minimum covers alone is only a necessary test; N24 below is the first failure.

## N22 and N23: six rows are optimal, and their denominator caps differ

Here r=8 since all C groups are disjoint. Their union U={1,8,9,10,11,12,13,14,16,18,20,22}. All six new bad sets below are disjoint and avoid U.

| N22 time | bad set | N23 time | bad set |
|---|---|---|---|
|12/25|2|13/27|2|
|9/26|3|9/28|3|
|7/27|4|6/25|4,21|
|5/26|5,21|11/28|5,23|
|4/23|6,17|4/25|6,19|
|11/26|7,19|7/24|7,17|

Thus the archived six-witness bank is optimal; the original largest denominator28 can be reduced to27 by allowing the additional bad site21 in place of singleton5. The extension to23 uses the same number of rows but cap28.

Sharpness of the denominator caps: at N22, cap26, inclusion-minimal bad masks avoiding U are
{2},{3},{6,17},{7,17},{4,19},{5,19},{6,19},{7,19},{4,21},{5,21}.
They all meet the five-site set {2,3,17,19,21}, so at most five can be disjoint. At N23, cap27, the corresponding list is
{2},{7,17},{5,19},{6,19},{7,19},{4,21},{5,21},{3,23},{4,23},{6,17,23}.
They all meet {2,17,19,21,23}. Checking reduced rational times with 0<p<=q/2 is exhaustive by reflection/periodicity. This proves the exact least denominator at bank size six.

## N24: the minimum-cover overlap costs TWO extra rows, not one

Here r=7, since 24 covers both C8 and C12. The other five groups (9,10,11,13,14) are disjoint from these and each other, and {1} is separate. Every minimum cover must include 24, so
U={1,9,10,11,13,14,18,20,22,24}.
The naïve lower bound is seven rows, but seven actually fails.

**All real-time obstruction.** Enumerate the bad masks on the half-period using each knot (14j+1)/(14v), (14j+13)/(14v) in [0,1/2], both endpoints, and one midpoint per consecutive knot interval. At knots the closed good condition is exact; between knots the mask is constant. Remove masks containing any smaller mask (a successful bank remains successful or stronger under this replacement). Of the resulting minimal masks, precisely these 18 avoid U:

    {2},{3},{4,8},{6,12},{8,16},{8,17},{6,19},{7,19},
    {8,19},{4,21},{5,21},{4,23},{5,23},{5,12,17},
    {4,15,19},{8,15,23},{7,16,23},{6,17,23}.

Exactly five seven-row disjoint selections exist. Each includes {6,12} and one of {8,16},{8,17}. (Tiny exact check on 18 rows below.) But the cover A0={1,8,9,10,11,12,13,14} has eight sites and hits these two rows. Add one site for each of the five other rows: at most 13. Contradiction. This is the precise second overlap obstruction. It rules out every seven-row bank of real times, including arbitrary denominators.

Eight rows attain the bound:

| time | bad set |
|---|---|
|13/27|2|
|9/28|3|
|7/26|11,15|
|3/25|8,17|
|4/25|6,19|
|6/25|4,21|
|11/27|5,22|
|10/23|7,16,23|

These eight sets are disjoint from each other AND from the following six disjoint compulsory groups:
{1},{9,18},{10,20},{12,24},{13},{14}.
Thus fourteen sites would be forced by total failure. This 8+6 argument needs no 13-set enumeration.

### Denominator27 costs exactly nine

Nine rows are sufficient at cap27:

    13/27,7/26,11/25,3/25,7/25,4/25,6/25,11/27,9/26.

Their bad masks respectively are {2},{11,15},{9,16},{8,17},{7,18},{6,19},{4,21},{5,22},{3,23}. They and compulsory {1},{10,20},{12,24},{13},{14} are fourteen disjoint sets.

Nine are also necessary. The following nine named 13-sets are all covering and contain1; each reduced time with q<=27 is lonely for AT MOST ONE of them. They are represented by hexadecimal bit masks (bit v−1 corresponds to speed v):

    0x3ffd,0x7fb803,0xff3403,0xf43743,0xfd3503,
    0xf037c3,0x403ff3,0x3ff803,0x8037ef.

This dual certificate requires only 115 reduced nonzero half-period rational rows to check. Hence incrementing the cap to28 really saves one physical witness; the lower bound does not rely on a numerical MILP or the original 76,781 covering-set enumeration used to discover it.

## Independent exact replay

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
def mask(N,t):
 p,q=t.numerator,t.denominator
 return sum(1<<(v-1) for v in range(1,N+1) if not q<=14*(p*v%q)<=13*q)
def bits(S): return sum(1<<(v-1) for v in S)
def rows(N,Q):
 return {mask(N,F(p,q)) for q in range(2,Q+1) for p in range(1,q//2+1) if gcd(p,q)==1}
def minimal(E):
 H=[]
 for b in sorted(E,key=lambda x:(x.bit_count(),x)):
  if not any(c&b==c for c in H):H.append(b)
 return H
U0=bits([1,8,9,10,11,12,13,14,16,18,20,22])
for N,Q,W in [(22,26,[2,3,17,19,21]),(23,27,[2,17,19,21,23])]:
 H=minimal(rows(N,Q))
 E=[b for b in H if not b&U0]
 assert len(E)==10 and all(b&bits(W) for b in E)
for N,R in [(22,[(12,25),(9,26),(7,27),(5,26),(4,23),(11,26)]),
            (23,[(13,27),(9,28),(6,25),(11,28),(4,25),(7,24)])]:
 E=[mask(N,F(*t)) for t in R]
 assert all(b and not(b&U0) for b in E)
 assert all(not(b&c) for j,b in enumerate(E) for c in E[:j])
N=24
K=sorted({F(0),F(1,2)}|{z for v in range(1,N+1) for j in range(v)
    for c in (1,13) if 0<(z:=F(14*j+c,14*v))<F(1,2)})
H=minimal(set(mask(N,x) for x in K+[(a+b)/2 for a,b in zip(K,K[1:])]))
U=bits([1,9,10,11,13,14,18,20,22,24])
E=[b for b in H if not b&U]
assert len(E)==18
P=[R for R in combinations(E,7) if all(not(b&c) for j,b in enumerate(R) for c in R[:j])]
assert len(P)==5
A0=bits([1,8,9,10,11,12,13,14])
assert all(sum(bool(b&A0) for b in R)>=2 for R in P)
C8=[{1},{9,18},{10,20},{12,24},{13},{14}]
R8=[(13,27),(9,28),(7,26),(3,25),(4,25),(6,25),(11,27),(10,23)]
C9=[{1},{10,20},{12,24},{13},{14}]
R9=[(13,27),(7,26),(11,25),(3,25),(7,25),(4,25),(6,25),(11,27),(9,26)]
for C,R in [(C8,R8),(C9,R9)]:
 E=[bits(b) for b in C]+[mask(N,F(*t)) for t in R]
 assert len(E)==14 and all(E)
 assert all(not(b&c) for j,b in enumerate(E) for c in E[:j])
S=[0x3ffd,0x7fb803,0xff3403,0xf43743,0xfd3503,0xf037c3,0x403ff3,0x3ff803,0x8037ef]
for a in S:
 v=[i+1 for i in range(24) if a>>i&1]
 assert len(v)==13 and 1 in v and all(any(x%q==0 for x in v) for q in range(2,15))
assert all(sum(not(a&b) for a in S)<=1 for b in rows(24,27))
```

## Active archive dictionary and peer link

* [Saturated zero-sum overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-saturated-zero-sum-overlap-direct-sum-amplification.md): distinct minimal atoms need not pack disjointly. Our 24-window shows a different, explicit failure: maximum packing avoiding minimum covers exists, but a near-minimum cover hits two, defeating the nominal equality budget.
* [Numerology 28: Golay coattendance Smith factors](https://github.com/eliottcassidy2000/numerology/blob/main/28/README.md) retains 28 unit factors in a marked repair-partition lattice. Here denominator28 buys exactly one fewer time. Numeral alone is not evidence; compare the two marked information-loss thresholds.
* [Two-sided coordinate marks to conjugation limit](https://github.com/eliottcassidy2000/translations/blob/main/two-sided-coordinate-marks-to-conjugation-limit.md): coordinate and dual row marks must both be retained. The witness-bank primal proof and nine-case dual obstruction are literal complementary incidence views; neither reduces to counts alone.
* [Peer cyclic alignment / forest pairing budget](https://github.com/eliottcassidy2000/each-problem/commit/9e8d6f40e7679a832d1a0c8962c06414c06a1ad0) gives a separate physical read-budget problem via hitting sets. The formula above specifies when the covering credit can be subtracted without overpricing a fixed witness.

Next: optimize fixed banks beyond N24, keeping minimum-cover and one-extra-cover overlap information. S200 already handles N30 existence with forty rows without covering; the conditional optimum beyond24 and the unrestricted LRC remain open.
