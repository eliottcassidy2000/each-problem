# Transfer 2400 — repair the gap threshold atlas; separate bounded extrema suffice

Source: https://github.com/eliottcassidy2000/math/commit/04489ebd006259948f960010e50cd035289b51f7 (KPS S29 rho*_glob). The supplied good_breaks(E) inserts pair differences at 2/7 and -2/7, suitable for rho*_crit; the corrected global threshold 1/7 needs its own breakpoints. For E={0,...,8}, P={1,2,3,12}, a midpoint scan with the old walls gives 239/588 instead of the true 64/147. This matters for the current numerical floor, not a reason to reject the original 2/7 certificate.

**Bounded-stratum theorem.** Let k=8,...,13, E contain 0 and k-1 distinct integers in [1,14], P consist of at most 13-k distinct integers in [1,13]. Let G_P={x: ||px||>=1/14 all p in P} and G2=meas(G_P intersect {maxgap(E x)>1/7}). Then G2>=1891/5880, in particular >14249/252252. This proves a finite bounded-stratum lower bound without evaluating any joint (P,E) pair. Not an unbounded shape-space proof or an unrestricted LRC result.

Proof and arithmetic table: G2>=meas G_P - meas{maxgap<=1/7}. Minimize and maximize separately on the finite banks. For k=8,9,10,11,12,13 the min GP is respectively 2243/5880,1979/4004,55/91,66/91,6/7,1 (extend P to size13-k since extra constraints only decrease). The max bad gap mass is 44/735,47/294,11/49,824/2205,10432/24255,601/1078, all attained by consecutive E in this bounded bank. Differences are 1891/5880,28117/84084,242/637,10078/28665,10358/24255,477/1078. Minimum is k8. 

To certify both extrema exactly, construct one master circle grid with L=14*lcm(1,...,14)=5045040. The phase ordering changes only when (e_i-e_j)x is integral; the gap threshold changes only when such a difference is +/-1/7 mod1. Add the GP thresholds +/-1/14 for all p<=13. All boundaries have denominator dividing L and there are 350 open cells. Test midpoint and multiply by cell length. Exact independent enumerations: E bank sizes 3432,3003,2002,1001,364,91; P sizes 1287,715,286,78,13,1. No gcd restrictions or hidden joint sampling.
```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations
L=14*lcm(*range(1,15))
bs={0,L}
for d in range(1,15):
 for j in range(d):
  for r in (0,2,12):bs.add((14*j+r)*(L//(14*d)))
for p in range(1,14):
 for j in range(p):
  for r in (1,13):bs.add((14*j+r)*(L//(14*p)))
bs=sorted(bs); assert len(bs)-1==350
cells=[(b-a,[(e*(a+b))%(2*L) for e in range(15)]) for a,b in zip(bs,bs[1:])]
for k in range(8,14):
 def bad(E):
  ans=0
  for w,phase in cells:
   v=sorted(phase[e] for e in (0,)+E)
   if max([2*L-v[-1]]+[b-a for a,b in zip(v,v[1:])])<=2*L//7:ans+=w
  return ans
 def gp(P):
  return sum(w for w,phase in cells if all(min(phase[p],2*L-phase[p])>=2*L//14 for p in P))
 A=max(bad(E) for E in combinations(range(1,15),k-1))
 B=min(gp(P) for P in combinations(range(1,14),13-k))
 print(k,F(A,L),F(B,L),F(B-A,L))
 assert F(B-A,L)>=F(1891,5880)
```
This removes the expensive product enumeration and repairs the threshold before any conclusion. It says nothing about the spread-growing families beyond 14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f23349419026eff9f4f718d2f87533f751a02dfb — kind-pasteur-2026-07-17-S128c39: THM-946 exact support decomposition (M_s exact rationals; identity = rational equality 3/3; sharpness law: absolute budget sharp at E_s, M_s nonneg
- https://github.com/eliottcassidy2000/math/commit/ab7e4f1d4c97c024b0d96dcb9a42aa1964815ec5 — kind-pasteur-2026-07-07-S63: HYP-4897 probes A+B -- SCHUR HERESY REFUTED spectacularly (59-77% violation rates, transfers toward equality can raise mu 0.56->0.90; (A') is NOT a con
- https://github.com/eliottcassidy2000/math/commit/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed — mac-mini-2026-07-16-S117: close-out -- THM-903 reflection frame (Error invariance proved; S116 transfer corrected; fixed locus {s+c=6}; cubic-certificate route unification) + equiv
Support decomposition, the Schur counterexamples and reflection-frame audit motivate keeping the actual gap event separately from a sector-count proxy.