# Session 199 — two additive clocks without scale separation: full six-plus-six chart and exact resonant rays

2026-12-24; source opus:2026-07-13:S274 [THM-740](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), chronological index 3763. The archive proved a product-area limit for hierarchical clusters, leaving comparable scales. Here a localized union bound, fed by [the exact Bernoulli vertex law](https://github.com/eliottcassidy2000/each-problem/commit/65ee5a7f0f688ee07fcccf252d0ea2e583decc90), covers the comparable strip as well as the separated cone for two specific shapes. The first chart is closed completely; also the exact comparable rational ray limit is not the hierarchical product in general.

## 1. A local simultaneous-safe window

Fix threshold ρ=1/14 and write A_J(t) for the y-measure of ||y+jt||≥ρ over j∈J. For base B, offsets J,K and scales W,Z define L as the time measure of all safe conditions. Let S⊂G_B be the union of the cells where A_J+A_K>1. On S, the two physical cluster-safe indicators f_W(t),g_Z(t) satisfy f_W g_Z≥f_W+g_Z−1. Therefore

    L(W,Z) ≥ L_J(W;S)+L_K(Z;S)−|S|.                      (1)

Here the two terms are geodesic integrals restricted to S, not independent products. Put R=∫_S(A_J+A_K−1). If R>0, then L is eventually positive independently of the ratio W/Z. In fact the earlier exact vertex formula gives L_J(W;S)=∫_S A_J+F_J(W)/W+O(E_J/W²), where F_J is periodic and E_J is explicit. Therefore

    L(W,Z) ≥ R + min F_J/W + min F_K/Z − E_J/W² − E_K/Z².

The argument generalizes to any fixed number of clusters with Σ A_i>k−1 on a positive-measure window. It does not assume independence or Diophantine decorrelation; it applies even if the two clocks are exactly resonant. This is a sufficient condition, not necessary. The session-198 floor integral proof works verbatim with any finite rational interval set S replacing G_B.

## 2. Both S274 shapes, exact window and no ratio restriction

Use affine envelope pieces for A_J,A_K. Their breakpoints are exactly pairwise boundary-line intersections plus the endpoint seams; on each segment one computes S by a single rational zero crossing.

**A:** B={1}, J=K={0,...,5}. We get

    S=[41/126,43/126] ∪ [53/112,59/112] ∪ [83/126,85/126],
    R=97/7056, min F_J=min F_K=−611/2016, E_J=E_K=11.

At W,Z≥68 the bound alone is positive. Exact evaluation of the one-cluster vertex sums for W=1,...,67 shows that the last failure of L_J(W;S)>∫_S A_J−R/2 is W=9, and the same for K. Combining the tail with the finite bank proves L>0 for every W,Z≥10, no hierarchy. More quantitatively the one-sided excess at W≥10 is at least half of 205/2718912, so this is a uniform positive lower bound on L in the whole upper quadrant.

**B:** B={1,2}, J={0,...,4}, K={0,...,5}. Here

    S=[1/14,5/63] ∪ [34/105,12/35] ∪
      [23/35,71/105] ∪ [58/63,13/14],
    R=29/8820.
    min F_J=−60224/99225, E_J=22/3;
    min F_K=−35551/56700, E_K=29/3.

The raw simultaneous tail is positive at W,Z≥389. To avoid comparing different errors, test each against R/2: positive analytically from W=381 or Z=397 respectively. Exact bank evaluation gets the last failing W=289, Z=316. Hence L>0 for EVERY W≥290,Z≥317, independent of ratio and including comparable scales. No closure asserted for all smaller pairs of this asymmetric chart.

### Complete shape A, including the finite low-clock strips

By symmetry order the disjoint clusters W<Z and require W≥2, Z≥W+6 (base disjoint). For W=2..9 use the fixed small cluster plus base as a literal core G1 and compute the exact large-cluster vertex bank. For each fixed W, its area is positive; for Z beyond the following cutoff the exact error estimate is smaller than that area. The cutoff used is deliberately conservative (absolute leading coefficient bound when residue period >10,000). For lower Z run a direct exact interval sweep.

| W | exact area of outer clock | Z tail starts | zeros in Z∈[W+6,tail) |
|--:|--:|--:|--:|
|2|2717/27440|35|8|
|3|310993/3073280|250|none|
|4|12150401/124467840|262|none|
|5|63607853/622339200|251|none|
|6|13200005491/150606086400|322|none|
|7|1978712713/21515155200|344|none|
|8|42820865921/519437318400|460|none|
|9|76243972589/909015307200|563|none|

2,395 exact finite two-clock checks; only (W,Z)=(2,8) gives zero, the consecutive AP {1,...,13}. All other disjoint shape-A instances have positive 1/14-safe measure at arbitrary scales, both separated and comparable. This is a scope-limited chart theorem, not an unrestricted LRC claim. We do not impose arbitrary independent phases on the clusters in this result.

## 3. Exact correlated rational rays, answering the two-fast-clock question

For integers a,b≥1 and fixed nonnegative offsets u,v, take W=aN+u, Z=bN+v. Write the shared phase y={Nt}. The cluster tests are

    ||a y+(u+j)t||≥ρ    and    ||b y+(v+k)t||≥ρ.

This is a FIXED rational polygon whose boundary lines have rational slope −(u+j)/a or −(v+k)/b, with analogous offsets (n±ρ)/a or /b. Therefore the exact previous vertex law applies unchanged, using denominators N+(u+j)/a and N+(v+k)/b. In particular the ray limit is this polygon's area, and on a finite rational residue bank the live mass is an exact rational function of N. All integer W,Z on the ray are included; there is no independent average over the two phase coordinates.

For shape A, six ray profiles:

| (a,b;u,v) | exact limit area | charged vertices |
|---|---:|---:|
| (1,2;0,0) | 29023/329280 |216|
| (1,2;0,1) |15413/197568|210|
| (1,3;0,0) |65209/687960|318|
| (2,3;0,0) |3592903/38525760|336|
| (1,1;0,6) |1039/13860|198|
| (1,1;0,7) |64619/679140|240|

All 180 exact direct checks (N=1..30 for each ray, including any overlapping early clusters) agree with the formula. The separated-clock product area 30077/308700 is not the limit for any of these particular rational rays. Even the one-unit offset in the 2:1 ray changes the limit, so retaining just the ratio is insufficient. Last two rays are a single merged cluster with respectively no hole and one hole; the latter has identically zero first-order correction for integer N. This is a literal joint phase resolution, not an estimate uniform over all possible offset patterns.

## 4. Exact reproducibility and finite certificates

Use the interval and vertex primitives from session 198 linked above. The following is enough to extend them to both clock settings. For each profile use lines (j,a) meaning y=a−jt, and return the list (l,r, list of four-tuples i,a,j,b) describing the safe vertical intervals. The same code handles ray profiles by adding (mult,offset) rather than just (1,j) and using slope j/mult.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
from math import lcm
rho=F(1,14)
def profile(spec):
    lines={(F(0),F(0)),(F(0),F(1))}
    for mult,j in spec:
        for n in range(-1,mult+j+2):
            for s in (-1,1):
                k=(n+s*rho)/mult;i=F(j,mult)
                if k>0 and k-i<1:lines.add((i,k))
    knots={F(0),F(1)}
    for (i,a),(j,b) in combinations(lines,2):
        if i==j:continue
        t=(a-b)/(i-j);y=a-i*t
        if 0<t<1 and 0<=y<=1:knots.add(t)
    P=[];K=sorted(knots)
    for l,r in zip(K,K[1:]):
        t=(l+r)/2
        L=sorted((a-j*t,j,a) for j,a in lines if 0<=a-j*t<=1)
        pairs=[]
        for (f,i,a),(g,j,b) in zip(L,L[1:]):
            y=(f+g)/2
            if not any(min((m*y+k*t)%1,1-(m*y+k*t)%1)<rho for m,k in spec):
                pairs.append((i,a,j,b))
        P.append((l,r,pairs))
    return P
def restricted_bank(P,G):
    A=F(0);V=defaultdict(Counter)
    for l,r,pairs in P:
        for a,b in G:
            x=max(l,a);y=min(r,b)
            if x>=y:continue
            for i,f,j,g in pairs:
                A+=(y-x)*(g-f+(i-j)*(x+y)/2)
                for s,t in [(1,y),(-1,x)]:
                    V[t,g-j*t][j]+=s
                    V[t,f-i*t][i]-=s
    V={p:{j:z for j,z in Z.items() if z} for p,Z in V.items() if any(Z.values())}
    return A,V
def B2(t):
    x=t%1
    return x*x-x+F(1,6)
def evaluate(A,V,w):
    return A+sum(B2(w*x-y)*sum(F(z,2*(w+j)) for j,z in Z.items()) for (x,y),Z in V.items())
def bound(V):
    S={xy:sum(Z.values()) for xy,Z in V.items() if sum(Z.values())}
    d=lcm(*(x.denominator for x,y in S))
    E=sum(sum(abs(z)*(j-min(Z)) for j,z in Z.items())+
          abs(sum(Z.values()))*min(Z) for Z in V.values())*F(1,12)
    if d<=10000:
        m=min(sum(z*B2(w*x-y)/2 for (x,y),z in S.items()) for w in range(d))
    else:m=-sum(abs(z) for z in S.values())*F(1,12)
    return m,E
def safe(w):
    return [((j+rho)/w,(j+1-rho)/w) for j in range(w)]
def intersect(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
        if a<b:C.append((a,b))
        if A[i][1]<=B[j][1]:i+=1
        else:j+=1
    return C
def core(V):
    A=[(F(0),F(1))]
    for w in sorted(set(V)):A=intersect(A,safe(w))
    return A
P=profile([(1,j) for j in range(6)])
S=[(F(41,126),F(43,126)),(F(53,112),F(59,112)),(F(83,126),F(85,126))]
A,V=restricted_bank(P,S);R=F(97,7056)
assert 2*A-sum(b-a for a,b in S)==R
m,E=bound(V);assert (m,E)==(-F(611,2016),11)
assert R/2+m/68-E/68**2>0
assert all(evaluate(A,V,w)>A-R/2 for w in range(10,68))
cuts=[35,250,262,251,322,344,460,563]
for w,cut in zip(range(2,10),cuts):
    G=core([1]+list(range(w,w+6)))
    A,V=restricted_bank(P,G);m,E=bound(V)
    assert A+m/cut-E/cut**2>0
    for z in range(w+6,cut):
        L=sum(b-a for a,b in core([1]+list(range(w,w+6))+list(range(z,z+6))))
        assert (L==0)==((w,z)==(2,8))
```

The same functions with shape B's stated S reproduce its two individual finite certificates; ray area is the first component of restricted_bank(profile(ray specs),core(B)). All calculations are rational.

## 5. Three archive lenses, workflow, peer links

* [Sturmian slope-band S2](https://github.com/eliottcassidy2000/math/commit/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b) separates actual phase bands from aggregate behavior. Our restricted window is a physical substitute for assuming that independently averaged clocks factorize.
* [Radius-derivative frame S93](https://github.com/eliottcassidy2000/math/commit/bd1bf99174405584b3514cde5b5e1d23e35d5692) reads the changing active endpoints at Farey kinks. The exact rational crossing of A_J+A_K=1 is a related piecewise-linear event, not a survival-function extremum theorem.
* [Constructive ray witness S247](https://github.com/eliottcassidy2000/math/commit/1c862e6ac085611b0957c99e68d0101423b577db) preserves a literal scaled phase and named affine digit. Our ray slopes and fixed offsets similarly retain the joint phase, but the result here concerns measure rather than a point-witness Lean certificate.

Supporting layers: [equal-gap recurrence](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclotomic-phase-fields/equal-gap-recurrence-threshold.md) separates recurrence from geometric realization; [14/multifar marked carriers](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-multifar-gap-cluster-thresholds.md) highlights the gap between sufficient and exhaustive certificates; [Bézout translation and torsion-center height](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s134-bezout-translation-to-torsion-center-height.md) preserves the lost translation. The peer [sharp far-tail cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6bcd925a01f7197cdf4b63b03b02e2548616bfdc) similarly chooses a physical interval and reads actual worst occupation rather than an envelope. Here good-window selection uses both local cluster fractions; it does not apply to arbitrary spread outliers without those fractions. Next: extend localized windows to more unequal cluster shapes, or combine the exact ray family with a relative-frequency exclusion bank for the low-clock strips of shape B.
