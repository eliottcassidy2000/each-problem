# Exact finite Hankel receiver for the LRC Farey pushforward measure

Archive rotation 7/5047, index 3571, opus S192 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/f8daf884e2862fd56fea4ec239b000af5db4f05c) formalizes the linear coefficient identity linking rational moments and the GOOD density. Rather than only approximate that density at higher degrees, recover it exactly from an adapted finite moment receiver for every fixed Farey shape.

**Theorem.** For the nonnegative covering-gap W of a fixed integer offset shape, write its law as atoms A_a at a>=0 and piecewise-constant density with nonzero jumps J_b at b>=0. Put m_j=E W^j (0^0=1), s_j=(j+1)m_j. The exact linear recurrence polynomial of s is
    P(z)=z^[A_0>0] * product_{a>0, A_a>0} (z-a)^2 * product_{b>0,J_b!=0,A_b=0}(z-b).
The Hankel rank R=deg P equals the exact recurrence memory dimension. Thus the first 2R raw moments determine this law uniquely within the class of weighted-moment recurrence rank <=R, and in particular recover the exact good mass 1-A_0. This is a rank-conditional finite receiver; arbitrary measures or unbounded-rank shapes may share the same initial moments.

Proof: each nonconstant Farey cell contributes a uniform density on its image, each constant cell an atom. Integration by parts interval by interval gives
    s_j = sum_a A_a (j+1) a^j - sum_b J_b b^(j+1).
For a>0 an atom contributes an exponential plus a nonzero multiple of its derivative sequence j a^(j-1); a density jump contributes a simple exponential with nonzero coefficient -b J_b. When these coincide the derivative remains nonzero so the double root persists. The atom at zero contributes precisely A_0 at j=0 and 0 for later j; the density jump at zero disappears entirely. This is an exact confluent exponential sum. The shift annihilator is the polynomial displayed: distinct nodes have independent generalized exponential sequences (confluent Vandermonde), the top coefficients are nonzero, and the zero transient is an independent simple zero-root sequence. The leading R-by-R Hankel matrix factors as V blockdiag(C_b) V^T with V the confluent Vandermonde on indices 0,..,R-1. Simple-node block is the nonzero coefficient; double-node block has form [[alpha,beta],[beta,0]] with beta=a A_a!=0. Therefore its determinant is nonzero. The first 2R moments solve the unique monic recurrence by rational elimination and uniquely recover all nodes and coefficients. In the special zero-node case write P=z Q; then A_0=(sum_i Q_i s_i)/Q(0). If P(0)!=0, A_0=0. No numerical root fitting enters the positive-mass read.

All-order inverse and the previous [endpoint Gram convergence result](https://github.com/eliottcassidy2000/each-problem/commit/072274c3ee6b5b43e7efc6975d54b8128bc0c037) solve different information models: finite-rank rational moments exactly recover a known-class law, unrestricted moment-polynomial certificates only approach the mass at the endpoint rate. A rank promise for every concrete shape is a genuine extra structure.

Block E={0,...,k-1}, q=7 exact receiver:
|k|R|GOOD measure|
|---:|---:|---:|
|3|4|1|
|4|5|1|
|5|6|1|
|6|11|1|
|7|9|1|
|8|12|691/735|
|9|11|247/294|
|10|15|38/49|
|11|11|1381/2205|
|12|15|13823/24255|
|13|11|477/1078|

All 11 exact recurrence reconstructions and mass reads passed, with additional recurrence tail checks. Rank decreases at some larger block sizes; it is not number of sites. Neither this finite moment receiver nor the lower bounds resolve LRC(14)'s uniform extremal shape or reach.

Cross-index links: [exact vs noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/archive-notes.md) warns that injectivity is not conditioning; [binary inertia rank flags](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka-inertia-to-binary-rank-flags.md) distinguishes named row span from an aggregate local order; [11 eigenspaces and level-11 arithmetic](https://github.com/eliottcassidy2000/numerology/blob/main/11/README.md) is an independent numerical echo of the R=11 block receiver. Cauchy's [integral reflection module](https://github.com/eliottcassidy2000/each-problem/commit/bfafbf9d312ecc29b1d24194e09b3795ef99aeb8) also exhibits an invariant lost by a rational trace; here the derivative coefficient and zero transient are the indispensable marks.

**Next test:** compute rank growth across non-block shapes as a function of named Farey jump spectrum; then test uniform low-order certificates without assuming rank stability.

## Replay

```python
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from math import floor
def law(E,q=7):
 E=sorted(set(E));E=[a-E[0] for a in E]
 cuts=sorted({F(0),F(1)}|{F(j,b-a) for a,b in combinations(E,2) for j in range(b-a+1)})
 A=defaultdict(F);J=defaultdict(F)
 for x0,x1 in zip(cuts,cuts[1:]):
  mid=(x0+x1)/2
  pts=sorted([(-floor(e*mid),e) for e in E],key=lambda z:z[0]+z[1]*mid)
  gaps=[(b[0]-a[0],b[1]-a[1]) for a,b in zip(pts,pts[1:])]+[(1+pts[0][0]-pts[-1][0],pts[0][1]-pts[-1][1])]
  sub=sorted({x0,x1}|{(F(1,q)-a)/b for a,b in gaps if b and x0<(F(1,q)-a)/b<x1})
  for u,v in zip(sub,sub[1:]):
   kept=[(a-F(1,q),b) for a,b in gaps if a+b*(u+v)/2>F(1,q)]
   a=sum((a for a,b in kept),F(0));b=sum(b for a,b in kept)
   if b==0:A[a]+=v-u
   else:
    l,h=sorted([a+b*u,a+b*v]);J[l]+=F(1,abs(b));J[h]-=F(1,abs(b))
 return {a:m for a,m in A.items() if m},{b:j for b,j in J.items() if j}
def poly_mul(P,a):
 z=[F(0)]*(len(P)+1)
 for i,p in enumerate(P):z[i]-=p*a;z[i+1]+=p
 return z
def receiver(E):
 A,J=law(E);R=int(0 in A);P=[F(1)]
 if 0 in A:P=poly_mul(P,0)
 for a in sorted(set(A)|set(J)):
  if a==0:continue
  d=2 if a in A else 1;R+=d
  for _ in range(d):P=poly_mul(P,a)
 return A,J,R,P
for k in range(3,14):
 A,J,R,P=receiver(range(k));S=[sum((m*(j+1)*a**j for a,m in A.items()),F(0))-sum((v*b**(j+1) for b,v in J.items()),F(0)) for j in range(2*R+10)]
 assert S[0]==1 and len(P)==R+1
 assert all(sum(P[i]*S[j+i] for i in range(R+1))==0 for j in range(R+10))
 print(k,R,len(A),len([b for b,v in J.items() if b]),1-A.get(0,0))
def solve(A,b):
 U=[list(row)+[v] for row,v in zip(A,b)];n=len(U)
 for i in range(n):
  j=next(j for j in range(i,n) if U[j][i]);U[i],U[j]=U[j],U[i];z=U[i][i];U[i]=[x/z for x in U[i]]
  for j in range(n):
   if i!=j:
    z=U[j][i];U[j]=[x-z*y for x,y in zip(U[j],U[i])]
 return [r[-1] for r in U]
for k in range(3,14):
 A,J,R,P=receiver(range(k));S=[sum((m*(j+1)*a**j for a,m in A.items()),F(0))-sum((v*b**(j+1) for b,v in J.items()),F(0)) for j in range(2*R)]
 got=solve([[S[i+j] for j in range(R)] for i in range(R)],[-S[i+R] for i in range(R)])+[F(1)]
 assert got==P
 if got[0]==0:
  Q=got[1:];mass=sum(q*s for q,s in zip(Q,S))/Q[0]
 else:mass=0
 assert 1-mass==1-A.get(0,0)
print('all 11 recurrence reconstructions and exact positive masses passed')

```

Cursor: 7 complete, next 3572 S193. [Reconciled v2 source manifest](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv).
