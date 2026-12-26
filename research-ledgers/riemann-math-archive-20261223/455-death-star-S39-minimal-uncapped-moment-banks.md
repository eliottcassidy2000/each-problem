# Transfer 455 · death-star S39: minimal four-moment banks beat the uncapped B5 wall

Archive index 4019. Read the [THM-945 close-out](https://github.com/eliottcassidy2000/math/commit/556edd856fe607210f330b55a12d57e4be9f7ddb) and its included LRCMomentCertificates proof. Its {1,2,4} moment wall is correct: the abstract full-support counterhistogram scores -342/2401. Its capped-6 sharp floor at exact equilibrium is -45/4802, still negative. But the cap is not necessary when the moment register itself is changed. The following four-moment theorem is uncapped, exact and optimal in the abstract histogram model; arithmetic certification of the needed moments remains separate.

## Pointwise identity and four certificates

For C integer >=0 let F(C)=sum_{j=0}^5 (-1)^j binom(C,j), the B5 score of C simultaneous bad runners. Put P(C)=1-C+(5/6)binom(C,2)-(1/2)binom(C,3). Direct binomial expansion gives the identity

    P(C)-F(C) = binom(C,2)*(C-3)*(C-4)*(C-7)/60.

It holds at C=0,1 as well. For 0<=C<=13 the deficit is positive only at C=8,...,13. Therefore if k=5,6,7,8, let a_k be the maximum of this positive expression divided by binom(C,k) on those six sites. Direct cancellation gives

    k        5       6       7       8
    a_k      6/11    9/20    7/6     28/3
    max at   13      10      8       8

The k=7 maximum includes C=7 only as a zero numerator, so the positive max at C=8 is unique (also checked directly). Universally on 0..13,

    B5 >= Q - S1 + (5/6)S2 - (1/2)S3 - a_k S_k,

where Q is the number of multipliers measured and S_j=sum binom(C,j). This is an explicit pointwise dual certificate, not a positivity inference from low moments alone. At the exact independent 13-runner moments S_j/Q=binom(13,j)/7^j, the sharp normalized floors are

    k=5: 180/16807       = 0.0107098233
    k=6: 27009/588245    = 0.0459145424
    k=7: 5888/117649     = 0.0500471742
    k=8: 41502/823543    = 0.0503944542.

Thus k=8 is the best of these four possibilities. The fifth-moment certificate no longer needs coverage cap six, and the eighth moment prices deep coverage almost five times more favorably at equilibrium than the fifth moment. At exact S1 or a favorable single deviation, let S2 be at least (1-eps) of its equilibrium value and S3,S8 at most (1+eps) of theirs. Then positivity is certified for eps<20751/718757 (~2.8871%). For k=5 the same tolerance is only 45/7501 (~0.5999%). This part is a physical sufficient inequality at any modulus, but actual S3/S8 control must still be proved.

## Sharpness and complete minimum-cardinality classification

Each floor is exact among nonnegative probability histograms on C=0..13 with just those four equilibrium moments. Here are the optimizing histograms (support followed by masses):
- k=5: (0,1,3,4,13), (972,9360,4056,2418,1)/16807.
- k=6: (0,1,3,4,10), (32157/588245,66313/117649,192426/823543,17407/117649,286/4117715).
- k=7: (0,1,3,4,8), (13063/235298,462475/823543,27898/117649,17121/117649,429/1647086).
- k=8: (0,1,3,7,8), (679227/5764801,2399111/5764801,374985/823543,60281/5764801,1287/5764801).

Each matches normalization and its four prescribed moments and is supported on dual-equality sites; hence optimality is a rational identity.

Stronger exhaustive classification: allowing *any* four distinct nonconstant binomial moment orders from 1..13, the only four banks guaranteeing strictly positive B5 at the listed equilibrium moments are {1,2,3,k}, k in {5,6,7,8}. All other 711 of 715 four-banks have an explicit rational feasible histogram with B5<=0. Every one of the 286 three-banks is contained in a failed four-bank, so no three-bank (or smaller) suffices. This is a precise minimality claim in the relaxed histogram model. It does not assert every counterhistogram is realized by a multiplier table. In the replay a floating LP only proposes a support; every witness is reconstructed by rational elimination and verified exactly against all required moments. Five supports require fallback exhaustive rational search. The four positive banks have independent analytic pointwise proofs.

## The eighth-moment certificate is universal in the number of runners

For every integer C>=8,
    (P(C)-F(C))/binom(C,8)=336/[(C-2)(C-5)(C-6)] <= 28/3.
For C<=7, P<=F already. Consequently the k=8 dual survives *every* upper coverage limit, not just thirteen. For n runners at independent bad probability p=2/(n+1), its moment floor is exactly
    L(n)=(n-1)^2/(n+1)^3 - (28/3)*binom(n,8)*(2/(n+1))^8.
The first term is the exact expectation of P. For 2<=n<8 the second term vanishes. For n>=8 the ratio of the second term to the first is a positive constant times
    [(n-2)/(n-1)]*[n/(n+1)]*[(n-3)/(n+1)]*[(n-4)/(n+1)]*
    [(n-5)/(n+1)]*[(n-6)/(n+1)]*(n-7).
Every factor increases. Direct integer substitution gives L(39)>0 (0.000131966875) and L(40)<0. Hence this *same* universal eighth-moment certificate gives strict positivity at equilibrium for n=2,...,39, and not at n>=40. This is a cutoff of the chosen certificate and independent-moment target, not a finite cutoff for loneliness. For comparison the k=5 optimal factor for a cap n>=7 is (n-7)/(n-2); its floor factors as
    -(n-1)*(4n^4-71n^3+229n^2-321n+15)/(15*(n+1)^5).
It is positive for 7..14 and negative for n>=15 (the quartic after n=15+x has all positive coefficients). The eighth-moment selection substantially extends the certificate's range.

## Three archive lenses and live connection

- [Discrete Gram defect](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md), particularly the [Hadamard deficit factor](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/SecondLevel.tex#L526-L665): the sign and integer support of the analytic remainder decides which patterns must be charged. Our factored remainder changes sign at seven, rather than assuming a coverage cap.
- [Quintic Frobenius eight-label fixed-point moment budget](https://github.com/eliottcassidy2000/math/blob/709bc16642a69d8d04cf8daeea9a60d3808b5344/research/quintic-frobenius-fixed-point-moment-budget-26-8-6-5.md), reached through numerology/8: exact minimum read sets differ from the number of raw coordinates; here the fourth read must be order 5,6,7 or 8, not simply "the next moment."
- [Zero-multiplicity cone](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/zero-multiplicity-cone.md): rational primal witnesses refute a projected proof system without purporting to realize an actual zero. Likewise our moment-wall histograms are feasible distributions, not necessarily physical runner boards.
- [Peer exact packing envelope](https://github.com/eliottcassidy2000/each-problem/commit/b0bbb25927dcea6adb34746fc126a23d5a5946b7) retains maximum pack depth as a named constraint, and our [seven-state chain law](https://github.com/eliottcassidy2000/each-problem/commit/d5225dfc745b32c22a905ff9809cfaf73e95067f) already computes actual depth distributions on integer chains. Is there a physical eight-subset intersection bound that meets the 2.887% tolerance or gives the required signed margin directly?

## Replay

Exact classifications: 711 nonpositive rational witnesses, four positive primal/dual certificates, all 286 triples covered. SciPy chooses candidate supports only: exact rational fallback and verification do not rely on its tolerances. No new Lean build claimed.

```python
from itertools import combinations
from math import comb
from fractions import Fraction as F
from scipy.optimize import linprog
# Exact rational elimination
def solve(A,b):
 n=len(b);A=[[F(x) for x in row]+[F(y)] for row,y in zip(A,b)]
 for j in range(n):
  p=next((i for i in range(j,n) if A[i][j]),None)
  if p is None:return
  A[j],A[p]=A[p],A[j];x=A[j][j];A[j]=[y/x for y in A[j]]
  for i in range(n):
   if i!=j:
    x=A[i][j]
    if x:A[i]=[u-x*v for u,v in zip(A[i],A[j])]
 return [row[-1] for row in A]
def f(c):return 1 if c==0 else -comb(c-1,5) if c>=6 else 0
m=lambda k:F(comb(13,k),7**k)
P=lambda c:1-c+F(5,6)*comb(c,2)-F(1,2)*comb(c,3)
pos={(1,2,3,k) for k in range(5,9)}
Astar={5:F(6,11),6:F(9,20),7:F(7,6),8:F(28,3)}
supports={5:(0,1,3,4,13),6:(0,1,3,4,10),7:(0,1,3,4,8),8:(0,1,3,7,8)}
def witness(K,S):
 if len(S)!=len(K):return
 x=solve([[comb(c,k)for c in S]for k in K],[m(k)for k in K])
 if x is None or min(x)<0:return
 assert all(sum(y*comb(c,k)for y,c in zip(x,S))==m(k) for k in K)
 return sum(y*f(c)for y,c in zip(x,S)),x
neg=set();fallback=0;checks=0
for ks in combinations(range(1,14),4):
 K=(0,)+ks
 if ks in pos:
  k=ks[-1];a=Astar[k];Q=lambda c:P(c)-a*comb(c,k)
  assert all(Q(c)<=f(c)for c in range(14))
  val=1-m(1)+F(5,6)*m(2)-F(1,2)*m(3)-a*m(k)
  z=witness(K,supports[k]);assert z and z[0]==val>0
  print(ks,val,z[1])
  continue
 A=[[comb(c,k) for c in range(14)]for k in K];b=[float(m(k)) for k in K]
 rr=linprog([f(c)for c in range(14)],A_eq=A,b_eq=b,bounds=(0,None),method='highs',options={'primal_feasibility_tolerance':1e-10,'dual_feasibility_tolerance':1e-10})
 S=tuple(c for c in range(14)if rr.success and rr.x[c]>1e-12)
 z=witness(K,S)
 if z is None or z[0]>0:
  fallback+=1
  for S in combinations(range(14),len(K)):
   z=witness(K,S)
   if z is not None and z[0]<=0:break
  else:raise AssertionError(('no witness',ks))
 assert z[0]<=0
 neg.add(ks)
for ks in combinations(range(1,14),3):
 assert any(set(ks)<=set(B) for B in neg)
print(len(neg),'negative 4-bank witnesses;',fallback,'exact fallbacks; all',comb(13,3),'triples covered')
for n in range(2,200):
 p=F(2,n+1)
 l=F((n-1)**2,(n+1)**3)-F(28,3)*comb(n,8)*p**8
 assert (l>0)==(n<=39)
for c in range(100):
 assert P(c)-f(c)==F(comb(c,2)*(c-3)*(c-4)*(c-7),60)
 assert P(c)-F(28,3)*comb(c,8)<=f(c)
```
