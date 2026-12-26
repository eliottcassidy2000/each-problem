# Transfer 424 — exact shifted, unequal-radius arc bridge and phase tariff

**Source:** [Boxeph S74 / LRCPairOverlapArcs](https://github.com/eliottcassidy2000/math/commit/40bf53e828a6f1a1931252c38013bf6cafb1f16c). It reports a kernel-checked lower bound for consecutive centered arcs by explicitly constructing disjoint components; leaves the numerator cast and one-runner volume bridge. We give an equality for arbitrary speed pairs, unequal radii and translated arcs, along with the exact dependence on relative phase. No new Lean kernel run is claimed.

## Disjoint named components

Let a,b positive distinct integers, g=gcd(a,b), A=a/g, B=b/g. Write D_a={t mod1: ||at-theta||<alpha}, D_b={t mod1: ||bt-phi||<beta}, with 0<alpha,beta<=1/2. The map t->gt preserves Haar, so reduce to coprime A,B. Put S=B alpha+A beta, D=|B alpha-A beta|, delta=B theta-A phi. The two integer witnesses m,n give
r=Bm-An, with |r+delta|<S
as the exact condition for their two open intervals to intersect; equality yields no interval.

For each such integer r choose m=B^{-1}r mod A in [0,A-1] (m=0 for A=1), n=(Bm-r)/A. Every solution is (m+Ak,n+Bk), hence translates the intersection by k. The reduced component endpoints are exactly
lo=max((m+theta-alpha)/A,(n+phi-beta)/B),
hi=min((m+theta+alpha)/A,(n+phi+beta)/B).
Projection mod1 is injective on this interval (length <=1). Different r cannot share a point because each speed has a unique integer witness at strict radii <=1/2. Conversely every danger intersection point has witnesses and hence occurs in exactly one projected piece. Each component has length

[(S-|r+delta|)_+-(D-|r+delta|)_+]/(AB).

Equivalently this is min(2alpha/A,2beta/B,(S-|r+delta|)/(AB)) for positive pieces. This is just the intersection of intervals centered a distance |r+delta|/(AB) apart. Lift each piece by (lo+k)/g,(hi+k)/g, k=0,...,g-1. The complete marked component count (not the number of chart pieces after splitting a wrap) is
g*(ceil(S-delta)-floor(-S-delta)-1).
Each component is open, and two distinct pieces cannot join across an excluded endpoint because the integer witness is unique and locally constant. If radii are at the half-circle boundary, the excluded endpoints still separate the witnesses.

This proves the missing converse in the source's lower-bound construction in its consecutive special case: for t in (-1/2,1/2), integer witness difference n-m must satisfy |(n-m)-t|<2rho<=1/7, so n=m. For k,k+1 and rho=1/14 the index set is |j|< (2k+1)/14, exactly the source's range (equality cannot occur for integer j). Zero term 1/[7(k+1)]; nonzero length ((2k+1)/14-|j|)/(k(k+1)); sum over +/-j is literally muNum/(14k(k+1)). For the per-runner bound, t->v t on the circle preserves normalized Haar (split into v equal intervals and change variables), so each runner has exactly measure 1/7, also on the open centered unit window since endpoints have measure zero. Thus the paper-level arc/cast/one-runner bridges are complete; the archived Lean assembly still needs its actual kernel proof of the remaining statements.

## Exact scalar phase law

Write F(x)={x}(1-{x}). For X>=0, shifted tent summation gives

sum_{r in Z}(X-|r+delta|)_+ = X² + (F(X+delta)+F(X-delta))/2-F(delta).

Both sides vanish at X=0, continuous piecewise differentiable. Away from finitely many breakpoints in bounded X ranges the derivative is the number of integers in (-X-delta,X-delta), namely 1+floor(X+delta)+floor(X-delta). This also equals the derivative of the right side, proving the identity. Subtract X=D from X=S, use S²-D²=4AB alpha beta. The pair mass is

M(delta)=4alpha beta + [F(S+delta)+F(S-delta)-F(D+delta)-F(D-delta)]/(2AB).

For delta=0 it reduces to the prior Bernoulli pair law (and arbitrary unequal radii). But shifts give a still simpler exact structure. Let s=||S||, d=||D||, x=||delta|| in [0,1/2]. By periodicity and evenness of F the sum F(S+delta)+F(S-delta) depends only on s and x. For x away from breakpoints, derivative in x is -4x+2*1[x>s]; same with d in the other term. Subtraction cancels the linear part. Hence

**M(delta)=M(0)+[(x-s)_+-(x-d)_+]/(AB).**

This gives two plateaus and one linear ramp, not simply a general bound on pair error. If s>d, centered alignment maximizes, half-shift minimizes; if s<d the reverse holds. Plateaus may shrink to endpoints. Exact peak-to-peak range |s-d|/(AB). All phases have identical mass iff s=d, equivalently S congruent to D or -D mod1, equivalently 2B alpha or 2A beta is integral. This is an exact all-phase independence criterion, with the nonconstant mass average 4alpha beta under uniform relative phase (integrate the pair law or use independent center translation). The slope on the nonflat interval is precisely +/-1/(AB); centered phase alone can be at either extreme. This distinguishes a phase-sensitive gate from a phase-blind pair, not a universal LRC bound.

## Three archive lenses and other connections

* [Pollock two-center fifth-moment fold](https://github.com/eliottcassidy2000/math/blob/13ddf58d8b20974abfa44fd9bb331d06f2ad280a/05-knowledge/results/cauchy_pollock_two_center_fifth_moment_fold_20261212.md), reached via [21 numerology](https://github.com/eliottcassidy2000/numerology/blob/main/21/README.md), distinguishes separated physical radii from overlapping ones hidden by a scalar read. Here the ramp endpoints retain both radii in the shared shifted diagram.
* [Gilbreath disjoint hulls and signed odd wedge](https://github.com/eliottcassidy2000/math/blob/741ffd1cedee66b37fb06597d64047110ddb6daf/research/ramanujan_gilbreath_disjoint_hulls_cut_colors_and_wedge_phase_20261213.md) distinguishes independently folded residues from a shared sign, and physical overlap from mere touching. Here each integer witness pair has one consistent signed beat and equality at a boundary contributes no volume.
* [Multiple digit clocks and finite phase components](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3), through [AS-C10](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md), retains the finite cyclic group as well as torus dimension. Here the g labeled lifts disappear under Haar-valued reduction but must be kept for interval-local tests. No log-independence hypothesis is used.
* [A203069 repeated-sum memory](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) similarly uses the exact named witness under repeated shifts. Peer's [periodic carry tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798252555602709) keeps the affine part in addition to the repeated geometric read; here there is exactly one affine phase ramp.
* Next test: for three heterogeneous arcs with prescribed radii, classify when all center phases produce constant triple mass despite pairwise phase independence. Fourier harmonics require simultaneous integer relations; pairwise constant is not sufficient by mere reasoning from marginals.

## Exact replay

The code checks 3400 unequal centered pairs on 112680 interval cells and 2500 shifted pairs on 122369 more cells, against independent full endpoint sweeps. It checks both disjoint component recovery and scalar phase identities.

```python
from fractions import Fraction as F
from math import gcd,ceil
from collections import defaultdict
def frac(x):return x%1
def B(x):x=frac(x);return x*(1-x)
def pieces(a,b,al,be):
 g=gcd(a,b);A=a//g;C=b//g;S=C*al+A*be;D=abs(C*al-A*be)
 ret=[]
 for r in range(1-ceil(S),ceil(S)):
  m=(pow(C,-1,A)*r)%A if A>1 else 0
  n=(C*m-r)//A
  lo=max((m-al)/A,(n-be)/C);hi=min((m+al)/A,(n+be)/C)
  assert hi>lo and hi-lo==min(2*al/A,2*be/C,(S-abs(r))/(A*C))
  for k in range(g):
   l=(lo+k)/g;h=(hi+k)/g
   ret.append((r,l,h))
 return ret
def audit(a,b,al,be):
 g=gcd(a,b);A=a//g;C=b//g;S=C*al+A*be;D=abs(C*al-A*be)
 P=pieces(a,b,al,be)
 m=sum(h-l for _,l,h in P)
 assert len(P)==g*(2*ceil(S)-1)
 assert m==4*al*be+(B(S)-B(D))/(A*C)
 # independent exact endpoint sweep, checking named component count per open cell
 cuts={F(0),F(1)}
 for v,rho in [(a,al),(b,be)]:
  cuts.update((F(k)+s*rho)/v%1 for k in range(v) for s in (-1,1))
 for _,l,h in P: cuts.update((l%1,h%1))
 cuts=sorted(cuts);tot=F(0)
 for l,h in zip(cuts,cuts[1:]):
  t=(l+h)/2
  good=min(t*a%1,1-t*a%1)<al and min(t*b%1,1-t*b%1)<be
  if good:tot+=h-l
  N=sum((t-l0)%1<h0-l0 for _,l0,h0 in P)
  assert N==int(good),(a,b,al,be,t,N)
 assert tot==m
 return len(cuts)-1
if __name__=='__main__':
 radii=[F(1,14),F(1,8),F(1,5),F(1,3),F(1,2)]
 n=0;cells=0
 for a in range(1,17):
  for b in range(a+1,18):
   for al in radii:
    for be in radii:
     cells+=audit(a,b,al,be);n+=1
 print(n,cells)
def shifted(a,b,al,be,th,ph):
 g=gcd(a,b);A=a//g;C=b//g
 S=C*al+A*be;D=abs(C*al-A*be);delta=C*th-A*ph
 P=[]
 for r in range((-S-delta)//1+1,ceil(S-delta)):
  m=(pow(C,-1,A)*r)%A if A>1 else 0
  n=(C*m-r)//A
  lo=max((m+th-al)/A,(n+ph-be)/C);hi=min((m+th+al)/A,(n+ph+be)/C)
  assert hi>lo and hi-lo==min(2*al/A,2*be/C,(S-abs(r+delta))/(A*C))
  for k in range(g):P.append(((lo+k)/g,(hi+k)/g))
 m=sum(h-l for l,h in P)
 expect=4*al*be+(B(S+delta)+B(S-delta)-B(D+delta)-B(D-delta))/(2*A*C)
 assert m==expect
 d=abs(delta-round(delta));s=abs(S-round(S));z=abs(D-round(D))
 m0=4*al*be+(B(S)-B(D))/(A*C)
 assert m==m0+(max(F(0),d-s)-max(F(0),d-z))/(A*C)
 cuts={F(0),F(1)}
 for v,rho,p in [(a,al,th),(b,be,ph)]:
  cuts.update((F(k)+p+u*rho)/v%1 for k in range(v) for u in (-1,1))
 for l,h in P:cuts.update((l%1,h%1))
 cuts=sorted(cuts)
 for l,h in zip(cuts,cuts[1:]):
  t=(l+h)/2
  good=abs(a*t-th-round(a*t-th))<al and abs(b*t-ph-round(b*t-ph))<be
  assert sum((t-l0)%1<h0-l0 for l0,h0 in P)==int(good)
 return len(cuts)-1
if __name__=='__main__':
 import random
 rng=random.Random(424);cells=0
 for _ in range(2500):
  a,b=sorted(rng.sample(range(1,25),2))
  al,be=(F(rng.randint(1,14),28) for i in range(2))
  th,ph=(F(rng.randint(-40,40),23) for i in range(2))
  cells+=shifted(a,b,al,be,th,ph)
 print('shifted',2500,cells)
```
