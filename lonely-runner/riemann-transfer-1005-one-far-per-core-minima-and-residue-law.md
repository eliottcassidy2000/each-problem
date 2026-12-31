# Transfer 1005: exact defect-one minima and eventual residue law

Source [Opus S4, 5fe4c8a](https://github.com/eliottcassidy2000/math/commit/5fe4c8a19ef17f9ab8810496c0c6cc579be9a766) and [later HYP-9024](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-9024-neartight-defect-one-rigidity-lrc14.md) read. The [actual closure script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_defect1_closure_opus_S4.py) uses floats and small tolerances in interval carving despite the exact-rational description. The following replacement is literally rational and extends the fixed near-tight threshold to the minimum of EACH infinite single-far family and an eventual formula for all far speeds.

Let C_j={1,...,13} minus j, V_j(w)=C_j union {w}, w≥14. All are primitive. Put M(C)=max_t min_{v∈C}||vt||, and let L(C,h) be the maximum length of a component of {t:min_{v∈C}||vt||>h}. (This is clearance, not safe-time measure.)

## 1. All-height per-core minimizers

If h<M(C), then M(C union {w})≤h implies each connected open safe component lies in a single closed w-danger tooth. Thus w≤floor(2h/L(C,h)). Given a candidate witness with M=h this turns its entire infinite minimization into a finite verification. It works at the endpoint h itself; an open interval exactly matching the width of a closed tooth is permitted.

The table gives the exact core clearance, minimum over every integer w≥14, entire equality list, and the certified inclusive far-speed cap for checking that minimum:

| dropped j | M(C_j) | min M(V_j(w)) | all minimizing w | cap | L(C_j,h) |
|---:|---:|---:|---|---:|---:|
|1|2/15|1/9|16|17|1/78|
|2|2/17|3/32|19|24|1/128|
|3|2/17|2/19|14,17,20,34,37,51|66|2/627|
|4|2/19|2/23|38|44|1/253|
|5|2/19|2/21|14,19,24,33,38,57,76|90|2/945|
|6|2/23|3/40|69|72|1/480|
|7|1/7|1/11|14|17|3/286|
|8|1/8|2/23|16|18|2/207|
|9|1/9|2/23|18|26|2/299|
|10|1/10|2/27|20|26|2/351|
|11|1/11|2/25|22|32|1/200|
|12|1/12|1/14|24|35|1/245|
|13|1/13|2/27|26|48|1/324|

All 346 necessary finite candidates checked by integer pair-sum maximization, with the interval length computed using exact Fraction intersection. The source's six empty cores at h=3/41 are therefore explained by their actual much larger optimal clearances, not just excluded at that one threshold.

At h=2/27 the per-core caps are
  4,10,13,22,22,66,10,11,14,26,19,46,48.
Exactly 159 candidate boards remain. The entire one-far locus with M≤2/27 is
  (j,w,M)=(12,24,1/14),(12,36,3/41),(10,20,2/27),(13,26,2/27).
Half-circle witness times are respectively {1/14,3/14,5/14}, {17/41}, {8/27}, {2/27}. Hence the first THREE distinct clearances in this family are exactly 1/14,3/41,2/27. The third is attained by exactly two boards. Adding the full AP (defect zero) adds just another minimum board, not another clearance value. No implication for higher defects is asserted.

Why only pair sums need testing: on a consecutive-zero chamber each individual distance is min of an ascending and descending line; the entire min is min of all such lines. At an interior maximum an ascending line and a descending line must tie (neither alone can be locally maximal). The endpoint equation gives t=k/(v+w), including v=w. Zero walls have value zero and can never be a positive maximum. This proves that exact integer residue checks at those denominators suffice.

## 2. Eventual local peak law for every finite core

Let C be any nonempty finite set of positive integers, B=max C, m=M(C)<1/2. Let P be its set of physical global maximizing times modulo one. At each t0∈P the min-distance function is a tent locally, rising with slope a and falling with slope −b, where a is the largest positively oriented active speed and b the largest negatively oriented active speed. Set theta=w t0−floor(w t0+1/2)∈[−1/2,1/2).

If any core maximizer has |theta|≥m then M(C union {w})=m for every such w, no height restriction. Conversely equality requires that condition, by compactness. Otherwise define
  D_w(t0)=min{ a(m+theta)/(w+a), b(m−theta)/(w+b) }.
For every w>8B³ the exact value is
  M(C union {w})=m−min_{t0∈P} D_w(t0).

**Proof.** Every breakpoint height of the core min, including its own maxima, is rational with reduced denominator ≤2B: a zero or half-turn has denominator ≤2B, and intersection of signed affine lines has denominator dividing a signed sum/difference of speeds. Distinct such heights are separated by at least 1/(4B²). Let h0=m−1/(8B²)>0 (m≥1/(2B) from time 1/(2B)). The components above h0 each consist of exactly one tent around a global maximum: no other breakpoint height lies above h0, and there is no plateau because every slope is a nonzero speed.

At a blocked t0 the nearest candidate on the left satisfies theta−wx=−(m−ax), so x=(m+theta)/(w+a). On the right it satisfies theta+wx=m−bx, so x=(m−theta)/(w+b). Both are inside the corresponding tent for w>8B³, since the cost a x or b x is at most B/w<1/(8B²). Before these intersections the new comb is strictly below the candidate tent value (the linear phase remains in [−1/2,1/2]); farther from t0 the core tent is lower. The two intersections are thus the local optima. Outside the high-level components the core value is ≤h0, strictly worse than these witnesses. Taking the best over all peaks proves the formula.

Let Q=lcm of denominators of the named t0. Along any fixed residue class w mod Q the theta vector stays fixed, so the nonzero loss is a min of explicit rational functions decreasing strictly in w. Therefore every such branch is EVENTUALLY STRICTLY INCREASING toward m, or identically m if a global peak is unblocked. This is an exact eventual rational law, not simply convergence as w→∞.

For the 13 cores, the period Q and all peak triples (time, left slope, right slope) on half-circle are:

|j|Q|peak triples|
|---:|---:|---|
|1|15|(1/15,2,13)|
|2|17|(8/17,13,4)|
|3|17|(6/17,6,11)|
|4|19|(5/19,8,11)|
|5|19|(4/19,10,9)|
|6|23|(4/23,12,11)|
|7|7|(1/7,8,13),(2/7,11,10),(3/7,12,9)|
|8|8|(1/8,9,7),(3/8,11,13)|
|9|9|(1/9,10,8),(2/9,5,13),(4/9,7,11)|
|10|10|(1/10,11,9),(3/10,7,13)|
|11|11|(1/11,12,10),(2/11,6,5),(3/11,4,7),(4/11,3,8),(5/11,9,13)|
|12|12|(1/12,13,11),(5/12,5,7)|
|13|13|(1/13,1,12),(2/13,7,6),(3/13,9,4),(4/13,10,3),(5/13,8,5),(6/13,11,2)|

For j=7,...,13 the only blocked residue is w≡0 mod j, so the eventual formula collapses to:
  M(V_j(w))=1/j if j does not divide w;
  M(V_j(w))=w/[j(w+s_j)] if j divides w and w>17576,
where (s_7,...,s_13)=(8,7,5,7,3,5,1). The equality part actually holds at every w≥14. The drop from the unaugmented peak thus retains a literal residue-and-slope register. For j≤6 the blocked residues are w t0≡0,±1/Q; the displayed slopes give the exact two-sided loss. The table was verified at one w>17576 per residue, 180 exact interval-and-witness checks, without trying every large physical phase.

## 3. Minimal exact replay

```python
from fractions import Fraction as F
from math import lcm,ceil,floor
def peak(V):
 bestn,bestd=0,1;places=[]
 for d in sorted({v+w for v in V for w in V}):
  for k in range(1,d//2+1):
   n=min(min((v*k)%d,d-(v*k)%d) for v in V)
   s=n*bestd-bestn*d
   if s>0:bestn,bestd=n,d;places=[F(k,d)]
   elif s==0:places.append(F(k,d))
 return F(bestn,bestd),sorted(set(places))
def safe(C,h):
 I=[(F(0),F(1))]
 for v in C:
  D=[((k+h)/v,(k+1-h)/v) for k in range(v)]
  I=[(max(a,c),min(b,d)) for a,b in I for c,d in D if max(a,c)<min(b,d)]
 return I
hs=list(map(F,['1/9','3/32','2/19','2/23','2/21','3/40',
 '1/11','2/23','2/23','2/27','2/25','1/14','2/27']))
n=0;hits=[];residue_checks=0
for j in range(1,14):
 C=[v for v in range(1,14) if v!=j];m,P=peak(C)
 h=hs[j-1];assert h<m
 cap=int(2*h/max(b-a for a,b in safe(C,h)))
 A={w:peak(C+[w])[0] for w in range(14,cap+1)}
 assert min(A.values())==h;n+=len(A)
 print(j,m,h,cap,[w for w,z in A.items() if z==h])
 top=F(2,27);cap2=int(2*top/max(b-a for a,b in safe(C,top)))
 for w in range(14,cap2+1):
  zz=peak(C+[w])[0];n+=1
  if zz<=top:hits.append((j,w,zz))
 pp=[(t,max(v for v in C if v*t%1==m),
        max(v for v in C if v*t%1==1-m)) for t in P]
 Q=lcm(*(t.denominator for t in P))
 for r in range(Q):
  w=17577+(r-17577)%Q;cand=[]
  for t,a,b in pp:
   theta=w*t-floor(w*t+F(1,2))
   if abs(theta)>=m:cand.append((m,t))
   else:
    u=(m+theta)/(w+a);v=(m-theta)/(w+b)
    cand.extend([(m-a*u,t-u),(m-b*v,t+v)])
  hh,t=max(cand)
  assert min(min(v*t%1,1-v*t%1) for v in C+[w])==hh
  for a,b in safe(C,hh):assert ceil(w*b-hh)<=floor(w*a+hh)
  residue_checks+=1
assert n==505 and residue_checks==180
assert hits==[(10,20,F(2,27)),(12,24,F(1,14)),(12,36,F(3,41)),(13,26,F(2,27))]
```

## Three fresh archive lenses and peer cross-check

- [Mac-mini defect-0→1 spectrum](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-gap-is-the-defect-0-to-defect-1-jump-macmini-S31.md) stratifies sparse observed minima by longest dilated AP for 12 moving speeds. That is a different defect notion; the present 13-moving-speed literal [1,13] deletion has an all-height proof.
- [Kind-pasteur S140b exact band closure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-2817-from-kind-pasteur-2026-07-24-kps-s140b-7x-sharper-defect-1.md) prices one connected component. The local curvature and phase formula explains why a band becomes harmless again on most residue branches.
- [S141 geometric spread beyond d=7](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-d7-wall-is-not-real-for-large-speeds-kps-S141.md) separates its rigorous lacunary iteration from empirical generic coverage. The present single-outlier limit cannot simply be iterated for an unrestricted number of unbounded outliers.

Peer [Gauss's whole-chamber min-plus law](https://github.com/eliottcassidy2000/each-problem/commit/3c8777d0763be848da840cdef8c29880078aab0a) retains the actual active up/down pair. The eventual formula here uses these two local slopes and exact peak phase: retaining only the peak height loses the residue dependence. Also the latest Euclid [sharp coefficient collision](https://github.com/eliottcassidy2000/each-problem/commit/c071221c36600bca08e26acf09c88160d7c72ad5) answers transfer 1004's separate rational-lattice question; no duplicate claim of its sharp result.
