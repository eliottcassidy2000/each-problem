# All six certified Ly windows: sharp caps and a reversible histogram

Source [S101b](https://github.com/eliottcassidy2000/math/commit/8260ceb01587aa4e50933f5d93fc929a2c1fc440) reports the complete clean Lean build for six bounded rows. Our common-cell OR evaluation (transfers 3170-3171) covers precisely the same shape sets, then extracts maxima rather than just checking old caps. For rows11,12,13 (all tails from 1..13, containing 0), exact maxima and unique argmax are respectively:
11: 12073/17640, E=(0,1,2,3,4,5,6,7,8,10,12), next gap 1/735.
12: 688/945, E=(0,1,2,3,4,5,6,7,8,9,10,12), next gap 2753/275184.
13: 1037591/1375920, E=(0,1,2,3,4,5,6,7,8,9,10,12,13), next gap 4393/840840.
Counts 286,78,13. Combined maxima for k8..13: 2633/7350,26083/52920,45253/79380,12073/17640,688/945,1037591/1375920. Total 20254 shapes (11440+6435+2002+286+78+13). All strict improvements to archived sufficient bounds.

The full histogram register p_m=measure(M=m) is recoverable from ALL sector moments S_r, r=0..6, by exact binomial inversion:
p_m=sum_{r=m}^6 (-1)^(r-m) binom(r,m) S_r, S_0=1.
Indeed S_r=sum_{m>=r} binom(m,r) p_m; multiplying by z^r and summing gives sum p_m(1+z)^m. This linear transform has integral unit triangular matrix and integer inverse, so no torsion/characteristic artifact arises if all seven raw grid masses are used. Truncated duals only see linear functionals and can lose named sector distinctions; integer dilation preserves the full distribution but not actual times. This matches the archive's distinction between a finite certificate and physical universe completeness. No claim that any unexamined shape or all LRC14 is solved.

Reproducible exact integer Python:
```python
from itertools import combinations
from fractions import Fraction
D=5045040
xs=sorted({j*(D//(7*e)) for e in range(1,17) for j in range(7*e+1)})
weights=[b-a for a,b in zip(xs,xs[1:])]
rows={}
for e in range(1,17):
 r=[(7*e*(a+b)//(2*D))%7 for a,b in zip(xs,xs[1:])]
 rows[e]=[0 if s==0 else 1<<(s-1) for s in r]
for k in range(8,14):
 spread=16 if k==8 else 15 if k==9 else 14 if k==10 else 13
 poly,den=([10,0,0,1,0,0,10],10) if k==8 else ([18,5,0,0,2,3,0],18) if k<=10 else ([6,3,1,0,0,1,3],6)
 best=-1;second=-1;args=[]
 for E in combinations(range(1,spread+1),k-1):
  m=[0]*len(weights)
  for e in E:m=[x|y for x,y in zip(m,rows[e])]
  val=sum(w*poly[6-x.bit_count()] for w,x in zip(weights,m))
  if val>best:second,best,args=best,val,[E]
  elif val==best:args.append(E)
  elif val>second:second=val
 print(k,Fraction(best,D*den),len(args),Fraction(best-second,D*den),args)
```
The exact JS replay used the same cell integer formula and prefix reuse; no private data.