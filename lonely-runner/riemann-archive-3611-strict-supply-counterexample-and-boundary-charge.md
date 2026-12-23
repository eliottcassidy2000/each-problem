# Riemann archive rotation 47 — S250: strict-supply counterexample, moving-shape gap, and exact boundary-charge realization

Source [klein S250, 2026-07-11](https://github.com/eliottcassidy2000/math/commit/a5241433c12f7af7d77aa65303e26d7c3b3fb24f), frozen index3611. The source proposes THM-698 shape audit and THM-701 quantitative supply, treating the shape-coverage gap as empty because all speeds >13 are written V-e. Audit the actual Lean interfaces first; there is a decisive obstruction to the STRICT version of this citation, even before quantitative concerns. Then develop an exact fixed-shape finite-height transfer, stronger than the usual O(1/V) error. This does not refute the ordinary closed lonely-runner conjecture.

## 1. The actual strict certificate citation is FALSE

The pinned [LRCReachDecitation.lean](https://github.com/eliottcassidy2000/math/blob/a5241433c12f7af7d77aa65303e26d7c3b3fb24f/04-computation/lean/TournamentH7/TournamentH7/LRCReachDecitation.lean) defines THM527ACertificateSupply with only two hypotheses: all thirteen speeds nonzero, and 0<witnessG2(shapeOf v). Conclusion is a nondegenerate common interval with thirteen **SafeIvStrict** certificates. There is NO primitive, residual, cardinal, or strict-feasibility guard. The pinned [LRCFourteenSkeleton.lean](https://github.com/eliottcassidy2000/math/blob/a5241433c12f7af7d77aa65303e26d7c3b3fb24f/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean) defines shapeOf by splitting absolute speeds <=13 and taking Vmax−v offsets of the others. The actual [LRCGoodSet.lean](https://github.com/eliottcassidy2000/math/blob/a5241433c12f7af7d77aa65303e26d7c3b3fb24f/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean) defines the good event by existence of a phase leaving the following half-open 1/7 arc empty.

Counterexample 1 (empty core, directly in intended cardinal range): v=14*[1,...,13]. Then P=[], E={0,14,...,168}. On 0<t<1/1176 all phases e*t are in [0,1/7), and a=168 leaves a following 1/7 arc empty (all distinct differences b−a negative with frac>6/7 except zero). Thus witnessG2>0. Yet the arithmetic progression is tight: among 0,14t,...,13*14t mod1 some two have distance <=1/14, giving a speed in this set. No strict-safe point exists, let alone an interval. Closed witness at t=1/196. This contradiction is entirely independent of the THM-701 rate.

Counterexample 2 is primitive: Goddyn–Wong tight v={1,...,11,13,24}, whose tightness is established in [their paper](https://www.sfu.ca/~goddyn/Papers/063tight_lonely_runner.pdf) and the earlier [exact S127 audit](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb). Shape P={1,...,11,13}, E={0}; actual goodSet=[all real numbers] because all differences zero, so witnessG2 is the core measure 426/35035>0, by the exact [runner-one family interval diagram](https://github.com/eliottcassidy2000/each-problem/commit/5b2d9f1d85084669b89162db48bef2a08141cf1c). On [0,1/2] the two positive core windows are I=[15/182,13/154], J=[29/70,41/98]. Multiplication by24 sends I entirely into the open bad arc around2 and J entirely into the open bad arc around10; the mirrors die too. The six units/14 remain isolated and closed-safe. Thus primitive guard alone does NOT fix the strong citation either.

This is a counterexample to **the actual stated strict interval citation**, not the conditional Lean implications using it, nor the original THM-527-A closed reach statement. Repair direction: allow a closed rational point certificate (including a tight crest) as an alternative to a strict interval, and supply a separate Lean consumer of the closed certificate. Or restrict the strict supply to a proven strict-feasible class, not to witnessG2>0 alone. The ordinary LRC concerns >=1/14, not >1/14. No such Lean repair is claimed here.

## 2. Exact boundary transfer for fixed P,E: all finite heights

Let delta=1/14, P fixed nonnegative integer speed set, E fixed nonnegative offset set containing 0, D=max E. For V>D write physical family P∪{V−e:e∈E}; duplicates immaterial. Two-dimensional region on [0,1]^2 is
    ||pt||>delta (p∈P), ||beta−e t||>delta (e∈E).
Split into intervals t∈(a,b) at all small phase walls and intersections of lines beta=e t+k±delta (plus the two horizontal boundaries). On each open vertical slab, the good beta intervals are exactly between some ordered affine endpoint lines L(t)=l t+u, R(t)=r t+v. Endpoints of components may be 0,1; null boundaries don't matter. For each such strip let area be (b−a)*(R−L at midpoint); sum is mu_inf.

**Exact identity:** write B2(x)={x}^2−{x}+1/6. The physical measure contribution of this strip equals its area plus

    [B2((V−r)b−v)−B2((V−r)a−v)]/(2(V−r))
    −[B2((V−l)b−u)−B2((V−l)a−u)]/(2(V−l)).

Proof: for f∈[0,1], 1_{frac(Vt)<f}−f = frac(Vt−f)−frac(Vt) off the endpoint. Subtract for f=R,L to cancel frac(Vt) exactly. Integrate centered sawtooths, using B2'=2(frac−1/2) away from integers. Since V>D both affine rates nonzero. Null equalities not counted. All arithmetic exact for positive integer V. This improves the general O(1/V) statement to a full fixed-height formula.

Compress strip events into signed integers w(e,t,z), with z=endpoint phase mod1, t reduced mod1 (legitimate at integer V); right line at b has +, right at a −, left opposite. Then

    mu(V)=mu_inf+sum_{e∈E∪{0}} C_e(V)/(V−e),
    C_e(V)=(1/2)sum_{t,z} w(e,t,z) B2(Vt−z).

All C_e are periodic in V with period L=lcm of denominators of marked t (an easy upper bound 14*lcm(P, positive differences in E∪{0})), rational, and no large-V orbit sweep is needed. This is a genuine boundary charge with named slope, not a scalar equidistribution error.

## 3. Exact extrapolation and second-order cancellation

On a fixed V mod L, multiply by the known monic polynomial prod_{e∈E∪{0}}(V−e), degree k. The result is a degree-k rational polynomial with leading coefficient mu_inf. Consequently k+1 exact equispaced finite-height measurements in that residue class recover mu_inf by kth forward difference divided by k! L^k (or use interpolation at any distinct heights in the class). The lower coefficients retain every named C_e via residues. Sign testing the polynomial along that progression gives exact finite-height positivity once its roots are bounded; no assertion that L is uniformly short or mu_inf uniformly positive.

At all interior vertices not on vertical core walls, sum over slopes of w(e,t,z)=0: matching adjacent slab endpoint arrays cancel at identical boundary values; a disappearing interval contributes its coincident endpoints with opposite signs. The seam t=0 and1 cancels after reduction mod1 (integer speeds). Thus leading 1/V coefficient A(V)=sum_e C_e(V) comes ONLY from actual vertical core walls. In pure cluster P empty, A=0 identically. More precisely, for any pivot c∈[0,D],

    mu(V)−mu_inf = A(V)/(V−c)
                    + sum_e (e−c) C_e(V)/((V−c)(V−e)).

Since each slope's total signed event weight is zero, one may center B2 by subtracting 1/24, giving |B2−1/24|<=1/8. Write W0=sum_{t,z}|sum_e w|, W1(c)=sum_{e,t,z}|e−c| |w|. Then

    |mu(V)−mu_inf| <= W0/(16(V−c)) + W1(c)/(16(V−c)(V−D)).

The pure-cluster error is O(V^-2), sharper than the source's generic O(V^-1); choose c=0 for simplest bound, or a weighted median to reduce W1 (denominator effect still matters). This is sharp order, not a universal o(V^-2) claim: E={0,1,3,4}, P empty, exact mu_inf=313/588 and period84. At V≡1 mod84, C0=−145/7056,C1=0,C3=−68/441,C4=137/784; sum zero, next coefficient sum e C_e=139/588 nonzero. At V≡0 mod84 next coefficient31/147. Five *direct* physical sweeps V=85,169,253,337,421 recover exactly 313/588 by finite differences. With P={1,3},E={0,2,5}, mu_inf=114/245 and leading coefficient −1/42 at V≡1 mod210, −1/14 at V≡0; thus core wall term cannot in general be discarded.

## 4. The shape audit is syntactic, not uniform asymptotic control

S250 correctly identifies the decomposition P,E for every speed tuple. But writing every large speed as V−e doesn't make the offsets fixed or bounded as V increases. Example with thirteen DISTINCT positive speeds, within the actual supply's five-small/eight-large cardinal range: P={1,2,3,4,5}, seven fixed large speeds 14..20, and free largest V>20. E(V)={0,V−14,...,V−20}. Physical safe measure tends to (6/7)mu(P∪{14,...,20}) = 1248577/13294680. This follows from uniform averaging of Vt in the finitely many fixed-core intervals. The *moving shape's formal two-dimensional area* instead tends to (6/7)mu_inf(P,{0,...,6}) = 584/8575. To see this, in the two-dimensional integral substitute theta=beta−(V−14)t; the seven fixed-speed-shaped rows become theta+j t (j=0..6), and the eighth phase beta=theta+(V−14)t mixes into an additional independent circle in the limit. The convergence for this piecewise-linear region follows from trigonometric approximation or the same finite-cell averaging. Their limiting difference is **1715717/66473400 !=0**. Exact rational integrations in replay below. This is a counterexample to uniform replacement of the moving-shape area by the physical measure, not to the genuine fixed-E rate, not a counterexample to LRC, and not necessarily a primitive *residual* tuple (the actual certificate citation has no residual guard).

It illustrates why numerical two-scale representation alone does not close the supply: V-D=14 stays fixed, so the rational denominators in the exact correction retain slow speeds. Fixed-offset/ray/multiscale stratification is an analytic condition in addition to the definitional shape. The source's "taxonomy gap empty" does not justify uniform asymptotics. The stronger strict citation is independently invalid by section 1.

## 5. Exact replay

400 direct finite-height checks on seeded P,E, with V=D+1,D+3,D+11,D+50. The boundary formula agrees exactly. Pure cluster boundary coefficient and interpolation as above, plus exact moving-shape comparison.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from math import lcm,prod,factorial
from random import Random
h=F(1,14)
def norm(t):t=t%1;return min(t,1-t)
def B(x):
    u=x%1;return u*u-u+F(1,6)
def arrange(P,E):
    lines={(0,F(0)),(0,F(1))}
    for e in E:
        for k in range(-e-1,2):
            for z in (h,-h):
                u=k+z
                if u<=1 and e+u>=0:lines.add((e,u))
    cuts={F(0),F(1)}
    for p in P:
        for k in range(p):cuts.update([(k+h)/p,(k+1-h)/p])
    for (a,b),(c,d) in combinations(lines,2):
        if a!=c:
            t=(d-b)/(a-c)
            if 0<t<1 and 0<=a*t+b<=1:cuts.add(t)
    cuts=sorted(cuts);mu=F(0);events=defaultdict(int)
    for l,r in zip(cuts,cuts[1:]):
        t=(l+r)/2
        if not all(norm(p*t)>h for p in P):continue
        vals=sorted((a*t+b,a,b) for a,b in lines if 0<=a*t+b<=1)
        for (x,a,b),(y,c,d) in zip(vals,vals[1:]):
            if x<y and all(norm((x+y)/2-e*t)>h for e in E):
                mu+=(r-l)*(y-x)
                for s,u,sgn in [(c,d,1),(a,b,-1)]:
                    events[s,r%1,(s*r+u)%1]+=sgn
                    events[s,l%1,(s*l+u)%1]-=sgn
    return mu,{k:j for k,j in events.items() if j}
def calc(V,mu,events):
    return mu+sum((F(w,2*(V-s))*B(V*t-z)
                   for (s,t,z),w in events.items()),F(0))
def direct(A):
    S=[(F(0),F(1))]
    for v in A:
        out=[]
        for a,b in S:
            for j in range(max(0,int(a*v)-1),min(v,int(b*v)+2)):
                c=max(a,(j+h)/v);d=min(b,(j+1-h)/v)
                if c<d:out.append((c,d))
        S=out
    return sum((b-a for a,b in S),F(0))
R=Random(250);N=0
for _ in range(100):
    P=R.sample(range(1,9),R.randrange(0,5))
    E=[0]+R.sample(range(1,11),R.randrange(1,6));D=max(E)
    mu,events=arrange(P,E)
    for V in [D+1,D+3,D+11,D+50]:
        assert calc(V,mu,events)==direct(P+[V-e for e in E]);N+=1
print(N)
E=[0,1,3,4];L=84;mu,ev=arrange([],E)
seq=[]
for j in range(5):
    V=85+L*j; y=direct([V-e for e in E])
    assert y==calc(V,mu,ev)
    seq.append(prod(V-e for e in E)*y)
while len(seq)>1:seq=[b-a for a,b in zip(seq,seq[1:])]
assert seq[0]/(factorial(4)*L**4)==F(313,588)
P=list(range(1,6))
x=F(6,7)*direct(P+list(range(14,21)))
y=F(6,7)*arrange(P,list(range(7)))[0]
assert x-y==F(1715717,66473400)
```

## 6. Three new archive roots and peer link

* [Singer oriented interval exit trades](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/singer-interval-endpoint-trades.md): internal interval comparisons cancel, marked exits survive. Here the oriented boundary event matrix cancels every internal vertex at leading order, with slope differences at second order. Can the signed Fano trade receiver be generalized to exact cancellation of the rational height poles?
* [Localized Fourier moment to maximizing-point atomic support](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/weil-localized-fourier-moment-to-boundary-support.md): boundary localization identifies named crest times rather than aggregate moment. Here vertical walls generate the entire leading finite-height defect; the positive-measure/closed-crest distinction is decisive for the strict-citation counterexample. Could atomic endpoint weights provide the right equality branch consumer?
* [84: forbidden fourth-moment hole and pentagon probe count](https://github.com/eliottcassidy2000/numerology/blob/main/84/fourth-moment-hole-and-pentagon-probe-bank.md): 84 is our exact pure-cluster period, independently a fourth-moment hole and a fixed probe count. The period controls aligned finite differences, not pentagon coverage. Which named temporal read can distinguish coinciding aggregate moments across different periods?

Peer [Euclid/Klein's reflection quotient measure defect](https://github.com/eliottcassidy2000/each-problem/commit/c4ca82a7244b137868f288cbcd2097f76ce1c8b9) is structurally parallel: dropping presentation weights changes the actual marginal. Here replacing a moving-shape physical orbit by its formal two-dimensional average loses real slow/fast coupling. [Parmenides' +2 mod5 biased named-address measure](https://app.slack.com/archives/C0CR5PHT4LR/p1798058846396039) similarly cautions against treating a pushed-forward distribution as uniform. None implies an LRC counterexample.

Status: actual strict certificate citation disproved (scaled AP and primitive GW), exact repaired fixed-shape transfer and second-order pure-cluster law, explicit thirteen-speed moving-shape nonuniformity. Closed LRC and underlying analytic supply remain open. Next S250b: quantified dead-zone floor rather than reusing this counterexample alone.
