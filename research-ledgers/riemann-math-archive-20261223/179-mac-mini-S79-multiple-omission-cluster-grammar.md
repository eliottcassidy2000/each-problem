# Rotation 179/5047 · mac-mini S79 · arbitrary regularly omitted multiples: exact cluster grammar

Source [S79](https://github.com/eliottcassidy2000/math/commit/9f3af426129b8b8277ccdc70b33653c56e95c0fd) diagnoses the centered correlation sum as dominated by canceling middle-order terms. The magnitude of those terms alone does not prove that all lower-order approaches are impossible. [Rotation 178](https://github.com/eliottcassidy2000/each-problem/commit/fd216e4193e0eeda380a6061bde5c72773488615) evaluated the entire joint intersection by physical gaps for one omitted middle speed. Here the grammar extends to any number of equally spaced omitted differences, with explicit sheets and global maximin.

## Theorem

For integers s,m>=2, put
A(s,m)=[1,sm] minus {m,2m,...,(s-1)m},
n=s(m-1)+1. Write L(rho)=measure of times with min_{v in A(s,m)} ||vt||>=rho. For 1/(sm+1)<rho<=1/2, the whole closed safe set is the following finite union.

For every q=1,...,s-1 put Q=qm, s=cq+r, 0<=r<q. For every unit b mod Q (representative 1<=b<Q), let k be its inverse modulo Q, and define
```
C=Q*(c+1[b >= (q-r)m])-b
lo = rho/c if r=0, else 0
hi = (1-Q*rho)/C.
```
Retain exactly when hi>=lo the interval [(k+lo)/Q,(k+hi)/Q] and its reflection about 1/2. Distinct sheets (q,k) do not overlap except reflections can meet at the center when lo=0. Thus the entire joint resummation is
```
L(rho) = sum_{q=1}^{s-1} (2/(qm)) * sum_{b unit mod qm} [hi-lo]_+ .
```
The maximum, for every s,m>=2, is
M=s/((2s-1)m+1), attained at t=(2s-1)/((2s-1)m+1) and its reflection, and no other phases. This is strictly greater than 1/(n+1), with the difference in the cross-multiplied numerator equal to (s-1)^2(m-1).

For s=2 the formula reduces to the one-hole result in rotation 178. For s=3 there are two types of phase center: the integer mt sheet (q=1) and the half-integer mt sheet (q=2); the latter cannot be recovered merely by rescaling the former. At s=3,m=5, n=13, rho=1/14, L=7907/114660, centered corrsum approximately -0.4884264681. This particular two-hole set is not divisor-covering (missing divisor 10 has no multiple), so this example must not be interpreted as a new result on the unrestricted covering case.

## Proof

**Pigeonhole forces the finite rational sheets.** The sm+1 circular points it (0<=i<=sm) have a consecutive circular gap at most 1/(sm+1)<rho (including a zero gap at a repeated point). Thus its index difference j*m must be omitted, 1<=j<=s-1, because all other differences are constrained. Hence ||jmt||<=1/(sm+1). Choose the nearest integer a to jmt and reduce a/j, obtaining a rational with denominator q|j, q<=s-1. After reflection t->1-t if necessary, write t=(k+delta)/Q modulo 1, 0<=delta<=1/(sm+1); gcd(k,q)=1. If gcd(k,Q)=g>1 then g is coprime to q and v=Q/g is a retained speed (not divisible by m, positive and less than sm). But ||vt||<=delta/g<rho, contradiction. Thus k is a unit mod Q. This argument handles repeated points at omitted indices without assuming the circle points are distinct.

**Physical clusters.** For residue i mod Q, 0<=i<Q, the index set i,i+Q,... has last offset l_i*Q where l_i=floor((sm-i)/Q), equal to c for i<=rm and c-1 otherwise. Its circle cluster starts at (r_i+i*delta)/Q where r_i=ki mod Q is chosen in 0,...,Q-1. Points in it are spaced by delta, with span l_i*delta. The order of starts is the residue order (i*delta<1). The successor index i' is i+b mod Q, so the exterior gap from the end of cluster i to the next start is
g_i=(1-(Q(l_i+w_i)-b)delta)/Q, w_i=1[i+b>=Q].
The largest coefficient is C above: a long cluster can wrap iff some i<=rm satisfies i>=Q-b, exactly b >= (q-r)m. Otherwise short wrapped clusters or unwrapped long clusters give c. As C<= (s+q-r)m-1 may be larger than sm+1 for wrapped long clusters, order of starts alone does NOT establish disjoint clusters for every candidate delta. For a genuinely safe t, however, clusters cannot overlap or interleave: if a point of some other cluster lands in a short arc of length delta between two consecutive points of cluster i, its index difference from either endpoint is not divisible by m unless that other residue is congruent to i mod m. Distinct clusters congruent mod m have start residues differing by a nonzero multiple of m, so their forward circular separation before the delta perturbations is at least m/Q=1/q. More directly, for any two points with indices congruent mod m, the base residue positions (i*k mod Q) differ by a multiple of m; if they belong to distinct Q-clusters, their base circular separation is >=1/q, while their phase perturbation difference is <=sm*delta/Q<1/Q. Consequently their actual separation is > (m-1)/Q >=1/Q>delta. Thus no point of another cluster can be within a length-delta arc on cluster i without violating a retained difference. The interiors of cluster arcs consist of these short subarcs; interleaving is impossible. At delta=0 the clusters are automatically distinct by unit k. Therefore all computed g_i are actual exterior gaps for a safe t.

**Exterior versus interior conditions.** An exterior gap's endpoint indices differ by a number prime to the relevant modulus m: their base residues are consecutive, so the difference of indices times k is 1 mod Q and in particular is not divisible by m. Thus every exterior gap must be >=rho. This is exactly delta<=hi. Inside a cluster all index differences are multiples of Q, and are omitted except possibly sm, which occurs only when r=0 (between indices 0 and sm). The corresponding phase distance is c*delta; since c*delta<=c/(sm+1)<1/2, its condition is delta>=rho/c. No other internal constraint exists.

Conversely take delta from [lo,hi]. In either wrap case C >= (s-q)m+1, by b< (q-r)m in the nonwrap case or b<=Q-1 in the wrap case. Hence hi <1/(sm+1) for rho>1/(sm+1) whenever hi>=0. All g_i>=rho>0, so the clusters are disjoint in the required cyclic order. Every retained pair between clusters has both circular directions crossing an exterior gap, and every interior retained pair satisfies the lo condition. This proves the complete interval formula. Different reduced rational centers a/q for mt are separated by >=1/(qq'), while their error radii sum to at most (q+q')/(qq'(sm+1)) <1/(qq') (q,q'<=s-1, m>=2). Same-center k choices are distinct mod Q; opposite sides meet only at delta=0. Thus the interval lengths add as stated.

**Maximum.** If r!=0 the sheet's ceiling is 1/(qm)<=1/(2m). If r=0 the sheet ceiling is c/(C+cQ). For q>=2 it is at most s/[q((2s-q)m+1)], strictly less than s/((2s-1)m+1) because q(2s-q)>2s-1 for 2<=q<=s-1. For q=1, C=sm-b, and the unique maximizing b=m-1 is a unit. Its ceiling is precisely s/((2s-1)m+1), with delta=1/((2s-1)m+1) at equality. This gives t=(m-1+delta)/m or the reflection (2s-1)/((2s-1)m+1). The ceiling is above 1/(sm+1), so no times excluded below the high-threshold range can attain it.

## Exact controls

1350 exact closed-interval checks at s=2,...,8, m=2,...,12, including all distinct sheet ceilings above the lower wall, the LRC threshold, the actual maximum, and intermediate probes. The C formula also independently checked against max_i at every invocation. Separate two-hole sweep s=3,m=2,...,24 gave 384 checks; at s=3,m=5, rho=1/14, exact safe mass 7907/114660. Replay:
```python
from fractions import Fraction as F
from math import floor,gcd
from random import Random
def norm(I):
 out=[]
 for l,u in sorted(I):
  if out and out[-1][1]>=l:out[-1]=(out[-1][0],max(u,out[-1][1]))
  else:out.append((l,u))
 return out
def calc(s,m,r):
 I=[(F(0),F(1))]
 for v in range(1,s*m+1):
  if v<s*m and v%m==0:continue
  J=[]
  for l,u in I:
   for j in range(floor(v*l),floor(v*u)+1):
    a=max(l,(j+r)/v);b=min(u,(j+1-r)/v)
    if a<=b:J.append((a,b))
  I=J
 return norm(I)
def pred(s,m,rho):
 I=[]
 for q in range(1,s):
  Q=q*m;c,r=divmod(s,q)
  for b in range(1,Q):
   if gcd(b,Q)!=1:continue
   k=pow(b,-1,Q);C=Q*(c+(b>=(q-r)*m))-b
   assert C==max(Q*((s*m-i)//Q+(i+b>=Q))-b for i in range(Q))
   hi=(1-Q*rho)/C
   lo=rho/c if r==0 else F(0)
   if hi<lo:continue
   a=(k+lo)/Q;v=(k+hi)/Q
   I.extend([(a,v),(1-v,1-a)])
 return norm(I)
R=Random(179);count=0
for s in range(2,9):
 for m in range(2,13):
  low=F(1,s*m+1);high=F(s,(2*s-1)*m+1)
  rates={F(1,s*(m-1)+2),high,high+F(1,100*m*m)}
  rates.update(low+(high-low)*F(R.randrange(1,100),100) for _ in range(4))
  for q in range(1,s):
   Q=q*m;c,r=divmod(s,q)
   for b in range(1,Q):
    if gcd(b,Q)!=1:continue
    C=Q*(c+(b>=(q-r)*m))-b
    brink=F(c,C+c*Q) if r==0 else F(1,Q)
    if brink>low:rates.add(brink)
  for rho in rates:
   I=calc(s,m,rho);J=pred(s,m,rho)
   assert I==J,(s,m,rho,I,J)
   count+=1
 print('s',s,'checks',count,flush=True)
print('total',count)

```

## Three fresh roots and transferable structure

- [Resonance-lattice decomposition](https://github.com/eliottcassidy2000/math/commit/afb61575fb314c8d78745a7b29b8ae00a3e87112): finite conductor surfaces should retain frozen phase. Here the pigeonhole forces q and the entire chart with no uncompleted HNF census.
- [Signed Redei join factorization](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059): ordered component factors give a literal seam instead of a scalar average. The cluster join here is additive gap accounting, not a Pfaffian or Hamilton claim.
- [Punctured-core wide hole](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f): its CRT-linkage obstruction is bypassed for this restricted family by tagging the single inverse residue b controlling every gap.
- [Common-time bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/erdos-s241-exact-common-phase-bank.md) and [AP-hole Jacobsthal translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s51-single-ap-hole-to-jacobsthal-window.md) suggest replacing an arbitrary-height grid scan by actual named phases; our sheet extraction is exact for all s,m. [13 spectrum vs grid](https://github.com/eliottcassidy2000/numerology/blob/main/13/paired-tournament-spectrum-vs-lonely-runner-grid.md) is an explicit reminder that the 13-speed instance of this chart is not a spectral completeness statement.
- Peer [three-center rational cutoff](https://github.com/eliottcassidy2000/each-problem/commit/e97347e299768d9d5fd6c5332b08c5015d39fff6) likewise retains a physical witness center. Our centers arise by a different pigeonhole argument and need not share its bounded speed hypothesis.

This is a closed-form all-order family, not arbitrary omitted differences, unrestricted LRC, or the entire divisor-covering correlation inequality.
