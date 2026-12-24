# Synchronized pairs §§21–23 audit: the exact one-third singleton and common-parent test

Read the actual supplied PDF pp. 66–80 and the quota definition in pp. 9–10. This extends [the peer's new cubic threshold](https://github.com/eliottcassidy2000/each-problem/commit/4b7f85d5a206e621926295c1a60efab154c5291c). Use q=1/3, c=1, Z=Y=floor((3X+1)/2), exact weights as in §2. The new sufficient global bound is R<=.0026 C at arbitrarily large deadlines. Neither this audit nor the local estimates prove it.

## 1. The singleton test survives, with exact failure cost 3L

Use the original D_lambda(Y) in §21 and require p_j(y)>1/3 for every depth from the second odd step. The first failed cells remain disjoint after deduplication and each satisfies 3*favorable <= size. Thus the exact L*(l)=3l replaces ceil(50l/17) in Lemma 21.5. The inverse-word arguments and the four prefix-free initial words are unchanged, as are every other count in Lemmas 21.4–21.5. This is the strict test; changing > to >= would incorrectly turn the equality in §22.2 into a pass.

An alternative small integer coefficient bank is (A,B,a,b,c,w)=(3,6,15,5,1,16). For k=e+r+l+j, D=2r+j+3l,
    3k²+6k <= 15e²+5r²+D²+16j².
Proof: k=e+r/3+D/3+2j/3, so Cauchy factor is 41/180. For k>=5 the quadratic bound implies the claim (180/41>3+6/5); the 70 integer quadruples with k<=4 have minimum residual 0. Consequently the exact transfer of Theorem 21.3 gives
    C(6m+2s) >= 3C+6N-15||E||²-5||H2||²
                  -16||U||²-(Ct(Yh)-C+KC+Delta_h).
Note the positive sign of s, because A+c-B=-2. It is not the same coefficient optimization as the original 3/8 test.

At a surviving cubic maximum X>=2^20, using the paper's notation eta=3/2+2^-21, v=eta^(3/2), D_h=(eta+2^(h-3)/2^20)^3, tau=512/262143, choose h=8. The lower bound on 6m+2s is
    3+6/M-15/8-5v²/64-(D_8-1+K)-16v²(2^-12+tau)².
At M<=2 and K<=1 it exceeds .48585; since s<=m, m>.06073. All rounded strict inequalities can be certified by squaring rational bounds on v.

A second bound with no passing singletons comes from the original §21.7 linear comparison with q=1/3:
    u <= E + d/3 + H2/3 + H_h/3 + (2/3) sum_{i>=2} H_(pi_i)
componentwise. Indeed F+W0<=H2; W0<=H_h; W1<=sum H_pi and 3L<=d-2F-W. Hence
    K >= 9[1-2^-3/2-v/24-v*2^(-3h/2)/3-(2/3)v*tau]^2-D_h+1,
provided the bracket is positive. h=9 yields K>.52263, stronger than the original .44046 at 17/50. At M<=2 the previous score inequality already rules out complete failure even K=1. The missing-image graph of §23.6 is independent of q, so its correction debit is still mandatory.

## 2. Same-integer tests and explicit exact replays

All proof steps of §23.1–23.3 remain valid for arbitrary q in (0,1), c>=1: the only use of the parameters is quota subadditivity, preservation of group quotas, and that weights lie in [0,1] and never revive. Recompute every weight, incoming eligible count and bound on the original population at q=1/3,c=1. In particular one cannot equate first failed parity cell with a zero chronological merger quota even if both denominators use Y and both thresholds are exactly 1/3.

Independent Fraction replay:
- t=17,X=67,C=27: Cm=17,Cs=13,Cp=27, KC=19. P contains 86,89, with weights 1/2,1, so R=RP=25/4, elementary L² lower exactly 25/4.
- t=72,X=199,C=28: Cm=11,Cs=7,Cp=19, KC=25. The selected positive label has F={290,293,299}, P={290,299}, weights (1/2,0,1). The earlier group {292,293,294} still has zero quota at 1/3 exactly. Thus the refined lower R_P=9/4 equals the actual total R=9/4, whereas the elementary lower gives just 1/4 (factor nine). Off-diagonal ordered weight is exactly 1.
- t=38,X=4882, label (62,20): F=[7193,7199,7205,7259,7286,7292], no passing singleton under strict >1/3. Final weights respectively (3/10,3/10,0,2/5,0,0). In particular three failed singletons retain positive total weight exactly 1. This is a direct wrong-way obstruction to using a parity-failure count as a merger-weight bound, even after removing the extra population Z>Y. The paper's translated local examples change the starting integers with the deadline; nothing here says this is an eventually maximizing population.

At the surviving maximum with M<=2, K<=1, if selected R_P/C<=.0026 and p<=P0, Theorem 23.1 and the above m bound force d>.06073-sqrt(.0026 P0). Even P0=1 forces d>.00973; P0=1/4 forces d>.03523. These are exact conditional loss requirements on the SAME integers, not estimates of their actual losses. No local example proves a global cutoff.

## 3. Exact parameter conversion at a fixed image label

Let n be its population through Y, g its favorable count, e the extra population through old Z=floor(501Y/500). Set r=(3g-n)_+/2, old r0=(50g-17(n+e))_+/33. Whenever r>0, exact affine algebra gives
    r <= (99/100)r0 + n/100 + 51e/100
with equality iff old affine quota is nonnegative. Take norms only on active labels r>0. At a cubic maximum, ||n||/sqrt C<=v, hence same-population old quota norm r0(Y) obeys sufficient conversion
    sqrt(R_new/C) <= .99 sqrt(R_old,Y/C)+.01 v.
For X>=2^20, an upper bound R_old,Y<=.001085 C suffices for R_new<.0026 C. For the original larger Z and R_old<=.0009C, the sufficient extra-lift norm condition is ||e||<.00572 sqrt C. These are sufficient conversions, not a uniform estimate for e; exact cutoff and old/new quota populations must be kept distinct.

## Historical connections
- [dyadic affine halving depths](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48125-L48138): the same named image keeps its initial parity address.
- [discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md): moving cutoff changes the carrier, not just the numerical quota.
- [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c): an observed zero cell can eliminate mass only in the filtration in which it was observed.
- Peer permanent cutoff theorem linked above makes the large-deadline quantifier a fixed finite bank on any hypothetical counterexample. A uniform global estimate of selected weight/loss remains open.

Replay (Python, standard library):
```python
from fractions import Fraction as F
from collections import defaultdict
from math import gcd
def T(n):return (3*n+1)//2 if n%2 else n//2
def data(n,t):
 a=n;j=0;bits=[];runs=[0]
 for _ in range(t):
  odd=a%2;bits.append(odd)
  if odd:j+=1;runs.append(0)
  else:runs[-1]+=1
  a=T(a)
 return (a,j),runs,bits
def audit(t,X):
 Y=(3*X+1)//2
 groups=defaultdict(list);D=defaultdict(list)
 for x in range(1,X+1):
  z,_,_=data(x,t)
  if z[0]>2:groups[z].append(x)
 for y in range(1,Y+1):
  z,r,b=data(y,t-1)
  D[z[0],z[1]+1].append(y)
 C=sum(len(a)**2 for a in groups.values())
 G={y for y in range(1,Y+1) if y%3==2}
 def quota(B):return max(F(3*sum(y in G for y in B)-len(B),2),0)
 labels={y:(y,0) for y in range(1,Y+1)}
 weights={y:F(y in G) for y in labels}
 for j in range(1,t+1):
  g=defaultdict(list)
  for y,(v,b) in labels.items():
   labels[y]=T(v),b+v%2;g[labels[y]].append(y)
  for B in g.values():
   old=sum(weights[y] for y in B)
   factor=quota(B)/old if old else F(1)
   for y in B:weights[y]*=factor
 m=s=p=K=0;selected=defaultdict(list);L=defaultdict(F)
 for z,parents in groups.items():
  vals=D[z];Fv=[a for a in vals if a in G];P=[]
  for y in Fv:
   _,runs,_=data(y,t-1)
   if len(runs)<3 or any(r>=2*(3**(i-1) if i else 1) for i,r in enumerate(runs)):continue
   ell=2+runs[0]+runs[1]
   while True:
    row=[a for a in vals if (a-y)%(1<<ell)==0]
    if 3*sum(v in G for v in row)<=len(row):break
    if len(row)==1:P.append(y);break
    ell+=1
  u=len(parents);m+=u*len(P);s+=len(P)**2;p+=u*u*bool(P);K+=sum(x<=X for x in vals)**2
  if P and labels[P[0]][0]>2:
   selected[labels[P[0]]].extend(P)
   W=sum(weights[y] for y in Fv);L[labels[P[0]]]+=max(0,W-(len(Fv)-len(P)))
  if z in [(10,9),(5,42),(62,20)]:print('  label',z,'F',Fv,'P',P,'weights',[str(weights[y]) for y in Fv])
 R=sum(quota(B)**2 for label,B in g.items() if label[0]>2)
 RP=sum(sum(weights[y] for y in B)**2 for B in selected.values())
 print(t,X,C,'Cm,Cs,Cp,KC',m,s,p,K,'R, RP, lower',R, RP, sum(x*x for x in L.values()),'ratios',float(R/C),float(RP/C))
for t,X in [(17,67),(72,199),(38,4882)]:audit(t,X)

```
