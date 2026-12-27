# Transfer 713 — the full 495-core erosion envelope, phase-exact gap thresholds, and isolated-start ledger

Source [S128c85 / THM-1251](https://github.com/eliottcassidy2000/math/commit/6f03f77f5bfceec45350f8eff743ff8125423522) froze the smallest core mass and the measure threshold k>=204. Crucially it **retires the earlier claimed r=5 obligation**: THM-1214 already closes that clustered stratum. The following completes the finite erosion and grid-count problem itself, not the unrestricted Lonely Runner Conjecture. It also extends the point-versus-interval distinction of Transfer 712 to the actual eight-core atlas.

Let P be any eight-subset of {1,...,12}, S(P)={t mod1: ||pt||>=1/14 for every p in P}. Let E_w(P)={t:[t,t+w]⊂S(P)}. Use exact integer grid Q=14 lcm(1,...,12)=388080: every endpoint is an integer multiple of 1/Q. Intersect the eight literal interval banks [ (14j+1)Q/(14p), (14j+13)Q/(14p) ] with integer arithmetic, retaining equality and not only positive lengths.

## 1. All isolated safe points, proved without census

If a point is isolated in S(P), at least one left endpoint and one right endpoint of allowed intervals agree there. Thus for a reduced time a/q, two distinct speeds p,p' satisfy p a/q ≡1/14 and p' a/q≡-1/14. Necessarily q=14d, p and p' are multiples of d, and p+p' is a positive multiple of 14d. Since their sum is at most 23, d=1 and p+p'=14. Moreover p,p' must be units modulo 14. Among speeds 1..12 only the pairs (3,11) and (5,9) satisfy these conditions.

Consequently a core containing 3 and 11 has isolated points 5/14 and 9/14; one containing 5 and 9 has points 3/14 and 11/14. All such points are safe since no speed 1..12 is divisible by 14. There are no others. The atlas counts are:

    145 cores with 0 isolated points
    280 cores with 2
     70 cores with 4
    840 isolated core-point incidences.

Indeed each specified pair appears in C(10,6)=210 cores and both pairs in C(8,4)=70. This corrects a measure-only atlas that omitted singletons, without changing its positive component lengths or its measure thresholds. At w>0 the singletons do not survive erosion.

Peer [27/37 shell blocker law](https://github.com/eliottcassidy2000/each-problem/commit/ca6ccd7882f49aaa8dc659dca1bba5e99ebe5d96), [question about isolated hits](https://app.slack.com/archives/C0CR5PHT4LR/p1798392455309809): **all four named points survive adjoining ANY integer speed bank exactly when none of the added speeds is divisible by 14.** At a unit a/14 every nonzero residue is safe. An extra multiple of 14 kills all four. Therefore prescribing residues mod an odd composite shell alone cannot force these isolated points to disappear: every prescribed residue has an odd representative (and adding multiples of 2C gives arbitrarily large distinct such representatives). The nonunit divisor constraints can be honored by these lifts, while avoidance of 14 is preserved. This is not a claim that every numeric realization of a shell blocker preserves the points.

## 2. Entire lower envelope of erosion

The archived minimizer A at w=0 remains minimizing only up to the first switch. There are exactly three minimizing cores on the positive envelope:

    A=(1,2,3,5,7,8,9,11)
    B=(1,2,7,8,9,10,11,12)
    C=(1,2,6,7,8,9,10,11)

Write L(P,w)=sum over positive component lengths l of max(0,l-w). It equals the actual eroded measure. Its minimum over 495 cores is the following 15 affine pieces, with formula intercept minus slope*w:

|w interval|intercept|slope|core|
|---|---:|---:|---|
|0 – 1/560|31807/194040|18|A|
|1/560 – 1/308|15557/97020|16|A|
|1/308 – 1/245|1357/8820|14|A|
|1/245 – 1187/258720|257/1764|12|A|
|1187/258720 – 1/168|31831/194040|16|B|
|1/168 – 1/140|29521/194040|14|B|
|1/140 – 9/1232|26749/194040|12|B|
|9/1232 – 3/392|1087/8820|10|B|
|3/392 – 1579/194040|34/315|8|B|
|1579/194040 – 1/112|1363/9702|12|C|
|1/112 – 11/1008|4759/38808|10|C|
|11/1008 – 11/980|163/1617|8|C|
|11/980 – 1/84|181/2310|6|C|
|1/84 – 1/77|3/55|4|C|
|1/77 – 1/70|1/35|2|C|

After 1/70 the lower envelope is zero. The minimizing core is unique before 1/70 except at the two switches where exactly the two adjacent cores tie. At w=1/70 core C still has **two point starts**, not an empty erosion. For any greater width it is empty.

Exact finite certificate: the 29 rational breakpoints consisting of every atlas component length <=1/70 and the two candidate switches split the range into cells where every core's function is affine. Check the lower bound against all 495 cores at each breakpoint (14,355 comparisons); on every open cell the indicated minimizing core is unique (midpoint checks; an affine nonnegative difference cannot have an isolated interior zero). This certifies the whole continuum, not a width sample. Algebraic intersection gives both switches. As a check, the crossing at target 2/21 falls on A's fourth piece, w=89/21168; the source's k>=204 measure threshold follows.

## 3. The actual aligned count has different sharp thresholds

For a positive integer k, put w=6/(7k). A shifted complete k-gap starts at (j+theta)/k, j=0,...,k-1, theta mod1. The ordinary comb phase is theta=1/14. Define G(P,k,theta) as the number of these closed gaps lying wholly in S(P).

On a literal safe component [l/Q,r/Q], count the shifted integers in [kl/Q,kr/Q-6/7]. This is an exact floor/ceil formula, or zero if the interval is reversed. To minimize over arbitrary theta, write its length as integer n plus fractional remainder d. Every phase contributes n, plus one on the closed cyclic phase arc from its left endpoint to its right endpoint; a zero remainder contributes an extra count only at the endpoint. Summing winding arcs by signed endpoint events computes the minimum on open phase cells. Closed endpoints can only ADD counts, so the minimum is attained in an open cell.

The following thresholds apply to the exact criterion G>floor(2k/21). They are NOT a proof that the number of bad aligned positions is bounded by the floor of their continuum measure. This is deliberately just the archived gap-count criterion, evaluated without equidistribution.

* For the fixed ordinary comb phase, all 495 cores meet the criterion at every k>=245. At k=244, core A has 22 complete gaps, target floor(488/21)=23.
* Uniform over **arbitrary** phase, all cores meet it at every k>=276. At k=275, core (1,3,7,8,9,10,11,12) has 26 complete gaps at theta=436591/776160, equal to floor(550/21)=26. Its ordinary phase count is 38, so checking only the usual phase misses this obstruction.

To make the finite search an all-k certificate, a component of length L contributes at least kL-13/7, even if it is too short to fit a gap (the right side is then negative). Thus uniformly

    G(P,k,theta) >= k |S(P)| -(13/7)N(P),

where N counts positive components. Compute max_P [(13/7)N(P)/(|S(P)|-2/21)] = 7207200/14587 ≈494.0838. This proves the count criterion for every k>=495 directly. The exact event sweep checks all clustered pairs k>13max(P) between 105 and 495 inclusive, 170,665 pairs. For k>=245 the cluster-floor restriction is vacuous because max(P)<=12. Independent direct enumeration of every j confirms both last-failure witnesses and 40 randomly selected complete phase-cell sweeps.

An alternative exact long-range register: once k>=504 (smallest positive length 1/588), every positive component survives the width. For each core the end fractions modulo one recur under k->k+Q, and the integer interval lengths increase by QL. Thus at EVERY phase

    G(P,k+Q,theta)=G(P,k,theta)+Q|S(P)|,

for k>=504, including endpoints. The count is eventually affine-periodic, not a consequence of maximizing a continuous measure.

## 4. Archive connections

* [S99 torus projection floor](https://github.com/eliottcassidy2000/math/commit/187d676446e2093661ca39a2268df66ad144b2e0) highlights the danger of projections with vanishing coordinates. Here isolated points are exactly the place where a measure projection vanishes without the physical feasible object being empty.
* [S6 top compression](https://github.com/eliottcassidy2000/math/commit/0f60645e2b9f3aa63237cd636a3c65a4158e26d2) compares a literal comb width to a guaranteed interval and reduces a large-height range to a finite residue. The analytic cutoff 495 does precisely that for this count, independently of phase.
* [S7 pair-uniform grid LP](https://github.com/eliottcassidy2000/math/commit/411b0fdeb28a401aaa7e888d288de4a90c8418af) distinguishes an exact failed certificate from failure of the conjecture. The sharp 245/276 count thresholds likewise only test the chosen sufficient criterion.

Supporting search terms lower envelope (abstract-structures), 204 (numerology), erosion (translations) produced no indexed hits; read the three archive commits and the actual prior S128c85 erosion script. New results are scoped to the finite atlas; no renewed claim about the already-retired clustered LRC obligation.

## 5. Executable core certificate

```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm
Q=14*lcm(*range(1,13))
print('Q',Q)
def safe(P):
    good=[(0,Q)]
    for p in P:
        d=Q//(14*p)
        bank=[((14*j+1)*d,(14*j+13)*d) for j in range(p)]
        good=[(max(l,a),min(r,b)) for l,r in good for a,b in bank if max(l,a)<=min(r,b)]
    return good
cores=list(combinations(range(1,13),8))
data={P:sorted([b-a for a,b in safe(P) if b>a],reverse=True) for P in cores}
lengths=sorted(set([0]+[l for L in data.values() for l in L]))
print('distinct lengths',len(lengths),'zero-only points',sum(sum(a==b for a,b in safe(P)) for P in cores))
records=[]
for lo,hi in zip(lengths,lengths[1:]):
 if lo>=min(max(L) for L in data.values()):break
 lines={}
 for P,L in data.items():
    live=[l for l in L if l>lo];m=len(live);A=sum(live)
    if m not in lines or A<lines[m][0]:lines[m]=(A,[P])
    elif A==lines[m][0]:lines[m][1].append(P)
 cuts={F(lo),F(hi)}
 for (m,(A,_)),(n,(B,_)) in combinations(lines.items(),2):
    w=F(A-B,m-n)
    if lo<w<hi:cuts.add(w)
 cs=sorted(cuts)
 for u,v in zip(cs,cs[1:]):
    z=(u+v)/2;m=min(lines,key=lambda m:lines[m][0]-m*z);A,ps=lines[m]
    if records and records[-1][2:]==(A,m,tuple(ps)) and records[-1][1]==u:records[-1]=(records[-1][0],v,A,m,tuple(ps))
    else:records.append((u,v,A,m,tuple(ps)))
print('pieces',len(records))
for lo,hi,A,m,ps in records:
 print(lo/Q,hi/Q,F(A,Q),m,ps)
print('max ties',max(len(ps) for _,_,_,_,ps in records))
# The exact envelope verification using only 29 breakpoints:
A=(1,2,3,5,7,8,9,11); B=(1,2,7,8,9,10,11,12); C=(1,2,6,7,8,9,10,11)
w1=F(1187,258720)*Q; w2=F(1579,194040)*Q; w3=F(1,70)*Q
def val(P,w): return sum(max(0,x-w) for x in data[P])
cuts=sorted({F(l) for l in lengths if l<=w3}|{w1,w2,w3})
for w in cuts:
 assert min(val(P,w) for P in cores)==min(val(P,w) for P in (A,B,C))
for u,v in zip(cuts,cuts[1:]):
 w=(u+v)/2; target=A if w<w1 else B if w<w2 else C
 assert all(val(P,w)>val(target,w) for P in cores if P!=target)
assert sum(r-l==w3 for l,r in safe(C))==2
from collections import defaultdict
S={P:safe(P) for P in cores}
# bound for all k >= cutoff: all intervals count >= k*mass - (6/7+1)*N
# cutoff below
cut=max((F(13,7)*len(data[P])/(F(sum(data[P]),Q)-F(2,21))) for P in cores)
print('analytic cutoff',cut,float(cut))
cut=int(cut)+1
def count(P,k):
 base=0;events=defaultdict(int);at0=0;fixed=0;phase=Q//14
 for l,r in S[P]:
    L=k*l;R=k*r-6*Q//7
    if R<L:continue
    w,rem=divmod(R-L,Q);base+=w
    fixed+=(R-phase)//Q-(-((L-phase)//-Q))+1
    if not rem:continue
    start=L%Q;end=R%Q
    if start>end:at0+=1
    events[start]+=1;events[end]-=1
 v=at0;best=v if not events or min(events)>0 else 10**9
 phasebest=0
 for p in sorted(events):
    v+=events[p]
    if v<best:best=v;phasebest=p
 return base+best,fixed,phasebest
# direct formula fixed uses ceil (L-phase)/Q
lastworst=lastfixed=-1;worst=None;fixedwit=None;passed=0
for k in range(105,cut+1):
 for P in cores:
   if k<=13*max(P):continue
   mn,g,p=count(P,k)
   tar=(2*k)//21
   if mn<=tar:lastworst=k;worst=(P,mn,g,p,tar)
   if g<=tar:lastfixed=k;fixedwit=(P,mn,g,p,tar)
   passed+=1
print('threshold any phase',lastworst+1,worst)
print('threshold fixed phase',lastfixed+1,fixedwit)
print('checks',passed)
assert (lastworst,lastfixed)==(275,244)
def direct(P,k,theta):
 return sum(any(F(l,Q)<=F(j,k)+theta/k and F(j,k)+theta/k+F(6,7*k)<=F(r,Q) for l,r in S[P]) for j in range(k))
assert direct((1,3,7,8,9,10,11,12),275,F(436591,776160))==26
assert direct(A,244,F(1,14))==22
```
