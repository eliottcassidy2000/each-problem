# Transfer 244 — opus S280: sharp second phase, full-period integer certificate and delayed sign

Source [S280](https://github.com/eliottcassidy2000/math/commit/ac2a1ddaff0cf769b2769194c83213740e20f1f4), chronological index 3808. S280 already proved the all-W strong no-wrap lemma rediscovered in transfer 243; credit belongs to the archive. It correctly excludes the partial end strip from the full-grid count (the cited near-failure W=97,j=10,m=58 lies after the last full strip). We extend [transfer 243's separate full-measure endpoint formula](https://github.com/eliottcassidy2000/each-problem/commit/60e8c3fe8a08acce29200c0194f85a3b25e401cd) to the second coefficient, the exact period, and the sign crossover.

## All-order signed moment expansion

Keep the notation of transfer 243. For physical endpoint (u,x), the integer signed slope coefficient is c_j. Then
L(W)-A = sum_{u,x} F({Wu-x}) sum_j c_j/(W+j),
F(h)=h(1-h)/2. For nonnegative shifts j and W>0 expand:
1/(W+j)=1/W-j/W²+j²/[W²(W+j)].
Thus C(W)=sum c_j F, D(W)=-sum j c_j F and
L(W)=A+C(W)/W+D(W)/W²+R_3(W).
For interior groups sum c_j=0; at boundary groups insert minus this net count at j=0. In each group match sorted positive and negative slope lists. The difference of two residual rational terms has absolute value at most |j²-k²|/W³: the function t²/(W+t) has derivative t(2W+t)/(W+t)² <= 2t/W for t>=0. Also globally the residual coefficients sum to zero, as both ends of every segment cancel. Center F at 1/16. This gives
|R_3(W)| <= K3/W³, K3=sum_matched |j²-k²|/16.

More generally the exact finite expansion through order r has coefficients (-1)^{h} sum j^h c_j F at W^(-h-1), h=0,...,r-1, and the same proof gives remainder <= sum_matched |j^r-k^r|/(16 W^{r+1}) via derivative of t^r/(W+t) <= r t^(r-1)/W for r>=1. Every coefficient has period dividing the lcm of physical endpoint-coordinate denominators. The first coefficient alone collapses to the slow boundary clock; higher coefficients need not. The rational function on every residue class is exact, not a Taylor approximation. Matching and centering are the only inequalities.

## Exact integer scan

Two shapes in original archive: B={1}, J=0..11; B={1,2,3}, J=0..9. Let Q=lcm of all denominators of coordinates (u,x) in the event bank. On residue r modulo Q, put a=Qu, b=Qx, t=(ar-b) mod Q. Then F({ru-x})=t(Q-t)/(2Q²). All moments can be computed from the signed integer slope ledger M_j(r)=sum c_j t(Q-t), without floating arithmetic. Bounds on numerator magnitudes in the code are small enough for signed 64-bit arithmetic at the first three moments scanned; higher powers are not evaluated because the first coefficient never vanishes. This gives:
- Shape 1: Q=97020, exact minimal periods C=14, D=97020. C=±13/196 at extremes; minimum absolute C=1/196, no zeros. D_min=-104957/6860 at residue66; D_max=410257/30870 at 26675. K3=3971/4.
- Shape 2: Q=8820, exact minimal periods C=84, D=8820. C=±29/84 at extremes; minimum absolute C=1/84, no zeros. D_min=-281417/30870 at residue6241; D_max=61601/6860 at 5508. K3=2233/4.

These minimal-period checks test each divisor of Q; no nondivisor can be a smaller least period of a Q-periodic sequence. Positivity from W>=27 in shape1 and W>=30 in shape2 follows from A+minC/W+minD/W²-K3/W³>0. Use the *joint* (C,D) bank to reduce shape2 cutoff to 28. At W=28 all residues satisfy the lower bound; for W>=28, derivative of the scaled cubic A W³+C W²+D W-K3 is strictly positive by 3AW²+2minC W+minD>0, which holds from W=28 and increases thereafter. The same argument works at 27 for shape1. The smaller finite prefix already has exact replay in transfer 243, so AP13 equality remains the only nonpositive mass.

## Sharp eventual sign, not merely a bound on absolute error

The sign of L-A eventually equals sign C, since no C=0. A sufficient uniform threshold Z is the first integer with min|C| Z² - max|D| Z - K3>0. The roots give Z=3063 and 823 respectively, after which the expression increases. At all legal W below Z evaluate exact rational sum_j M_j(W mod Q)/(W+j) (the factor 2Q² is positive). Results:
- First shape: 71 sign reversals relative to C; last W=1283. No equality with A anywhere, and sign(L-A)=sign C for all W>=1284.
- Second shape: 14 reversals; last W=402. No equality with A anywhere, and sign(L-A)=sign C for all W>=403. Reversals at W=10,11,25,30,31,38,66,67,122,150,151,206,262,402.

Legal W>=max B+1 ensures no duplicated speeds. Exactly half the first-order phase residues are positive on each shape. This is an exact finite proof of the least eventual sign thresholds, not a claim that error signs on an arbitrary shifted family must have this structure. It explains why a small low-W bank cannot recover even the eventual first-order sign faithfully; the full second period is real. No arbitrary LRC claim.

## Cross connections

- [Joint Fibonacci/Tribonacci tau-phi clock](https://github.com/eliottcassidy2000/math/commit/1d7bc28eb09b4374370267ad04daa5543977ab4d): separate projection is a much shorter clock than the coupled register, exactly as C versus D here.
- [Delannoy functional-equation redundancy](https://github.com/eliottcassidy2000/math/commit/5ce9e76d23b04a4260bf07f2a97cd9074ba7d144): some expansion coefficients are determined by lower data, but here the second period proves that the first phase alone cannot recover the next coefficient.
- [Two-offset polynomial stopping wheels](https://github.com/eliottcassidy2000/math/commit/133abadba59e1f3a6d04a90c662dad8c4177b772): a missing-residue difference is another literal named phase test; it is not consecutive-prime adjacency.
- [Gauss exact Q=9 Pascal clocks](https://github.com/eliottcassidy2000/each-problem/commit/e70b8f8fa0b98ca31d84310ee955c38f0ef2c633): the primitive-9 and conductor-3 distinction parallels our minimal period expansion, but the underlying recurrence differs.

Abstract-structures: named endpoint slope moments and centered matching; translations: rational phase coefficients encode exact measure on each residue, while low-order phase alone does not; numerology: 14→97020 and 84→8820 are independently computed projection/receiver clocks. The observed crossover endpoints are not predicted from numeric echoes.

## Exact replay (Python + numpy integer arrays)

```python
#!/usr/bin/env python3
# Archived exact arrangement routines, with static generator retained.
from fractions import Fraction as F

LAM = F(1, 14)

def normalize(ivs):
    ivs = sorted((a, b) for a, b in ivs if b > a)
    out = []
    for a, b in ivs:
        if out and a <= out[-1][1]:
            if b > out[-1][1]: out[-1] = (out[-1][0], b)
        else: out.append((a, b))
    return out

def intersect(A, B):
    out = []; i = j = 0
    while i < len(A) and j < len(B):
        a1, b1 = A[i]; a2, b2 = B[j]
        lo, hi = max(a1, a2), min(b1, b2)
        if hi > lo: out.append((lo, hi))
        if b1 <= b2: i += 1
        else: j += 1
    return out

def measure(A): return sum(b - a for a, b in A)

def safe_set(w):
    return [((k + LAM) / w, (k + 1 - LAM) / w) for k in range(w)]

def good_intervals(speeds):
    cur = [(F(0), F(1))]
    for w in sorted(speeds): cur = intersect(cur, safe_set(w))
    return cur

def A_J(u, J):
    ivs = []
    for j in J:
        c = (-j * u) % 1
        a, b = c - LAM, c + LAM
        if a < 0: ivs += [(a + 1, F(1)), (F(0), b)]
        elif b > 1: ivs += [(a, F(1)), (F(0), b - 1)]
        else: ivs.append((a, b))
    return 1 - measure(normalize(ivs))

def breakpoints(J, extra):
    pts = set(extra)
    diffs = sorted({abs(a - b) for a in J for b in J if a != b})
    for d in diffs:
        for k in range(d + 1):
            for off in (F(0), F(1, 7), -F(1, 7)):
                u = (F(k) + off) / d
                if 0 <= u <= 1: pts.add(u)
    pts.add(F(0)); pts.add(F(1))
    return sorted(pts)

def segments_with_heights(J, GB, pts):
    pieces = []
    for a, b in zip(pts, pts[1:]):
        if a == b: continue
        for da, db in GB:
            lo, hi = max(a, da), min(b, db)
            if hi > lo: pieces.append((lo, hi))
    pieces.sort()
    segs = []
    for j in J:
        for sign in (1, -1):
            run = None; prev_hi = None
            for lo, hi in pieces:
                mid = (lo + hi) / 2
                x = (-j * mid + F(sign, 14)) % 1
                exposed = True
                for j2 in J:
                    if j2 == j: continue
                    d = (x - (-j2 * mid)) % 1
                    if (d < LAM or d > 1 - LAM) and d != LAM and d != 1 - LAM:
                        exposed = False; break
                if exposed:
                    if run is not None and prev_hi == lo: run = (run[0], hi)
                    else:
                        if run is not None: segs.append((j, sign, run[0], run[1]))
                        run = (lo, hi)
                    prev_hi = hi
                else:
                    if run is not None: segs.append((j, sign, run[0], run[1])); run = None
            if run is not None: segs.append((j, sign, run[0], run[1]))
    return segs



import numpy as np
from collections import defaultdict
from math import lcm
from fractions import Fraction as F
from itertools import chain

def bank(B,J):
 GB=good_intervals(B);pts=breakpoints(J,[e for iv in GB for e in iv]);segs=segments_with_heights(J,GB,pts)
 G=defaultdict(lambda:defaultdict(int))
 for j,s,a,b in segs:
  for u,c in [(a,-s),(b,s)]:
   G[u,(-j*u+s*LAM)%1][j]+=c
 G={key:{j:c for j,c in v.items() if c} for key,v in G.items()}
 Q=lcm(*(v.denominator for k in G for v in k))
 ticks=np.arange(Q,dtype=np.int64)
 mat=np.zeros((len(J),Q),dtype=np.int64)
 for (u,x),v in G.items():
  a,b=int(Q*u),int(Q*x); r=(a*ticks-b)%Q;f=r*(Q-r)
  for j,c in v.items():mat[j]+=c*f
 # exact numerator for coeff /2Q^2.
 scale=2*Q*Q
 print("shape",B,"Q",Q,"maxmat",np.abs(mat).max())
 C=mat.sum(axis=0);D=-(np.arange(len(J))[:,None]*mat).sum(axis=0);E=(np.arange(len(J))[:,None]**2*mat).sum(axis=0)
 for name,v in [('C',C),('D',D),('E',E)]:
  print(name,"min",F(int(v.min()),scale),int(v.argmin()),"max",F(int(v.max()),scale),int(v.argmax()),"zeros",int((v==0).sum()))
 print("all coefficients zero",int(np.all(mat==0,axis=0).sum()))
 c0=C==0
 if c0.any():
  print("C zero D",int((D[c0]<0).sum()),int((D[c0]==0).sum()),int((D[c0]>0).sum()),"range",F(int(D[c0].min()),scale),F(int(D[c0].max()),scale))
  z= c0 & (D==0)
  print("two zeros E",int((E[z]<0).sum()),int((E[z]==0).sum()),int((E[z]>0).sum()))
 # cost D2
 D2=0
 for v in G.values():
  w=dict(v);w[0]=w.get(0,0)-sum(w.values())
  pos=sorted(j for j,c in w.items() for _ in range(max(0,c)))
  neg=sorted(j for j,c in w.items() for _ in range(max(0,-c)))
  D2+=sum(abs(j*j-k*k) for j,k in zip(pos,neg))
 K=F(D2,16)
 A=F(0)
 for a,b in zip(pts,pts[1:]):
  for c,d in GB:
   lo,hi=max(a,c),min(b,d)
   if hi>lo:A+=(hi-lo)*(A_J(lo,J)+A_J(hi,J))/2
 N=1
 while A+F(int(C.min()),scale*N)+F(int(D.min()),scale*N*N)-K/N**3<=0:N+=1
 print("K3",K,"cutoff",N)
 # tighter joint exact coefficient bound for all r at W via integers
 N2=1
 while any(A+F(int(c),scale*N2)+F(int(d),scale*N2*N2)-K/N2**3<=0 for c,d in zip(C,D)):N2+=1
 print("joint cutoff",N2)
 # exact sign outside finite bank via worst absolute leading and second bounds
 minC=F(int(np.abs(C).min()),scale)
 maxD=F(int(np.abs(D).max()),scale)
 Z=1
 while minC*Z*Z-maxD*Z-K<=0:Z+=1
 print("smallest leading magnitude",minC,"sign cutoff",Z)
 bad=[]; equal=[]
 for W in range(max(B)+1,Z):
  r=W%Q
  val=sum(F(int(mat[j,r]),W+j) for j in J)
  if not val:equal.append(W)
  elif (val>0)!=(C[r]>0):bad.append(W)
 print("sign reversals",len(bad),"last",max(bad,default=0),"equal",equal,"list",bad[:50])
 def minperiod(v):
  for d in range(1,len(v)+1):
   if len(v)%d==0 and np.array_equal(v,np.tile(v[:d],len(v)//d)):return d
 print("minimal periods",minperiod(C),minperiod(D))
 # periodic hierarchy: first nonzero of coefficients, sign counts.
 rem=np.ones(Q,dtype=bool)
 for k in range(len(J)):
  v=((-1)**k*(np.arange(len(J),dtype=np.int64)[:,None]**k)*mat).sum(axis=0)
  print("order",k+1,"first negative",int((rem & (v<0)).sum()),"positive",int((rem & (v>0)).sum()))
  rem &= v==0
  if not rem.any():break
 print("remaining",int(rem.sum()),"sample",np.flatnonzero(rem)[:20])
for B,J in [([1],list(range(12))),([1,2,3],list(range(10)))]:bank(B,J)

```
