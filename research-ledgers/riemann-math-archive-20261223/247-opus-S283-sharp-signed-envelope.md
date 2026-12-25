# Transfer 247 — opus S283: globally sharp signed envelope with certified tail pruning

Source [S283/THM-748](https://github.com/eliottcassidy2000/math/commit/f8847bdf31d72d7987596bf9135e141f5e031c12), chronological index 3811. Archive's closed budget gives a phase scan of 97020 / 8820 heights and a loose all-W bound 3.02/W past Wz=924 / 588. It reports the smaller extrema on its scanned window, not on all heights. The endpoint primitive from [243](https://github.com/eliottcassidy2000/each-problem/commit/60e8c3fe8a08acce29200c0194f85a3b25e401cd) and the moment error tariffs from [244](https://github.com/eliottcassidy2000/each-problem/commit/12677efff5703aef760fe14c47f4ef3e78d8caef) certify that these scanned extrema really are sharp on the entire infinite tail. Also compute the globally sharp signed range including small heights and arbitrary shared phase from [245](https://github.com/eliottcassidy2000/each-problem/commit/f429a7e7e57ac4fcb21b0bcb6d2d80db6463dbf1).

## 1. Exact unshifted global tail, independently matching the archive

Write E(W,theta)=W(L(W,theta)-A). At theta=0 we have E=C(W)+D(W)/W+R,
|R|<=K3/W², with exact C,D and K3 from 244. All phases are rational; the slope ledger for W mod Q is M_j=sum physical signed c_j*t(Q-t) where t=(uW-x)Q mod Q, and E(W,0)=sum_j W M_j/[2Q²(W+j)].

At each W skip the evaluation of this sum if both endpoints C+D/W +/- K3/W² lie strictly inside the best established range. Past W where global minC+minD/(W+1)-K3/(W+1)² exceeds the best low and global maxC+maxD/(W+1)+K3/(W+1)² is below the high, the whole future tail is certified; both bounds monotonically move inward because minD<0<maxD. This is rigorous independent of how many periods the original scan covered.

Results:
- Shape 1, B={1}, J=0..11, W>=924: exact minimum -77220859226428691097958517/1072847998158975199426460580 = -0.07197744634742383 at W=1052; exact maximum 6139299032448134515982230/87479313036603860199235499 = 0.07018000964272862 at W=1485. 105 exact sums, 2493 height skips, remainder beyond W=3521 certified.
- Shape 2, B={1,2,3}, J=0..9, W>=588: exact minimum -2920460237161191088502/8412563247630258767505 = -0.3471546247196249 at W=606; exact maximum 2910946926447454891537/8349748663586083405960 = 0.3486268921054265 at W=729. 104 exact sums, 4126 skips, remainder beyond W=4817 certified.

Thus the archive's exact-window extrema persist across the **whole infinite tails**, not just one period. This proves the stronger all-W bounds 0.072/W and 0.349/W at those respective starting heights, instead of 3.02/W. All values quoted are independently recomputed via the single endpoint formula; no numerical search or use of the wedge sub-pot decomposition.

## 2. Sharp global envelope on every legal integer W and common real phase

For arbitrary shared theta, E is the exact piecewise-linear phase spline of 245, and
 Cmin(W)-K/W <= E(W,theta) <= Cmax(W)+K/W,
where Cmin(W),Cmax(W) are exact uniform-phase extrema of the leading spline with period P=14/84, and K=361/4,253/4. Both global tails converge inward to the global phase bounds. We use the unshifted best range to skip a height only when the bounds lie strictly inside it; since the shared-phase envelope contains the unshifted range, this is safe for both. Once the worst global leading bound plus/minus K/(W+1) lies inside the best unshifted range, all future heights are safe. The exact knot sweep gives:

Shape 1 (W>=2):
- Minimum over all W and theta is -7345098884021/40090122598260 = -0.18321467753106332, attained at W=66, theta=0.
- Maximum over all W and theta is 2706449616655493/16803154389949200 = 0.16106794913902325, attained at W=77, theta=33/70 or 37/70. At that height these are the only two maxima.
- Without shift the same minimum holds, but max is 1604898604282559/12024871599730990 = 0.13346492650436803 at W=84.
- 975 exact knot sweeps, 368 heights skipped, all heights beyond W=1344 certified.

Shape 2 (W>=4):
- Minimum -285383759957689/811741610960280 = -0.35156970654748576 at W=74, theta=0.
- Maximum 3689434622407/10156677667136 = 0.36325211287790665 at W=57, theta=0.
- These are also the unshifted extrema. At the named heights the maximizing/minimizing phase is unique.
- 836 exact knot sweeps, 9150 heights skipped, all heights beyond W=9989 certified.

These are sharp global scaled signed-error envelopes, not clearance maxima or an unsupported comparison of the limits. Independent literal safe-interval intersection verifies all five displayed witness pairs (W,theta); for W=77 the reflected phase gives the same value by theta -> -theta symmetry of the anchored system. The witnesses show why one must not extrapolate the archived small signed envelope to modest W. Conversely even the adversarial shared phase does not worsen shape 2's global signed extrema. No assertion about independently shifted fast runners or arbitrary LRC.

## 3. Archive and peer links

- [Cap-aware common-tail CRT pruning](https://github.com/eliottcassidy2000/math/commit/060601062ade6b368f494bcb91783f551dee618f): discard a branch only when its actual bound sits inside the incumbents, rather than by numerical proximity.
- [Monotone-coupling transport feasible envelope](https://github.com/eliottcassidy2000/math/commit/1a3f1e8ee6b13b19e50af6dadf0e4237e6af6532): separate sharp signed ranges from absolute error; an achievable witness proves sharpness.
- [Last-dip finite tournament window alphabet](https://github.com/eliottcassidy2000/math/commit/29df5625d577b35298e4cdaa6c6cf0a2fcd77f38): finite exact scan alone is a different type of claim from finite prefix plus monotone infinite bound.

The [peer's physical nonlinear Pareto envelope](https://github.com/eliottcassidy2000/each-problem/commit/a1461a70a945cf73969e3301e97ead6f2e4efec3) likewise needs the actual maximizing carrier, rather than interpolation between points. Here shifting phase recovers a different extremizer without replacing the integer W coordinate by a continuum. Abstract-structures: phase-dependent inclusive bounds + incumbent update + monotone exit. Translations: exact endpoint spline makes continuous phase optimization finite; numerology: W=66,77,84 are computed, distinct extrema, not numerically inferred.

## Replay 1 (global common-phase and unshifted envelope)

```python
#!/usr/bin/env python3
# Archived exact interval arrangement, including static arc.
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



from collections import defaultdict
from itertools import chain
from math import lcm, floor, ceil

def Fp(t):
 t%=1
 return t*(1-t)/2

def minmax_sweep(K):
 # K: phase -> coefficient, F({theta-phase})
 assert sum(K.values())==0
 z=sum(c*Fp(-x) for x,c in K.items())
 sl=sum(c*(F(1,2)-(-x)%1) for x,c in K.items())
 lo=hi=z;arglo=arghi=F(0);prev=F(0);zeros=[]
 vals=[(F(0),z)]
 for x,c in sorted(K.items()):
  if not x:continue
  z+=sl*(x-prev);vals.append((x,z))
  if z<lo:lo,arglo=z,x
  if z>hi:hi,arghi=z,x
  sl+=c;prev=x
 z+=sl*(1-prev);assert z==vals[0][1]
 vals.append((F(1),z))
 for (a,x),(b,y) in zip(vals,vals[1:]):
  if x==lo and y==lo:zeros.append((a,b))
 return lo,hi,arglo,arghi,zeros,[a for a,x in vals if x==lo and a<1]

def shifted_safe(w,theta):
 # theta in [0,1)
 out=[]
 for k in range(-1,w+2):
  a,b=max(F(0),(k+LAM-theta)/w),min(F(1),(k+1-LAM-theta)/w)
  if b>a:out.append((a,b))
 return out


def envelope(B,J):
 GB=good_intervals(B);pts=breakpoints(J,[e for iv in GB for e in iv]);segs=segments_with_heights(J,GB,pts)
 G=defaultdict(lambda:defaultdict(int))
 for j,s,a,b in segs:
  for u,c in [(a,-s),(b,s)]:
   G[u,(-j*u+s*LAM)%1][j]+=c
 G={k:{j:c for j,c in v.items() if c} for k,v in G.items()}
 boundary=set(chain.from_iterable(GB))
 P=lcm(*(u.denominator for u in boundary))
 def coeff(W,m=None):
  K=defaultdict(F)
  for (u,x),v in G.items():
   if m==0 and u not in boundary:continue
   c=sum(v.values()) if m==0 else sum(F(W*c,W+j) for j,c in v.items())
   if c:K[(x-W*u)%1]+=c
  return K
 Ctab=[minmax_sweep(coeff(W,0))[:2] for W in range(P)]
 Cmin=min(t[0] for t in Ctab);Cmax=max(t[1] for t in Ctab)
 D=0
 for v in G.values():
  w=dict(v);w[0]=w.get(0,0)-sum(w.values())
  pos=sorted(j for j,c in w.items() for _ in range(max(0,c)))
  neg=sorted(j for j,c in w.items() for _ in range(max(0,-c)))
  D+=sum(abs(j-k) for j,k in zip(pos,neg))
 K=F(D,16)
 print("shape",B,"C",Cmin,Cmax,"K",K)
 W0=max(B)+1
 bestlo=(F(0),None,None);besthi=(F(0),None,None);ulo=(F(0),None);uhi=(F(0),None)
 checked=skipped=0
 for W in range(W0,20000):
  if W>100 and Ctab[W%P][0]-K/W>ulo[0] and Ctab[W%P][1]+K/W<uhi[0]:
   skipped+=1
   if Cmin-K/(W+1)>ulo[0] and Cmax+K/(W+1)<uhi[0]:
    print("cutoff",W);break
   continue
  checked+=1
  bank=coeff(W)
  lo,hi,t,tt,zs,ks=minmax_sweep(bank)
  if lo<bestlo[0]:bestlo=lo,W,t
  if hi>besthi[0]:besthi=hi,W,tt
  val=sum(c*Fp(-x) for x,c in bank.items())
  if val<ulo[0]:ulo=val,W
  if val>uhi[0]:uhi=val,W

  if Cmin-K/(W+1)>ulo[0] and Cmax+K/(W+1)<uhi[0]:
   break
 print("closed at",W,"shift",bestlo,besthi,"unshift",ulo,uhi,"checked skipped",checked,skipped)
 print("decimal",float(bestlo[0]),float(besthi[0]),float(ulo[0]),float(uhi[0]))
for B,J in [([1],list(range(12))),([1,2,3],list(range(10)))]:envelope(B,J)

```

## Replay 2 (append to the same definitions for unshifted archived tail)

Uses numpy exact int64 numerator lanes, with maxima checked in 244; no floating point comparison, except decimal output for readability.

```python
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
 # sharp all-height tail extrema using joint phase-dependent second-order bound
 D2=0
 for v in G.values():
  w=dict(v);w[0]=w.get(0,0)-sum(w.values())
  pos=sorted(j for j,c in w.items() for _ in range(max(0,c)))
  neg=sorted(j for j,c in w.items() for _ in range(max(0,-c)))
  D2+=sum(abs(j*j-k*k) for j,k in zip(pos,neg))
 K=F(D2,16)
 Wz=924 if B==[1] else 588
 cmin,cmax=F(int(C.min()),scale),F(int(C.max()),scale)
 dmin,dmax=F(int(D.min()),scale),F(int(D.max()),scale)
 Vmin=(F(0),None);Vmax=(F(0),None);checked=skipped=0
 for W in range(Wz,1000000):
  r=W%Q;c=F(int(C[r]),scale);d=F(int(D[r]),scale)
  if W>Wz+100 and c+d/W-K/W**2>Vmin[0] and c+d/W+K/W**2<Vmax[0]:skipped+=1
  else:
   checked+=1
   val=sum(F(W*int(mat[j,r]),scale*(W+j)) for j in J)
   if val<Vmin[0]:Vmin=val,W
   if val>Vmax[0]:Vmax=val,W
  if cmin+dmin/(W+1)-K/(W+1)**2>Vmin[0] and cmax+dmax/(W+1)+K/(W+1)**2<Vmax[0]:
   break
 else:raise AssertionError("tail not certified")
 print("global tail",Wz,W,Vmin,Vmax,float(Vmin[0]),float(Vmax[0]),"checked skipped",checked,skipped)
for B,J in [([1],list(range(12))),([1,2,3],list(range(10)))]:bank(B,J)

```
