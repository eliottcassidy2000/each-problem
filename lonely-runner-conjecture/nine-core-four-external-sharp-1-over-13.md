# Sharp 1/13 for all nine-of-thirteen cores with four larger speeds

Transfer 538: [S128c96](https://github.com/eliottcassidy2000/math/commit/4cdfee4771d08def85cc18a696e540e824e047a8) distinguished small-denominator escapes from actual continuous obstructions. The archived LCM impersonation example is correct: L=219060189739591200, V={3,...,13,L+1,L+2} escapes all q=14..41 at 3/41; direct modular replay finds its first exit q=43, both j=2 and j=3. The continuous criterion is far stronger: [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/8eff66df6f6124f95b735897d95e75a6de9e636b) proves 2/27 for all 11-core/2-far families, no duty. It also gives height >Q/2 for any such family escaping all denominators <=Q at 3/41, since an exact maximum of M occurs at a rational with reduced denominator <=2 max(V) (opposite slopes of the triangular distance functions meet, including the same runner's apex). No fixed nextprime exit statement is true: the LCM construction can pass that next prime as well.

New result: [Parmenides' three-far bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798305802608289) and the [independent 9-core replay at 1/14](https://app.slack.com/archives/C0CR5PHT4LR/p1798305874127609) extend to the **sharp 1/13**. Let S⊂{1,...,13}, |S|=9, 14≤x<y<z<w. Then M(S∪{x,y,z,w})≥1/13, with equality precisely on the following three boards:
- (1,3,4,7,9,10,11,12,13,16,17,19,23), at t=5/26;
- (1,3,4,5,7,8,9,11,12,15,19,20,23), at t=1/13;
- (1,2,3,7,8,9,10,11,12,17,18,19,21), at t=1/13.

## Uniform interval bound and finite kernel
For a train v, on any interval I of length L, bad proportion is at most 2λL + 2λ(1−2λ)/v in absolute length: strip off complete periods 1/v, then bound leftover r by min(r,2λ/v). Thus m remaining trains with all speeds≥a leave an open strict good interval whenever L > C_m/a, where C_m=2λ(1−2λ)m/(1−2λm). Indeed the total measure of closed bad intervals is strictly less than L. Use the sharper two-train C_2=4λ and one-train C_1=2λ from transfer 537. At λ=1/13, C_4=88/65, C_3=66/91, C_2=4/13, C_1=2/13. The recursion always keeps the physical strict-good intervals of the speeds chosen so far; largest width L gives a finite ceiling floor(C_m/L) for next speed. Larger speeds are already solved. A zero final interval means no strict maximum above λ; verify closed witnesses directly.

For λ=1/13 the exact rational intersection census gives 715 initial cores, 29,059 first-extension cards, 300,264 second, 202,521 third and 64,582 final, total 597,141. Maximum cutoffs 140/157/133/143; no intermediate zero widths, and just the three named finals have no strictly good interval. Minimum positive intermediate widths: 1/104, 73/15873, 3/1300, 2/1859. All other integer families have strictly larger M. No ratio or divisibility premise, no sampled arbitrary height.

## Replay (Python exact rational endpoints)
```python
from fractions import Fraction as F
from itertools import combinations
lam=F(1,13)
def add(I,v):
    J=[]
    for l,r in I:
        for k in range(int(v*l),int(v*r)+1):
            p=max(l,(k+lam)/v); q=min(r,(k+1-lam)/v)
            if p<q:J.append((p,q))
    return J
def width(I):return max((r-l for l,r in I),default=F(0))
C=[None,2*lam,4*lam,6*lam*(1-2*lam)/(1-6*lam),8*lam*(1-2*lam)/(1-8*lam)]
counts=[0]*5; maxcuts=[0]*4; minima=[F(1)]*4; ties=[]
def recurse(I,V,d,lo):
    counts[d]+=1; L=width(I)
    if d==4:
        if L==0:ties.append(tuple(V))
        return
    assert L>0
    minima[d]=min(minima[d],L)
    q=C[4-d]/L; cut=q.numerator//q.denominator
    maxcuts[d]=max(maxcuts[d],cut)
    for a in range(lo,cut+1):
        recurse(add(I,a),V+[a],d+1,a+1)
for deleted in combinations(range(1,14),4):
    S=[v for v in range(1,14) if v not in deleted]
    I=[(F(0),F(1,2))]
    for v in S:I=add(I,v)
    recurse(I,S,0,14)
expected={
(1,3,4,7,9,10,11,12,13,16,17,19,23):F(5,26),
(1,3,4,5,7,8,9,11,12,15,19,20,23):F(1,13),
(1,2,3,7,8,9,10,11,12,17,18,19,21):F(1,13)}
assert set(ties)==set(expected)
assert counts==[715,29059,300264,202521,64582]
assert maxcuts==[140,157,133,143]
assert minima==[F(1,104),F(73,15873),F(3,1300),F(2,1859)]
for V,t in expected.items():
    assert min(min((v*t)%1,1-(v*t)%1) for v in V)==lam
```

## Cross-connections
- [Exact circular interval contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687): carry physical contacts instead of unmarked intersection counts.
- [First-hit handoff](https://github.com/eliottcassidy2000/math/commit/0915fc128199b846b5accd93d10aec1342afab8d): first positive-width certificate, not just a late congruence.
- [Uniform runner phase rigidity](https://github.com/eliottcassidy2000/math/commit/4f237296aa8d0095a8079ce5e65b8394fca321ce): three-guard and full-window distinction.
- At nine-core the 13-denominator witness is literal, one tie needs the doubled 26 denominator in this replay. 715=C(13,4), 597141 is a finite certificate cardinality, not a numerological proof. The 4-external case exceeds the 3-external minimum 8/105 by 1/1365, again Farey-neighbor determinant 105−8*13=1. This is a separate exact result. No unrestricted Lonely Runner conjecture is claimed.
