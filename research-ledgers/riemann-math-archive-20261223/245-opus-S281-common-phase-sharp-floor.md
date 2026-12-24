# Transfer 245 — opus S281: common-phase adversary, exact non-AP floor and phase law

Source [S281/THM-746](https://github.com/eliottcassidy2000/math/commit/e628fb453a5782901518996186da2dc679d5b2dc), index 3809. THM-746's quadratic expansion correctly harvests the first-order wedge part but retains a large separate endpoint error. Transfers [243](https://github.com/eliottcassidy2000/each-problem/commit/60e8c3fe8a08acce29200c0194f85a3b25e401cd) and [244](https://github.com/eliottcassidy2000/each-problem/commit/12677efff5703aef760fe14c47f4ef3e78d8caef) replace the whole error by its exact endpoint primitive. This session varies its assumptions: the whole fast bank is allowed an arbitrary shared real phase theta, while the slow bank remains anchored.

## 1. Exact phase sweep

For lambda=1/14, let G_B={t: ||bt||>=lambda for b in B}; denote by L(W,theta) the measure of t in G_B with ||(W+j)t+theta||>=lambda for every j in J. A is the two-dimensional arrangement safe area over G_B, independent of W and theta. The floor-integral proof in 243 works literally with Wu+theta. At physical contact (u,x) let c_j be the signed slope coefficients. Then

L(W,theta)=A+sum_{u,x} F({Wu+theta-x}) sum_j c_j/(W+j),  F(z)=z(1-z)/2.

Collect all terms of common phase knot q=(x-Wu) mod1, weight k_q=sum_j c_j/(W+j), with the sum also over contacts having that knot. Since sum k_q=0 (each segment has opposite ends), the second derivative of the correction on every interval between knots is zero: F''=-1 there. The derivative jumps by k_q at q (periodic F' jumps from -1/2 to +1/2). Hence L as a function of theta is a continuous **piecewise linear spline**, not piecewise quadratic. A single sorted-knot sweep starts with
L(W,0)=A+sum k_q F({-q}),
L'_+(W,0)=sum k_q(1/2-{-q}),
then updates linearly and adds k_q at each knot. Both exact minimum and maximum occur at knots; flat minimizers are recovered including all intervals. Complexity O(E log E) rational operations for E endpoint entries, independent of physical fast height.

The uniform phase law is exact too: each consecutive knot interval of length d with unequal endpoint values y,z contributes a uniform distribution on [min(y,z),max(y,z)] with mass d, while a constant interval contributes a point mass d. Its mean is A (integrate over theta, or Fubini). This is a full output law, not a first-moment estimate.

## 2. Uniform-in-phase tail bound

The centered transport estimate in 243 continues to hold uniformly, because F lies in [0,1/8] and centering at 1/16 did not depend on W or theta. Define C(W,theta) from contacts on the actual slow boundary with coefficients sum c_j, so that

|L(W,theta)-A-C(W,theta)/W|<=K/W².

C is itself a piecewise linear spline in theta and periodic in integer W with period dividing P=lcm of slow boundary denominators. Enumerate W modulo P and its knots to certify the global first-order floor. This uses only P=14/84, not the full 97020/8820 endpoint phases. For both archive shapes even this adversarial extrema bank gives exactly the same global C extrema as theta=0:
- B={1}, J=0..11: A=1039/13860, C extrema +/-13/196, K=361/4. For every theta and W>=36, L>0.
- B={1,2,3}, J=0..9: A=2767/61740, C extrema +/-29/84, K=253/4. For every theta and W>=42, L>0.

Positivity follows by the explicit inequality A+minC/W-K/W²>0, increasing in positive W for negative minC. Unlike the ordinary unshifted problem, the shifted bank represents an inhomogeneous but common phase constraint, not independent per-runner phases.

## 3. Sharp finite exceptions and uniform floor

Exact sweep across the finite prefix gives:
1. Shape 1 (legal W>=2): zero mass only at W=2 and theta=0 mod1. For every W>=3 and every theta,
       L(W,theta) >= 11/364.
   Equality occurs exactly at W=3 and theta in [-1/98,+1/98] modulo 1 (all points of the closed interval). Thus the phase distribution at W=3 has an atom of mass 1/49 at its minimum.
2. Shape 2 (legal W>=4): zero mass only at W=4 and theta=0 mod1. For every W>=5 and every theta,
       L(W,theta) >= 191663/9876048.
   Equality occurs exactly at W=10 and theta=0 mod1, an isolated minimum with no atom at this endpoint of its phase distribution.

Proof of exhaustive reduction: the uniform lower bound from section 2 exceeds the candidate positive floor for W>=46/58 respectively, and increases thereafter. Compute exact spline minima for W=2..45 and 4..57 (44+54 heights respectively). This verifies all exceptional zero cases and the claimed exact equality loci on the continuous theta circle, not on a finite phase grid. For independent verification at every minimizing knot, intersect the literal shifted safe intervals using exact rationals; the 98 minima agree. 50 further seeded rational phases per shape also agree. The printed flat intervals and extremal knots certify both equality descriptions. At AP13, theta=0 yields L=0 by equally spaced core, but every nonzero common shift creates positive measure. The excluded AP height has positive masses tending to zero as theta tends to zero, so there cannot be a uniform positive lower bound including that height and all nonzero shifts.

This adds a correlated inhomogeneous robustness result for the two named AP+slow shapes, not a general Lonely Runner theorem; it does not imply robustness against independent fast-runner phases.

## Archive lenses and structural translation

- [Ferrers weak cubic jump layers](https://github.com/eliottcassidy2000/math/commit/bd11fc13c187039d444d94f6f792197c9cbd71a2): a derivative jump is itself the exact observable; here first derivative jumps encode the full continuous phase law.
- [Seven-contact minimal cap-four exclusion wheel](https://github.com/eliottcassidy2000/math/commit/29e8dda550e0844b69ea6c05438a3a309d6d4fa2): literal contact bank gives finite coverage certificates rather than rough union counts.
- [Adversarial folded-Pell phase read](https://github.com/eliottcassidy2000/math/commit/17bc6a7b0c2197c36af58fbe0b1df8ba4c7ecd7a): moves a common phase rather than replacing it by independent noise.

The [two-comb phase-blind tariff](https://github.com/eliottcassidy2000/math/blob/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1/research/ramanujan-lrc-two-added-combs-exact-phase-blind-connected-cover-length.md) addresses arbitrary phases of two added combs. By contrast our common-phase condition treats many fast combs simultaneously, using the physical overlap figure exactly. Abstract-structures: finite signed-knot bank -> continuous linear spline -> mixed atomic/uniform law. Translations: reversible for L as a function of one phase, not for the full arc arrangement. Numerology: the plateau length 1/49 is twice a 1/98 displacement, derived from exact spline knots; no arithmetic coincidence used as a proof.

## Python exact replay

```python
#!/usr/bin/env python3
# Exact arrangement routines from S279 (static generator retained).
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

def solve(B,J):
 GB=good_intervals(B);pts=breakpoints(J,[e for iv in GB for e in iv]);segs=segments_with_heights(J,GB,pts)
 G=defaultdict(lambda:defaultdict(int))
 for j,s,a,b in segs:
  for u,c in [(a,-s),(b,s)]:
   G[u,(-j*u+s*LAM)%1][j]+=c
 G={k:{j:c for j,c in v.items() if c} for k,v in G.items()}
 A=F(0)
 for a,b in zip(pts,pts[1:]):
  for c,d in GB:
   lo,hi=max(a,c),min(b,d)
   if hi>lo:A+=(hi-lo)*(A_J(lo,J)+A_J(hi,J))/2
 boundary=set(chain.from_iterable(GB))
 P=lcm(*(u.denominator for u in boundary))
 def coeff(W,m=None):
  K=defaultdict(F)
  for (u,x),v in G.items():
   if m==0 and u not in boundary:continue
   c=sum(v.values()) if m==0 else sum(F(c,W+j) for j,c in v.items())
   if c:K[(x-W*u)%1]+=c
  return K
 C=min(minmax_sweep(coeff(W,0))[0] for W in range(P))
 Cmax=max(minmax_sweep(coeff(W,0))[1] for W in range(P))
 D=0
 for (u,x),v in G.items():
  w=dict(v);w[0]=w.get(0,0)-sum(w.values())
  pos=sorted(j for j,c in w.items() for _ in range(max(0,c)))
  neg=sorted(j for j,c in w.items() for _ in range(max(0,-c)))
  D+=sum(abs(j-k) for j,k in zip(pos,neg))
 K=F(D,16)
 N=1
 while A+C/N-K/N**2<=0:N+=1
 print("shape",B,"P",P,"C min/max",C,Cmax,"K",K,"uniform cutoff",N)
 fails=[];mins=[];checks=0
 for W in range(max(B)+1,N):
  lo,hi,t,tt,zeros,knots=minmax_sweep(coeff(W));L=A+lo
  assert L>=0
  cur=GB
  for j in J:cur=intersect(cur,shifted_safe(W+j,t))
  assert measure(cur)==L,(W,t,L,measure(cur))
  if L==0:fails.append((W,knots,zeros))
  mins.append((L,W,t))
  checks+=1
 print("failure cases",fails)
 best=min(x for x in mins if x[0]>0)
 # tail lower bound grows monotonically since C<0; stop when strictly above the candidate.
 Z=N
 while A+C/Z-K/Z**2<=best[0]:Z+=1
 for W in range(N,Z):
  lo,hi,t,tt,zeros,knots=minmax_sweep(coeff(W));L=A+lo
  cur=GB
  for j in J:cur=intersect(cur,shifted_safe(W+j,t))
  assert measure(cur)==L
  mins.append((L,W,t));checks+=1
 best=min(x for x in mins if x[0]>0)
 print("global min",best,"Z",Z,"checks",checks)
 for l,w,t in mins:
  if l==best[0]:
   print("minimizers",w,minmax_sweep(coeff(w))[-1],minmax_sweep(coeff(w))[-2])

 # all exact phase extrema first 6 W + random phases
 import random
 rng=random.Random(245)
 for _ in range(50):
  W=rng.randrange(max(B)+1,N+3);t=F(rng.randrange(300),300)
  L=A+sum(c*Fp(t-x) for x,c in coeff(W).items())
  cur=GB
  for j in J:cur=intersect(cur,shifted_safe(W+j,t))
  assert measure(cur)==L
 print("50 other phase checks")
for B,J in [([1],list(range(12))),([1,2,3],list(range(10)))]:solve(B,J)

```
