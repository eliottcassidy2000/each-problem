# Transfer 246 — opus S282: output-law phase decoding by just two moments

Source [S282/THM-747](https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4), chronological index 3810. S282 compressed the wedge phase sum by vertex and found full periods 97020/8820. Our [243](https://github.com/eliottcassidy2000/each-problem/commit/60e8c3fe8a08acce29200c0194f85a3b25e401cd), [244](https://github.com/eliottcassidy2000/each-problem/commit/12677efff5703aef760fe14c47f4ef3e78d8caef), [245](https://github.com/eliottcassidy2000/each-problem/commit/f429a7e7e57ac4fcb21b0bcb6d2d80db6463dbf1) replace the full clearance error by a physical-contact primitive and give its common-phase spline. Here we ask precisely what its *unlabeled phase-output law* determines.

## 1. Exact leading law and reflection

For each integer W, let C(W,theta)=sum_{boundary u,x} b(u,x) F({Wu+theta-x}), F(t)=t(1-t)/2. In 245, W[L(W,theta)-A]=C(W,theta)+O(1/W) uniformly in theta. For a uniform shared phase, on each W residue modulo P=lcm of slow-boundary denominators the scaled error therefore converges in W_infinity (couple using the same theta) to the exact spline output law. This is not the unscaled clearance distribution at finite W.

If J={0,...,m}, reflect the arc arrangement by x -> -mu-x (mod1), where u is the slow time. This sends generator j to m-j, reverses its boundary sign, and preserves the slow time. Thus the signed boundary weight at reflected x is -b(u,x). Since periodic F is even, exactly
 C(-W-m,-theta) = -C(W,theta).
Integer W residues may be reduced modulo P. Consequently all even moments are invariant under W -> -W-m and all odd moments change sign. This reasoning works whenever the offset bank is reflected about m/2 (not solely consecutive offsets), with any anchored slow bank.

For the output law, sort spline knots (t_i,y_i) in increasing phase, including endpoints 0,1. On each segment of phase length ell, y_i=s, y_(i+1)=t: if s=t add atom mass ell at s; otherwise add constant density ell/|s-t| on the interval between s,t. A canonical law signature is (signed density jumps at output values, atomic masses). Equal signature iff equal probability law. The rth moment is ell/(r+1) times sum_{k=0}^r s^k t^(r-k), including constant segments. In particular the first moment is identically zero.

## 2. Analytic law for the 12-fast core (B={1}, J=0,...,11)

At u=1/14 there is a sole safe gap with endpoints 1/14,2/14, and at u=13/14 the reflected gap. Thus
 C(W,theta)=F(theta+(W-2)/14)-F(theta+(W-1)/14)+F(theta-(W-2)/14)-F(theta-(W-1)/14)
where F is understood periodically. The derivative is zero except on two disjoint ramp intervals from (1-W)/14 to (2-W)/14 and from (W-2)/14 to (W-1)/14 (coordinates mod1), with slopes -1,+1; integer W prevents overlapping interiors. Each ramp has length lambda=1/14. The upper plateau length from the end of the rising ramp to the start of the falling ramp is k/7, k=(1-W) mod7. Lower plateau length is (6-k)/7. Thus the output law has exactly:
- uniform density 2 on [a,a+1/14],
- lower atom of mass (6-k)/7 at a,
- upper atom of mass k/7 at a+1/14,
where a=-(2k+1)/196, forced by the zero mean. Zero atom masses are omitted. In particular atomic mass 6/7 at every residue, not zero; this is a singular part of the phase-output law (not an adelic singularity claim).

The full law distinguishes exactly W mod7 although the named fixed-phase clock has period14. In fact W+7 is a half-turn of the phase spline. Reflection maps W to 3-W mod7. The variance has four types:
25/115248 (W=1,2), 85/115248 (0,3), 121/115248 (4,6), 19/16464 (5), residues mod7. Adding the third moment distinguishes all seven. At W=5 the third moment is zero and the law is reflection-symmetric.

## 3. Exact 84-phase reconstruction for the 10-fast core (B={1,2,3}, J=0,...,9)

At P=84, compute the exact signed boundary knots over the slow good intervals and their piecewise-linear splines. Rational signatures and moments give:
* 84 distinct laws (none collide), also 84 distinct splines modulo theta-translation or reflection.
* 40 distinct variances. The reflection W -> 75-W mod84 gives 42 pairs. There are exactly two additional pair collisions: residues {2,3,72,73} and {30,31,44,45}, each a four-class variance bucket. Every other variance bucket is one reflection pair.
* All 84 pairs (variance, third moment) are distinct; no third moment equals zero. Thus **two exact scalar moments of the limiting phase-output law recover W mod84**, despite forgetting the actual phase. Reflection is essential: variance on its own cannot do this; even the entire absolute-value law cannot distinguish a reflected pair, whereas signed third moment can.
* Atomic masses vary from 11/42 to 2/3 across residues (the latter at 37,38); zero atomic mass never occurs. The extrema of variance are 397/444528 (W=9,66) and 181/10584 (12,63).

The exact replay evaluates 14+84 phase residues, checks the reflected full law, canonicalizes derivative-jump and atom measures, and checks the two-moment decoder. No floating equality comparisons. All claims concern the specified carriers, not arbitrary spline reconstruction. A generic folded spline can have equal output distributions without being phase-translate equivalent; the lack of such a collision in this finite family is a result, not a general theorem.

## 4. Cross directions

- [Balanced split histogram reconstruction](https://github.com/eliottcassidy2000/math/commit/cd36141dcbc713072410e81dbc4035e1867d8f71): a histogram can be a sufficient observer only in a specified family. Here the two signed moments suffice.
- [Reflection-erased four-marker deck chirality](https://github.com/eliottcassidy2000/math/commit/dc832dc2891a762212dbd9b2a9c56097ef0e2a7d): sign-erasing projection is exactly the missing chirality in the phase law.
- [Dihedral mod-four Paley chirality](https://github.com/eliottcassidy2000/math/commit/835660e09143bb4acfbc1508ba3dc95e39dff002): reflection can act by sign rather than by equality. The spline reflection has an exact sign law, unlike a numerical comparison of Hamilton counts.

Peer [finite log-frequency moment observer](https://github.com/eliottcassidy2000/each-problem/commit/28a8dbc9e70e5838b0cccf1f91bcf8984ca08d4c) forgets frequency even at every even moment. The analogue here is the exact reflection ambiguity of all even moments, while the third moment fixes the signed phase on this carrier. A time-lag covariance could expose labeled knot separations from a full uniform output law, but no universal frequency recovery claim is made.

Abstract-structures: labeled spline -> law signature -> two-scalar compressed observer; translations: inverse exact on these phase residue families, not arbitrary curve geometry; numerology: 7 and 84 are proved output clocks, with period-halving at one slow runner and no halving at three. Arithmetic echoes are not used as evidence.

## Exact rational replay

```python
#!/usr/bin/env python3
# Adapted exact arrangement routines from S279.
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


def vertices(K):
 z=sum(c*Fp(-x) for x,c in K.items())
 sl=sum(c*(F(1,2)-(-x)%1) for x,c in K.items())
 prev=F(0);vals=[(F(0),z)]
 for x,c in sorted(K.items()):
  if not x:continue
  z+=sl*(x-prev);vals.append((x,z));sl+=c;prev=x
 z+=sl*(1-prev);assert z==vals[0][1]
 return vals+[(F(1),z)]
def signature(K):
 jumps=defaultdict(F);atoms=defaultdict(F);mu=var=third=F(0)
 for (a,x),(b,y) in zip(vertices(K),vertices(K)[1:]):
  mu+=(b-a)*(x+y)/2
  var+=(b-a)*(x*x+x*y+y*y)/3
  third+=(b-a)*(x**3+x*x*y+x*y*y+y**3)/4
  if x==y:atoms[x]+=b-a
  else:
   lo,hi=min(x,y),max(x,y);c=(b-a)/(hi-lo)
   jumps[lo]+=c;jumps[hi]-=c
 assert mu==0
 return (tuple(sorted((x,c) for x,c in jumps.items() if c)),tuple(sorted((x,c) for x,c in atoms.items() if c))),var,third
def canon(K):
 pts=sorted((q,w) for q,w in K.items() if w)
 if not pts:return ()
 out=[]
 for sign in [1,-1]:
  for q,_ in pts:
   out.append(tuple(sorted(((sign*(x-q))%1,w) for x,w in pts)))
 return min(out)
def exact_phase_law(B,J):
 GB=good_intervals(B);pts=breakpoints(J,[e for iv in GB for e in iv]);segs=segments_with_heights(J,GB,pts)
 Bdy=set(chain.from_iterable(GB));G=defaultdict(F)
 for j,s,a,b in segs:
  for u,c in [(a,-s),(b,s)]:
   if u in Bdy:G[u,(-j*u+s*LAM)%1]+=c
 G={k:v for k,v in G.items() if v}
 P=lcm(*(u.denominator for u in Bdy)); laws=defaultdict(list);geom=defaultdict(list);vars=defaultdict(list);pair=defaultdict(list);records={}
 for W in range(P):
  K=defaultdict(F)
  for (u,x),c in G.items():K[(x-W*u)%1]+=c
  sig,var,third=signature(K); laws[sig].append(W);geom[canon(K)].append(W); vars[var].append(W);pair[(var,third)].append(W);records[W]=(sig,var,third)
 print("shape",B,"P",P,"law count",len(laws),"orbit count",len(geom),"variance count",len(vars))
 print("laws",list(laws.values()))
 print("geom",list(geom.values()))
 print("variance",[(str(v),ww) for v,ww in sorted(vars.items())])
 print("equal law different orbit",[(v,[a for a in geom.values() if set(a)&set(v)]) for v in laws.values() if sum(bool(set(a)&set(v)) for a in geom.values())>1])
 print("moment pair count",len(pair),"coll", [v for v in pair.values() if len(v)>1])
 for W in range(P):
  sig,var,third=records[W]; sig1,var1,third1=records[(-W-max(J))%P]
  sj,sa=sig
  assert sig1==(tuple(sorted((-x,-w) for x,w in sj)),tuple(sorted((-x,w) for x,w in sa)))
  assert var==var1 and third==-third1
 print("reflection checked",P)
 print("third zero", [W for W in range(P) if records[W][2]==0])
 print("atom counts",[(ww,len(sig[1]),sum(c for _,c in sig[1])) for sig,ww in laws.items()])
 print("law minimal period",next(d for d in range(1,P+1) if P%d==0 and all(any(w in v and (w+d)%P in v for v in laws.values()) for w in range(P))))
 print("variance minimal period",next(d for d in range(1,P+1) if P%d==0 and all(any(w in v and (w+d)%P in v for v in vars.values()) for w in range(P))))
for B,J in [([1],list(range(12))),([1,2,3],list(range(10)))]:exact_phase_law(B,J)

```
