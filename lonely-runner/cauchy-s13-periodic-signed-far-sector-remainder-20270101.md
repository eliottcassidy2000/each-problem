# S13: exact periodic signed far-sector remainder and finite height compiler

Source: [kind-pasteur S13](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1157-from-kind-pasteur-2026-06-19-kps-s13-lrc14-endgame-conve.md), which asks for the signed one-dimensional Weyl estimate for the one-far plateau. This also complements the [multi-far Jackson argument](https://github.com/eliottcassidy2000/each-problem/commit/321a156ee772910d3268a9a787590b3a8d38cbb2). This is an exact fixed-core result, not a verification of the source's claimed extremal Q values or LRC(14).

Let p>=2 be an integer, E a nonempty finite bank of positive integer speeds, and partition the phase circle into p equal half-open sectors numbered 0,...,p-1. Write F(E,w) for the measure of phases for which E plus speed w fills every sector. Let D=p lcm(E). On the literal breakpoint intervals (a/D,b/D), record the set of sectors absent from E. Let A=p times the sum of lengths b-a of the intervals missing nothing, plus the sum of lengths b-a of those missing precisely one sector. The independent-fill plateau is P=A/(pD).

For a marked missing sector j define, for 0<=s<D,

    Q_j(s)=p max(0,min(D/p,s-jD/p))-s.

Extend Q_j periodically with period D; the values at 0 and D coincide. For each residue r modulo D define the integer

    Z_r= sum over singleton-missing intervals (a,b,j)
           [Q_j(rb mod D)-Q_j(ra mod D)].

Then for EVERY positive integer w (including repeated speeds),

    F(E,w) = P + Z_(w mod D)/(p D w).

Proof: a full core stays full, an interval with two or more missing sectors cannot be completed by one clock, and a singleton-missing interval contributes its measure divided by p plus the integral of the centered indicator of sector j at phase wx. A periodic primitive of that centered indicator is Q_j(Dx)/(pD), so the fundamental theorem on the interval, with substitution wx, gives the stated formula. There is no independent assumption on the literal phases. At endpoints values on a null set do not matter.

The oscillation of Q_j is exactly (p-1)D/p, since its slope is p-1 on one sector and -1 elsewhere. If C is the number of singleton intervals after merging adjacent equal labels, including across the circular seam, then |F-P| <= C(p-1)/(p^2 w). This is a direct signed Weyl estimate depending on actual core boundary complexity. For w divisible by D the remainder is identically zero. The scaled remainder w(F-P) is exactly periodic; this is stronger than an asymptotic limit. Each residue ray has a constant sign, and approach on it is monotone (or identically equal).

In particular for a rational target B>P, the strict violations on each residue ray are precisely positive w in the ray satisfying

    w < Z_r / [pD(B-P)].

If Z_r<=0 there are none. Equality at the right endpoint is retained separately when testing a non-strict target. Thus a finite residue bank decides all heights for a fixed core, with exact last possible violation including the named residue; it also works for a restriction w>max(E) or arithmetic progressions by intersecting the ray. For B=P the sign alone decides each entire residue ray. This is a finite compiler, not an assertion that the lcm-sized bank is polynomial time, nor a uniform bound across unbounded cores.

Independent replay uses actual union-of-breakpoint integration of the enlarged bank, not sampling; 1,278 comparisons, 1,143 nonzero signed remainders. The direct proof covers all integral speeds and sector counts.

```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
def cells(p,E):
 D=lcm(*(p*e for e in E))
 B=sorted({0,D}|{j*(D//(p*e)) for e in E for j in range(p*e)})
 c=[]
 for a,b in zip(B,B[1:]):
  miss=set(range(p))-{(p*e*(a+b)//(2*D))%p for e in E}
  c.append((a,b,miss))
 return D,c
def test(p,E,W):
 D,c=cells(p,E)
 A=sum((b-a)*(p if not m else 1 if len(m)==1 else 0) for a,b,m in c)
 def Q(j,s):
  return p*max(0,min(D//p,s-j*(D//p)))-s
 R=sum(b-a for a,b,m in c if len(m)==1)
 checks=0;nonzero=0
 for w in W:
  Z=sum(Q(next(iter(m)),w*b%D)-Q(next(iter(m)),w*a%D) for a,b,m in c if len(m)==1)
  L,mw=cells(p,(*E,w))
  N=sum(b-a for a,b,m in mw if not m)
  assert F(N,L)==F(A,p*D)+F(Z,p*D*w),(p,E,w,Z)
  assert abs(Z)<=sum(1 for a,b,m in c if len(m)==1)*(p-1)*D//p
  if w%D==0: assert Z==0
  nonzero+=bool(Z);checks+=1
 return checks,nonzero
T=U=0
for p in (3,5,7):
 for k in range(1, min(p+1,7)):
  for E in combinations(range(1,7),k):
   if k<p-1:continue
   a,b=test(p,E,range(1,19));T+=a;U+=b
# relevant p=7 full banks, some high speeds.
for E in [(1,2,3,4,5,6),(1,2,3,4,5,6,7),(1,2,3,4,5,6,7,8),(1,2,3,4,5,6,7,8,9),(1,2,3,4,5,7,9,11),(1,2,3,4,6,8,9,12)]:
 a,b=test(7,E,[*range(1,41),7*lcm(*E),7*lcm(*E)+1]);T+=a;U+=b
print(T,U)

```
