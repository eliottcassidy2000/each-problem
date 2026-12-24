# Transfer 243 — opus S279: global endpoint primitive eliminates the wedge error bank

Source: [THM-745 at S279](https://github.com/eliottcassidy2000/math/commit/acb92c9d97cd27b1a19c8e57503d467cb93aeffc), manifest index 3807, opus 2026-07-14 S279. The archived proof pairs oriented residuals for W>=14 max J; later [THM-747](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/01-canon/theorems/THM-747-phase-sum-triangulation.md) still had standing cutoffs 339/513 and a large periodic phase bank. The following is a direct exact primitive for the *whole* measure, not an asymptotic wedge approximation.

## 1. Full-inside no-wrap holds at every W

Let lambda=1/14, B a fixed positive slow-speed bank, J a finite nonnegative integer offset bank containing zero. The exposed boundary of a forbidden arc in the phase torus is x=-ju+s lambda mod1, s in {+1,-1}. Exposure means that this boundary is not strictly inside any other forbidden arc. Thus at every exposed point the representative h in [0,1) is in [lambda,1-lambda], because of the j=0 static arc. On every connected segment where an exposed boundary remains named, the lift h(u) cannot cross 0: it would have to pass through that forbidden open band. Every complete grid strip [m/W,(m+1)/W] contained in the segment therefore has h((m+1)/W)=h(m/W)-j/W, with both heights in the same band. Taking closures admits integral segment endpoints. Hence every full-inside crossing has h_m>=j/W, not merely when W>=14j. The archived no-wrap residual -(K+1)(j/W)^2/2 and the mirror pairing are valid for every positive integer W (also if no whole strip exists). This does not assert no wrap in partial strips. Exact replay: 6548 full cells across W=1,...,100 on the two shapes.

## 2. Exact endpoint formula for the full measure, at every W

Let G_B={u in [0,1]: ||bu||>=lambda for every b in B}. For each u, remove the forbidden arcs of radius lambda centered at -ju; denote the remaining safe arcs by S(u). Let A=int_{G_B} |S(u)|du and L(W)=measure{u in G_B: Wu mod1 in S(u)}. This is the actual runner-clearance measure for B union {W+j:j in J}; boundary equality does not affect measure.

Partition G_B at the arc-arrangement events. On each subinterval a safe gap has lifted endpoints r(u)=-ju+lambda+integer and ell(u)=-ku-lambda+integer, chosen so 0<=ell-r<=1. Its indicator along the slope-W graph equals floor(Wu-r)-floor(Wu-ell) almost everywhere. Since floor(x)=x-{x} and F(x)=x(1-x)/2 periodically extended has derivative 1/2-{x} almost everywhere, integrating gives precisely the gap area plus [F({Wu-r})/(W+j)-F({Wu-ell})/(W+k)] evaluated at its ends. Integer lifts do not affect F. Combining adjacent segments retaining their boundary labels gives

**L(W)=A+sum_{(j,s,a,b) exposed} s [F({(W+j)b-s lambda})-F({(W+j)a-s lambda})]/(W+j).**

Retain j=0 as well. This exact formula includes partial strips, vertex caps, quadratic wedge remainders, and any segment shorter than one grid cell. There is no cutoff on W beyond positive W+j. One-dimensional exact rational interval intersection independently checks it.

## 3. First-order cancellation at actual endpoint positions

For each endpoint u of an exposed segment, let x=(-ju+s lambda) mod1. Group by the *named pair* (u,x), with integer c_j equal to sum of +s on ending segments and -s on starting segments of slope j. The correction is sum F({Wu-x}) sum_j c_j/(W+j). At an interior u of G_B every group has sum_j c_j=0. Proof: choose a sufficiently small phase interval about x containing no other contact, with endpoints not on any arc boundary. The difference of safe indicators at its ends is the signed number of boundaries in it, and is locally unchanged as u passes the event. Thus the signed arriving/departing counts agree, including multiple simultaneous contacts and openings or closings. The only possibly nonzero totals b(u,x)=sum c_j are on the actual boundary of G_B.

Define C(W)=sum_{boundary u,x} b(u,x)F({Wu-x}). The period divides P=lcm denominators of the slow boundary sites, not the lcm of all arrangement sites. Subtracting C(W)/W makes each group a balanced signed multiset of slopes (insert -b copies at slope zero). Pair ordered positive and negative slopes j,k, minimizing the cost D=sum |j-k|. The group coefficient error is <=D/W^2 from |1/(W+j)-1/(W+k)|<=|j-k|/W^2. Also the sum of all coefficients of the error is zero (each segment contributes opposite end signs; the same holds for b). Center F by 1/16, since 0<=F<=1/8. Hence, globally,

**|L(W)-A-C(W)/W| <= D/(16W^2).**

This is a uniform explicit O(W^-2) estimate with exact periodic 1/W coefficient. For integer W, limsup W|L(W)-A| equals max of |C| on its finite period, not merely a bound. This is distinct from the archive's first-order wedge term by itself.

## 4. Exact small bank and all-height conclusions

For the archive's two 13-runner shapes:
- B={1}, J={0,...,11}: A=1039/13860, 196 segments, 198 physical event groups; P=14, min/max C=±13/196, D/16=361/4. Uniform positivity from W>=36.
- B={1,2,3}, J={0,...,9}: A=2767/61740, 176 segments, 190 physical event groups; P=84, min/max C=±29/84, D/16=253/4. Uniform positivity from W>=42.

Thus the exact first-order limsup constants are 13/196 and 29/84, replacing the loose bounds 2.112/8.357 in THM-747. The finite banks below 36/42 (and direct replays through W=79) give positive measure for every distinct-speed case other than W=2 in the first shape and W=4 in the second: both are AP13, M=1/14 by the pigeonhole bound and t=1/14 witness. A positive measure at lambda=1/14 entails a strictly larger margin somewhere, since equality for one speed occurs at only finitely many points. All-height conclusion for these two shapes, no assertion of general LRC. The exact phase formula and smaller bank are new; this does not claim that these two shapes had never been independently closed by a larger certificate.

For general B,J the analytic formula and bound hold with rational interval endpoints and nonnegative shifts; computing A and the finite event ledger is the remaining input. This permits standalone verification rather than numerical equidistribution.

## 5. Three archive lenses and peer comparison

- [Ramified-hyperbola Bernoulli endpoint average](https://github.com/eliottcassidy2000/math/commit/f1d950690304d35f92cbb8896e35e1157323255e): the same periodic primitive removes a discretization fault, but here it is pointwise exact before averaging.
- [Periodic Gilbreath phase-turn](https://github.com/eliottcassidy2000/math/commit/b45e19d4d3587cbaeac501eff0cac04d48dcbd5e): only the retained slow boundary clock is needed at first order; a whole fine phase bank is not necessarily the minimal observer.
- [One-cell integral root transport](https://github.com/eliottcassidy2000/math/commit/6a5a45919c37cdf071468310894fbddbad6d0263): first pair the actual marks; opposite coefficients at different locations cannot simply cancel.

The [peer's exact two-comb kept-interval tariff](https://github.com/eliottcassidy2000/math/blob/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1/research/ramanujan-lrc-two-added-combs-exact-phase-blind-connected-cover-length.md) also retains boundaries instead of treating combs as independent; the present identity prices an entire correlated family with common slope W. Abstract-structures: oriented contact cancellation then sorted transport on slope index. Translations: the actual runner measure and endpoint formula are equal, but the 1/W coarse read is not reversible for finite W. Numerology: 14 vs84 are actual denominator clocks (42 is a certified cutoff, not an inferred numerological property).

## Exact rational code

```python
#!/usr/bin/env python3
# Adapted exact interval-arrangement routines from opus S279, with j=0 retained.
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
from math import lcm,ceil
from itertools import chain

def ff(x):
    x%=1
    return x*(1-x)/2

def actual(V):
    return measure(good_intervals(V))

def event_bank(J,B):
    GB=good_intervals(B)
    pts=breakpoints(J,[e for iv in GB for e in iv])
    segs=segments_with_heights(J,GB,pts)
    groups=defaultdict(lambda:defaultdict(int))
    for j,s,a,b in segs:
        for u,c in [(a,-s),(b,s)]:
            x=(-j*u+s*LAM)%1
            groups[u,x][j]+=c
    groups={k:{j:w for j,w in v.items() if w} for k,v in groups.items()}
    boundary=set(chain.from_iterable(GB))
    assert all(sum(v.values())==0 for (u,x),v in groups.items() if u not in boundary)
    A=F(0)
    for a,b in zip(pts,pts[1:]):
        for c,d in GB:
            lo,hi=max(a,c),min(b,d)
            if hi>lo:A+=(hi-lo)*(A_J(lo,J)+A_J(hi,J))/2
    def estimate(W):
        return A+sum(ff(W*u-x)*sum(F(c,W+j) for j,c in v.items()) for (u,x),v in groups.items())
    P=lcm(*(u.denominator for u in boundary))
    C=[sum(ff(W*u-x)*sum(v.values()) for (u,x),v in groups.items() if u in boundary) for W in range(P)]
    # balanced positive/negative transports, inserting j=0 for net boundary mass
    T=0
    for (u,x),v in groups.items():
        w=dict(v);w[0]=w.get(0,0)-sum(w.values())
        pos=sorted(j for j,c in w.items() for _ in range(max(0,c)))
        neg=sorted(j for j,c in w.items() for _ in range(max(0,-c)))
        assert len(pos)==len(neg)
        T+=sum(abs(j-k) for j,k in zip(pos,neg))
    K=F(T,16)
    print("shape",B,J,"A",A,"segments",len(segs),"event groups",len(groups),"P",P,"min C",min(C),"max C",max(C),"K",K)
    # exact error lower bound A+C/W-K/W^2; sufficient W
    N=1
    while A+min(C)/N-K/N**2<=0:N+=1
    print("all phase cutoff",N)
    # use residue-adaptive cutoff below N, identify exact actual zero cases
    unproved=[W for W in range(1,N) if A+C[W%P]/W-K/W**2<=0]
    print("unproved",len(unproved),max(unproved,default=0))
    good=[];bad=[]
    for W in range(1,max(N,80)):
        if set(B)&{W+j for j in J}:continue
        val=estimate(W); assert val==actual(B+[W+j for j in J]),(W,val,actual(B+[W+j for j in J]))
        if W in unproved:
            (good if val>0 else bad).append(W)
    print("zero exact",bad,"unproved positive",len(good))
    # pair all full cells with all W; no wrap
    count=0
    for j,s,a,b in segs:
        for W in range(1,101):
            for m in range(ceil(a*W),(b*W).__floor__()):
                h=(s*LAM-F(j*m,W))%1
                assert h>=F(j,W) or j==0,(j,s,a,b,W,m,h)
                count+=1
    print("full cells",count)

for B,J in [([1],list(range(12))),([1,2,3],list(range(10)))]:
    event_bank(J,B)


```
