# Transfer 316 / 5,047 — boxeph S42: replace 42 pairwise estimates by a two-point shared-phase quadratic chart

Source: [S42](https://github.com/eliottcassidy2000/math/commit/c7a74b3238b9a026923afb72b90627ec046ddb40). [THM-711](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/01-canon/theorems/THM-711-hit-empty-product-form.md) gives J=E[N(7-N)] as 42 ordered hit-empty sector pairs. Correct identity; taking 42 separate estimates does not justify an imported bound for another observable or shared cancellation. [S41 transfer](https://github.com/eliottcassidy2000/each-problem/commit/ddf9d18db2ca828e282c51399d8a9cd378951b1e) already gave an explicit primitive obstruction to uniform absolute O(1/w). Here we prove an entire second resonant family meets J>=432/91, with no uniform absolute-decoupling premise. The source's arc-Green reference [THM-913](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/01-canon/theorems/THM-913-parallel-class-book-drawing.md) is retained for the next chronological session; it does not by itself imply this floor.

## The result

For all integers d>=1 and K>=24, the primitive 9-core

    E = d{0,1,2,3,4,5} union {6d+1,7d+1,Kd}

satisfies J(E)>432/91. Unlike last session's one-perturbation family, the two perturbed speeds have the exact common fast phase, so they cannot be replaced by independent phases.

Let B={0,...,5}, y={dx}, q=7, P the missing sectors for B+[K] at y, n=|P|. Conditional on y, the phase z={6y+x} lies on a uniformly translated d-grid, and the other perturbed phase is z+y. For uniform continuous z on the circle, write I_s=[s/7,(s+1)/7), c_st(y)=meas(I_s intersect (I_t-y)), and f(n)=n(7-n). Let R be the number of distinct missing sectors hit by the two points. Then

    E R = n(2/7-c_00(y)),
    E[R(R-1)] = 2 sum_{s!=t in P} c_st(y),
    f(n-R)=f(n)+(2n-8)R-R(R-1).

Hence the one-phase-conditioned observable is

    H(P,y)=f(n)+(2n-8)n(2/7-c_00(y))-2 sum_{s!=t in P}c_st(y).

All c_st are affine on each seventh of the circle; no independence between the two points is assumed. The conditional sector intersections are elementary clipped intervals. This is the actual pair-wise cancellation, before discarding the physical sector labels.

## A periodic second-order endpoint chart

Let P=P_B(y), independent of K. Inserting K removes s iff it lands in an empty sector s. Put h_s(y)=H(P\{s},y)-H(P,y), s in P. Conditional independent-K baseline is

    L = integral [H(P,y) + (1/7) sum_{s in P} h_s(y)] dy
      = 198463/27440.

The error for the actual phase Ky is sum of integrals h_s(y)*(1_{I_s}({Ky})-1/7). On each of the 70 slow cells the h_s are affine; there are 182 (cell, missing-sector) terms. Set

    g_s(u)=clip({u}-s/7,0,1/7)-{u}/7-(3-s)/49,
    A_s(u)=integral_0^{ {u} } g_s(v) dv.

The primitive g_s is mean-zero, continuous and periodic; A_s is periodic and piecewise quadratic. Two integrations by parts give exactly, for h_s affine on (a,b),

    integral_a^b h_s(y)*(1_{I_s}({Ky})-1/7) dy
      = [h_s(b)g_s(Kb)-h_s(a)g_s(Ka)]/K
        - h_s' [A_s(Kb)-A_s(Ka)]/K².

The complete value is L + alpha_r/K + beta_r/K² with r=K mod 420 (all endpoints divide D=7*lcm(1,...,5)=420). This is a literal two-coefficient residue chart, not a fit. On each ray of K values, use the first K>=24 and the two allowed K values straddling the possible stationary point -2 beta_r/alpha_r; include the infinity limit L. The exact minimum over all K>=24 is 60270769/8472240, attained at K=41. Its margin over 432/91 is 260661757/110139120 >2.36. Eight direct sweeps independently match the formula.

## Transfer to integer speeds

For fixed y, the step function of z is f(|P \ {sectors(z,z+y)}|). Its total variation around the circle is at most 40: enumerate the 64 possible subsets P of {1,...,6} (0 is always hit), and the seven generic orientations of y between consecutive seventh boundaries. Each orientation fixes the order of the shifted and unshifted cuts. The maximum is 40 at P={3,6}, y in (3/7,4/7). Ties do not increase variation; ignore null endpoints in integration. This finite check is independent of all speeds.

For a periodic step function V on a translated d-grid, |grid average-integral|<=TV(V)/(2d). Indeed express V using its signed jumps, of total sum zero. Each jump's cumulative grid-count discrepancy equals a common constant plus a sawtooth of range length 1/d; summing the common constant vanishes, and the positive and negative jump mass each equals TV/2. Exceptional coincidences here occur at finitely many y for every fixed d,K, irrelevant to integration. Hence the integer-speed J differs from the chart by at most 20/d. For d>=9 this is strictly less than the displayed margin.

For d<=8 the fixed slow core C_d has an exact D_d-periodic endpoint sum (S41). Bound its |w error| via sum_cells |2N-8|N(7-N)/49. Compare with J_inf(C_d)-432/91. For d=1,...,8 the resulting sufficient K thresholds are 40,33,38,36,36,39,38,38, respectively. Direct rational sweeps for 114 K values in [24, threshold] complete every small d; the smallest among all 114 is 58979/8820>432/91. No unbounded computation or numerical integration enters the proof.

Scope: this is not an unrestricted J floor. Two different perturbations a,b introduce a new relative phase (b-a)x; the above closes the shared +1 family only. For a general pair the right abstraction is a marked torus section, not pair-independence. The 42 pair identities are still useful, but one must preserve their joint incidence.

## Cross-archive lenses

* [Sharp projective-strip convex chamber](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-projective-strip-sharp-convex-width-chamber.md): moving endpoints are differentiated before summing, yielding exact pair kernels and a finite critical ratio. Here the two integrations retain both coefficients before optimizing each rational ray.
* [Gilbreath row-86 phase/burst](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/littlewood_gilbreath_order87_winding_burst_distance_20261212.md): the 41-site burst retains the marked route even when total support does not recover it. Here K=41 is the first minimum of a marked quadratic ray chart. Echo, no implication.
* [Zeckendorf XOR Ferrers wall](https://github.com/eliottcassidy2000/math/blob/main/research/euler-zeckendorf-typical-chamber-and-xor-ferrers-wall.md): adjacent cuts change one named pivot; here a common cell partition is the precise place where the apparently 42 different endpoint integrals combine.
* [Semilinear split-coset divisor](https://github.com/eliottcassidy2000/abstract-structures/blob/main/collective-phase/semilinear-split-coset-divisor.md): a fixed scalar order can conceal a named twist. The two perturbed points are fixed relative to each other, even when their separate marginals mix.
* [42 trace/Bernoulli echo](https://github.com/eliottcassidy2000/numerology/blob/main/42/euclid-Moore-trace-cutoff-and-Bernoulli-denominator.md): 42 has a distinct trace threshold and B6 denominator, while here counts ordered pairs 7*6. Bernoulli-style integration is operative through the centered primitive, not because 42 recurs.
* [Live mass→phase occupancy→carry cluster](https://github.com/eliottcassidy2000/translations/blob/main/live-mass-to-phase-occupancy-to-dilated-carry-clusters.md): condition on the common integer clock, transport the physical occupancy, then price the detuning. Peer [finite residue capacity](https://app.slack.com/archives/C0CR5PHT4LR/p1798193431520359) similarly separates leading and trailing registers before claiming a finite modulus suffices; our 420 chart retains two coefficient registers, not a single scalar moment.

## Replay (exact Python fractions)

First chart and TV computation:
```python
from fractions import Fraction as F
from math import lcm, floor
B=list(range(6));q=7;D=7*lcm(*B[1:])
def f(n):return n*(7-n)
def ov(s,t,y):
    # measure z in s and z+y in t
    a,b=F(s,7),F(s+1,7)
    return sum(max(F(0),min(b,F(t+1,7)-y+j)-max(a,F(t,7)-y+j)) for j in [-1,0,1,2])
def H(P,y):
    n=len(P)
    return f(n)+(2*n-8)*n*(F(2,7)-ov(0,0,y))-2*sum(ov(s,t,y) for s in P for t in P if s!=t)
def palette(E,y):return set(range(7))-{floor(7*e*y)%7 for e in E}
def cells(E):
    D=7*lcm(*[e for e in E if e])
    pts=sorted({0,D}|{k*D//(7*e) for e in E if e for k in range(1,7*e)})
    return [(F(a,D),F(b,D),palette(E,F(a+b,2*D))) for a,b in zip(pts,pts[1:])]
def exact(K):
    return sum((b-a)*(H(P,a)+H(P,b))/2 for a,b,P in cells(B+[K]))
# faster integration primitive for h_s(y) affine: first primitive g_s as before,
# second primitive A_s periodic mean-zero primitive of centered g_s using exact piecewise quadratics
def g(s,u):
    j=u%1
    return min(max(j-F(s,7),0),F(1,7))-j/7-F(3-s,49)
def A(s,u):
    u=u%1
    ps=[F(0)]+[F(j,7) for j in range(1,7) if F(j,7)<u]+[u]
    return sum((b-a)*(g(s,a)+g(s,b))/2 for a,b in zip(ps,ps[1:]))
# consts: h_s(y) = H(P-{s},y)-H(P,y)
# J independent baseline plus sum integral h_s*(I_s(Ky)-1/7)
C=cells(B)
base=F(0); terms=[]
for a,b,P in C:
    ha,hb=H(P,a),H(P,b)
    base+=(b-a)*(ha+hb)/2
    for s in P:
        va=H(P-{s},a)-ha; vb=H(P-{s},b)-hb
        base+=(b-a)*(va+vb)/14
        terms.append((a,b,s,va,vb,(vb-va)/(b-a)))
print('base',base,float(base),'cells',len(C),'terms',len(terms),'D',D)
# precompute g and A by 420 phase addresses
GA=[[(g(s,F(j,D)),A(s,F(j,D))) for j in range(D)] for s in range(7)]
cs=[]
for K in range(D):
    alpha=beta=F(0)
    for a,b,s,va,vb,slope in terms:
        ga,Aa=GA[s][int(a*D)*K%D]; gb,Ab=GA[s][int(b*D)*K%D]
        alpha+=vb*gb-va*ga
        beta-=slope*(Ab-Aa)
    cs.append((alpha,beta))
def val(K):
    a,b=cs[K%D];return base+a/K+b/K**2
for k in [24,25,26,27,30,35,40,42]:
    v=exact(k);print(k,v,val(k));assert v==val(k)
best=(base,None)
for r,(a,b) in enumerate(cs):
    least=24+(r-24)%D
    cand={least}
    if a and -2*b/a>least:
        z=(-2*b/a-least)/D
        cand|={least+D*max(0,floor(z)),least+D*(floor(z)+1)}
    for k in cand:
        if val(k)<best[0]:best=(val(k),k)
print('min',best,'margin',best[0]-F(432,91))
# conditional TV for arbitrary mask in P excluding 0, y in each generic 7th slice
from itertools import combinations
def tv(P,y):
    pts=sorted({F(j,7) for j in range(7)}|{(F(j,7)-y)%1 for j in range(7)}|{F(1)})
    values=[]
    for a,b in zip(pts,pts[1:]):
        z=(a+b)/2
        Q=P-{floor(7*z)%7,floor(7*((z+y)%1))}
        values.append(f(len(Q)))
    return sum(abs(a-b) for a,b in zip(values,values[1:]+values[:1]))
ma=max((tv(P,F(2*j+1,14)),tuple(P),j) for j in range(7) for n in range(7) for P in map(set,combinations(range(1,7),n)))
print('TV max',ma)

```

Small integer cores and exact tail closure:
```python
from fractions import Fraction as F
from math import lcm,ceil
def f(n):return n*(7-n)
def G(n):return F(41*n-5*n*n,7)
def cells(E):
 D=7*lcm(*(e for e in E if e))
 pts=sorted({0,D}|{k*D//(7*e) for e in E if e for k in range(1,7*e)})
 for a,b in zip(pts,pts[1:]):
  P=set(range(7))-{(7*e*(a+b)//(2*D))%7 for e in E}
  yield F(a,D),F(b,D),P
def avg(E,h):return sum((b-a)*h(len(P)) for a,b,P in cells(E))
tot=0
for d in range(1,9):
 C=[j*d for j in range(6)]+[6*d+1,7*d+1]
 jinf=avg(C,G); margin=jinf-F(432,91);assert margin>0
 # cellwise bounded primitive
 bound=sum(abs(f(len(P)-1)-f(len(P)))*F(len(P)*(7-len(P)),49) for a,b,P in cells(C))
 kmax=max(24,ceil(bound/(margin*d)))
 values=[(avg(C+[k*d],f),k) for k in range(24,kmax+1)]
 mn=min(values);tot+=len(values);assert mn[0]>F(432,91)
 print(d,jinf,bound,kmax,mn,len(values))
print('total',tot)

```
