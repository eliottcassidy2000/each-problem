# Transfer 225/5047 — the actual bounded residual starts at height 18, and a unique variance peel survives mixed scale

[Source Klein S311](https://github.com/eliottcassidy2000/math/commit/4046a219e0e6843689eb167f04674915608f3e0b) tested 200 sampled band families, classified all but 66 as residual following a diameter>339 test and capped-envelope checks on all far elements, and observed M>=.1428. It proposed an M>=.14 bound on the genuine residual. This is false for the exact classification predicates in its archived script. We quantify the first-height residual completely and give a mixed-scale family with just one exact variance peel.

## 1. Exact first-height census

For any W of 13 distinct positive integer speeds, f=number above14, insist gcd(W)=1 and q-covering for q=2,...,14. The source's residual classifier retains W if f>=4, diameter<=339 and, for every far v,

    v <= r(W minus v)/(pi*mu(W minus v)),

where mu is the good measure at threshold 1/14 and r counts its positive-length intervals. At maximum 18 the four far speeds are exactly 15,16,17,18. The 9 remaining speeds are a subset of [1,14]. This is the smallest possible height for f>=4.

Exactly 126 of the binom(14,9)=2002 possible boards are primitive covering. **Every one of the 126 is in the claimed residual**, including all four of [transfer 222](https://github.com/eliottcassidy2000/each-problem/commit/53eb8a3b7741e00ad0ccce50c39e5235fe65eb0d)'s irreducible bodies. The exact certificate across 504 far peels is

    min r/(4v*mu)=216580/174751 >1,

so all fail the sufficient cap even using pi<4. The diameter is trivially at most 17. This eliminates numerical ambiguities in the source's FFT threshold, and no reliance on a retrospective density estimator is necessary.

Their exact minimum M is 1/12, uniquely attained by
{1,2,3,4,10,11,12,13,14,15,16,17,18}
at t=5/24 (and reflection). Exactly 68 of the 126 have M<.14; the lower part of the exact histogram is

    M:        1/12  2/23  1/11  2/21  1/10  1/9  3/25  3/23  1/7
    counts:     1     1     2     9    16    16    13    10    29

The archived >.14 assertion fails already at the smallest possible height. These families are all lonely, so this is not a counterexample to LRC. The census uses the complete opposing-slope peak bank (unreduced numerators retained), exact endpoint intervals and squared folded cell sums, not a time-grid approximation.

**Positive outcome:** all 504 far peels nevertheless pass the exact variance inequality disc<6mu². The maximum normalized ratio over the census is

    22423562093/33106778112 = .677310...,

at the unique minimum-M board with v=16. Thus all these first-height residuals admit exact certificates with substantial positive variance margin, despite real M far below .14. A coarse cap failure is not an exact variance failure.

## 2. Unique exact-variance peel persists at unbounded scale

Let S=[1,13] minus {6} and W_c={1} union cS, with c divisible7, c>=7. These are primitive covering; exact maximum 2/23 from [transfer 220](https://github.com/eliottcassidy2000/each-problem/commit/a26afacc41c332c1e91bc42ce9b2426d4cf01cd7). The scaled cores after each fast deletion contain an even base speed, so at both integer and half-integer phase they are strictly bad. The slow safe interval [1/14,13/14] begins at an integer or half-integer after scaling and has integral length 6c/7. Therefore its retained whole-band count and mass are exactly

    r(W_c minus cv)=(6c/7)r(S minus v),
    mu(W_c minus cv)=(6/7)mu(S minus v).

For all twelve named v in S, direct rational endpoint sums show r/(4v*mu)>1 on the reduced core, with minimum 35035/12368. Every scaled far peel fails the capped-envelope sufficient inequality (c cancels). At c=7,14,21 the diameters are 90,181,272, so these are additional concrete members of the archived bounded residual, and M=2/23<.14. For arbitrary larger c, this shows the all-far cap failure persists at unbounded height; the separate diameter predicate need not hold then.

The aligned gcd-fold theorem [transfer 224](https://github.com/eliottcassidy2000/each-problem/commit/79e1e5b3b81a8da703d18f98a92cda9957d8592a) gives the exact variance profile after each fast deletion identical after normalization to the reduced core. The ratios in order v=1,2,3,4,5,7,8,9,10,11,12,13 are approximately

    1.9275, 2.0047, 1.4266, 1.8840, 1.9498, 1.1370,
    1.0452, 1.0911, 1.3084, 1.1096, 0.8927, 1.1854.

Exactly one is <1: v=12, with exact normalized ratio 230426087/258132528. If instead speed 1 is deleted, the rest is a pure dilation of S, with measure 7/858. At peel modulus 1 its folded function is the indicator itself, so normalized ratio=(1-mu)/(6mu)=851/42>1. Hence **12c is the unique exact-variance peel in the whole body** for every positive multiple of 7. This distinguishes several observers: top peel fails exact variance; all far caps fail; one nonmaximal exact variance succeeds; actual M is low. It rules out the assertion that the residual is uniformly loose, not a proof that no other algorithm can help.

## 3. Cross-session lenses

* [Klein S265](https://github.com/eliottcassidy2000/math/commit/52d30c09a20a6244528324029682b73fcbd78623): an explicit near-dilate already defeats a growing-diameter margin. This new family separates sampled residual clearance from both absolute cap and exact variance.
* [Mac-mini S99](https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740): the prior low-M shadow escapee forced a correction to another sample-observed loose dichotomy. Our low-M residual is again a physical board rather than an estimated escape probability.
* [Death-star S2](https://github.com/eliottcassidy2000/math/commit/dd233f8cc735b7df2ceeef4c17913bc47a5a2c16): a density floor on a bounded auxiliary AP chart is not the maximum clearance of the original set; this distinction matters when invoking diameter dispatch.
* [Opus S358 consecutive packet](https://github.com/eliottcassidy2000/each-problem/commit/1a0e096a4eb3eb188000e868dcba6026e8d8f8bd) has a uniformly negative B5/B7 despite explicit loneliness. Here the entire named cap bank fails while one exact variance peel succeeds. Different certificates have different residuals.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) tracks the observer refinement, [numerology](https://github.com/eliottcassidy2000/numerology) distinguishes the height-18 combinatorial threshold from 7 as a physical period denominator, and [translations](https://github.com/eliottcassidy2000/translations) motivates retaining the named 12c label. An exhaustive proof for arbitrary bounded or unbounded residuals remains a separate task.

## Runnable exact replay (504 capped and exact-variance peels; 60 scaled-band checks)

```python
from fractions import Fraction as Q
from collections import defaultdict
from bisect import bisect_right
from math import gcd
def intervals(W,rho=Q(1,14)):
 d=defaultdict(int)
 for w in W:
  for j in range(w):
   d[(j+rho)/w]+=1;d[(j+1-rho)/w]-=1
 n=0;I=[]
 for x,k in sorted(d.items()):
  old=n;n+=k
  if old<len(W)==n:a=x
  elif old==len(W)>n:I.append((a,x))
 return I
def fold(I,v):
 D=defaultdict(int);base=0
 for a,b in I:
  a*=v;b*=v;k=(b-a)//1;z=a%1;f=b-a-k;base+=k
  if f:
   base+=int(z+f>=1);D[z]+=1;D[(z+f)%1]-=1
 X=sorted({Q(0),Q(1)}|{x for x,k in D.items() if k})
 Y=[];s=base
 for x in X[:-1]:s+=D[x];Y.append(Q(s,v))
 return X,Y
def value(F,x):
 X,Y=F;return Y[bisect_right(X,x%1)-1]

from fractions import Fraction as Q
from itertools import combinations
from math import gcd
def peakbank(W):
 ds={2*w for w in W}|{a+b for a,b in combinations(W,2)}
 return {(a,d) for d in ds for a in range(1,d//2+1)  }
def ledger(W):
 W=tuple(W);M=Q(0);p=None;D=[Q(0)]*len(W);T=[None]*len(W)
 for a,d in peakbank(W):
  x=[min((a*w)%d,(-a*w)%d) for w in W]
  first=min(x);i=x.index(first);second=min(x[:i]+x[i+1:])
  if first*M.denominator>M.numerator*d:M=Q(first,d);p=Q(a,d)
  if second*D[i].denominator>D[i].numerator*d:D[i]=Q(second,d);T[i]=Q(a,d)
 for i in range(len(W)):
  if D[i]<M:D[i]=M;T[i]=p
 return M,p,D,T
def iscov(W):return gcd(*W)==1 and all(any(w%q==0 for w in W) for q in range(2,15))
hist=defaultdict(int);minratio=Q(10**9);maxdisc=Q(0);winner=[];n=0
for C in combinations(range(1,15),9):
 W=C+(15,16,17,18)
 if not iscov(W):continue
 M,t,D,T=ledger(W);hist[M]+=1
 for v in (15,16,17,18):
  I=intervals([u for u in W if u!=v]);mu=sum(b-a for a,b in I);X,Y=fold(I,v)
  r=Q(len(I),4*v)/mu
  delta=sum((b-a)*(y-mu)**2 for a,b,y in zip(X,X[1:],Y))/(6*mu*mu)
  assert r>1 and delta<1
  minratio=min(minratio,r);maxdisc=max(maxdisc,delta);n+=1
 if M==Q(1,12):winner.append(W)
assert sum(hist.values())==126 and min(hist)==Q(1,12)
assert sum(z for M,z in hist.items() if M<Q(14,100))==68
assert minratio==Q(216580,174751) and maxdisc==Q(22423562093,33106778112)
print('minimum',min(hist),'winners',winner,'cap ratio',minratio,'max normalized variance',maxdisc,'peels',n)
S=[i for i in range(1,14) if i!=6];passlist=[]
for v in S:
 I=intervals([u for u in S if u!=v]);mu=sum(b-a for a,b in I);X,Y=fold(I,v)
 r=Q(len(I),4*v)/mu
 delta=sum((b-a)*(y-mu)**2 for a,b,y in zip(X,X[1:],Y))/(6*mu*mu)
 assert r>1
 if delta<1:passlist.append(v)
 print('base',v,r,delta)
assert passlist==[12]
for c in (7,14,21,28,70):
 W=[1]+[c*w for w in S];assert iscov(W)
 for v in S:
  I=intervals([u for u in W if u!=c*v]);J=intervals([u for u in S if u!=v])
  assert len(I)==Q(6*c,7)*len(J)
  assert sum(b-a for a,b in I)==Q(6,7)*sum(b-a for a,b in J)
print('scaled band checks',60)

```
