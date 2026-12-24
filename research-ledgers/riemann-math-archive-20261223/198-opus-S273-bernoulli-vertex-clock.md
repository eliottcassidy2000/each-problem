# Session 198 — exact Bernoulli vertex law for the additive cluster clock

2026-12-24, source opus:2026-07-13:S273 [archive THM-739 ledger](https://github.com/eliottcassidy2000/math/commit/21cbacec106857822ea42ccc9d18cd92a3db4737), index 3762. THM-739 used an area limit plus a coarse O(1/W) bound, with finite sweep cutoffs 1948 and 2676. Later archive [THM-742](https://github.com/eliottcassidy2000/math/commit/97f7fb63b999a5cd5005699ff9879ece7eede39f), [THM-743](https://github.com/eliottcassidy2000/math/commit/5b5477bb5b72b7f4a083d784d6b6782fb1fae10e) and [THM-744](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111) sharpened the strand and vertex bounds; I consulted these as prior art, not claiming the polygonal-geodesic reformulation anew. The following direct floor integration instead gives the **exact** finite signed vertex sum, an explicit periodic leading correction, and a small certificate for the global minimum.

## 1. Exact line-in-polygon formula

Fix a finite positive integer base B (possibly empty), finite J⊂Z_{≥0}, threshold λ∈(0,1/2) rational, and positive integer W. Define G_B={t∈[0,1]:||bt||≥λ for b∈B}. The safe phase polygon P consists of (t,y) with t∈G_B, 0≤y≤1 and ||y+jt||≥λ for all j∈J. Let A=area(P), and let L(W) be the live mass of B∪(W+J). Its geodesic is y={Wt}.

Subdivide the t-axis at base endpoints and crossings of boundary lines y=k±λ−jt, including y=0,1. In each open cell (l,r), the safe vertical sections have disjoint intervals [f(t),g(t)] of affine endpoints, say f=a−it and g=b−jt (i,j≥0; horizontal boundaries slope zero). Denote periodic Bernoulli polynomial β(x)={x}²−{x}+1/6.

For each vertical interval the exact contribution is

    ∫_l^r (g−f)dt +
    [ β((W+j)t−b)/(2(W+j)) − β((W+i)t−a)/(2(W+i)) ]_l^r.

Proof: away from finitely many boundary times, the membership indicator is the floor difference floor(Wt−f)−floor(Wt−g). This equals g−f+{Wt−g}−{Wt−f}. The periodic primitive of {x}−1/2 is β(x)/2. Since slopes W+j are positive, integrate exactly and sum. Boundaries have measure zero. This avoids a Riemann approximation or a separate estimate of short sawtooth sums entirely.

At each vertex v=(x,y), accumulate signed integer charges z_{v,j}: upper endpoint contributes + at its right end and − at its left end; lower contributes the reverse, with the corresponding slope j. Cancel equal slope charges. The global exact formula is

    L(W)=A+(1/2) Σ_v β(Wx−y) Σ_j z_{v,j}/(W+j).             (★)

There are finitely many rational vertices. Let D be a common denominator of their x-coordinates. On each residue W mod D this is a single rational function of W with poles only among −j. No numerical sampling of arbitrarily large W is necessary. It also gives every fixed asymptotic coefficient: coefficient of W^{−k−1} is (−1)^k/2 Σ_v β(Wx−y) Σ_j z_{v,j} j^k, periodic of period D. Expansion with a finite controlled remainder follows from the exact geometric identity for (W+j)^{-1}.

## 2. Boundary-only first order and rigorous second-order bound

Let s_v=Σ_j z_{v,j}, j_v=min support(z_v), and set

    F(W) = (1/2) Σ_v s_v β(Wx−y),
    E = (1/12) Σ_v (Σ_j |z_{v,j}|(j−j_v) + |s_v| j_v).

Then |L(W)−A−F(W)/W|≤E/W². Indeed subtract s_v/(W+j_v) first and use |1/(W+j)−1/(W+j_v)|≤(j−j_v)/W²; then subtract s_v/W, costing |s_v|j_v/W². Finally |β|≤1/6. This bound does not use cancellation of β across distinct vertices.

At an internal x (not a boundary of G_B) the oriented endpoints from the left and right vertical slices match at each y after coalescing: a created or extinguished zero-width component contributes equal and opposite endpoints; a line exchange preserves the endpoint sign. Identify y=0 with y=1 if a component wraps (β is periodic). Thus s_v=0 there, so only the literal vertical cuts survive in F. At t=0,1 the corresponding vertices cancel at leading order for integral W when the region is periodic across the seam. In particular a single additive cluster with no base has F(W)=0 identically and O(W^{-2}) error. The previous cross-segment cancellation is therefore algebraic in the floor integral, with a finite rational second-order vertex bound rather than a uniform Weyl estimate.

## 3. Exact rational results (λ=1/14)

| Base B, offsets J | exact A | charged vertices | actual period of F | min/max F | E | positivity tail | unique global live-mass minimum, disjoint non-AP chart |
|---|---:|---:|---:|---:|---:|---:|---|
| {1}, [0,11] | 1039/13860 | 198 | 14 | −13/196, 13/196 | 361/3 | W≥41 | W=3, 11/364 |
| {1,2,3}, [0,9] | 2767/61740 | 190 | 84 | −29/84, 29/84 | 253/3 | W≥48 | W=10, 191663/9876048 |
| empty, [0,12] | 8599/67914 | 198 | 1 | 0, 0 | 410/3 | W≥33 | W=2, 3/49 |

For the first two charts the disjoint non-AP bounds start at W=3,5 respectively (the excluded W=2,4 are the exact AP {1,...,13}); for the last they start at W=2 (W=1 is AP). The first-order minima are attained at W≡2 mod 14 and W≡18,46,74 mod 84, respectively; the periods 14 and 84 are minimal by complete residue checks. The full vertex formula has sufficient periods 97020, 8820 and 97020 respectively. The global minima are certified by the exact finite replay below W=53,65,46 respectively; past those points A+min F/W−E/W² is strictly larger than the displayed minimum. Thus no extrapolation from a sweep. For the first two this independently re-verifies the archive's minima with far shorter certified tails, and the unanchored cluster is another explicit uniform positive-mass chart.

The actual formula was compared against exact direct interval intersections at W=1..100 for each first two chart and W=1..20 for the third: 220 equality checks (including overlapping base speeds). Bounds and minimum uniqueness tested with exact fractions; no floating-point computation is involved.

## 4. Reproduction (standalone Python)

```python
from fractions import Fraction as F
from collections import defaultdict,Counter
from itertools import combinations
from math import lcm
rho=F(1,14)
def inter(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
        if a<b:C.append((a,b))
        if A[i][1]<=B[j][1]:i+=1
        else:j+=1
    return C
def core(B):
    A=[(F(0),F(1))]
    for w in B:
        A=inter(A,[((j+rho)/w,(j+1-rho)/w) for j in range(w)])
    return A
def beta(x):
    x=x%1
    return x*x-x+F(1,6)
def bank(B,J):
    G=core(B)
    lines={(0,F(0)),(0,F(1))}
    for j in J:
        for n in range(-1,j+2):
            for s in [-1,1]:
                k=n+s*rho
                if 0<k and k-j<1:lines.add((j,k))
    knots={x for ab in G for x in ab}|{F(0),F(1)}
    for (i,a),(j,b) in combinations(lines,2):
        if i==j:continue
        t=(a-b)/(i-j);y=a-i*t
        if 0<t<1 and 0<=y<=1:knots.add(t)
    V=defaultdict(Counter);A=F(0);K=sorted(knots)
    for l,r in zip(K,K[1:]):
        t=(l+r)/2
        if not any(a<t<b for a,b in G):continue
        L=sorted((a-j*t,j,a) for j,a in lines if 0<=a-j*t<=1)
        for (f,i,a),(g,j,b) in zip(L,L[1:]):
            y=(f+g)/2
            if any(min((y+k*t)%1,1-(y+k*t)%1)<rho for k in J):continue
            A+=(r-l)*(g-f)
            for s,x in [(1,r),(-1,l)]:
                V[(x,b-j*x)][j]+=s
                V[(x,a-i*x)][i]-=s
    V={xy:{j:z for j,z in Z.items() if z} for xy,Z in V.items() if any(Z.values())}
    return A,V
def exact(A,V,W):
    return A+sum(beta(W*x-y)*sum(F(z,2*(W+j)) for j,z in Z.items())
                 for (x,y),Z in V.items())
def tail(V):
    S={xy:sum(Z.values()) for xy,Z in V.items() if sum(Z.values())}
    d=lcm(*(x.denominator for x,y in S))
    f=[sum(z*beta(w*x-y)/2 for (x,y),z in S.items()) for w in range(d)]
    E=sum(sum(abs(z)*(j-min(Z)) for j,z in Z.items())+
          abs(sum(Z.values()))*min(Z) for Z in V.values())*F(1,12)
    return f,E
def direct(B,J,W):
    return sum(b-a for a,b in core(sorted(set(B)|{W+j for j in J})))
for B,J,start,cut,target in [
    ((1,),range(12),3,53,F(11,364)),
    ((1,2,3),range(10),5,65,F(191663,9876048)),
    ((),range(13),2,46,F(3,49))]:
    A,V=bank(B,J);f,E=tail(V)
    assert A+min(f)/cut-E/(cut*cut)>target
    assert min(direct(B,J,w) for w in range(start,cut))==target
    for w in range(1,101 if B else 21):
        assert exact(A,V,w)==direct(B,J,w)
```

For the last chart F values on a raw period 1 all vanish; its positivity threshold row follows E/33²<A. In the other charts minima from full leading periods give monotone lower tails since min F≤0 and E≥0. Nothing here proves a uniform bound across arbitrary B,J of unbounded shape, nor the unrestricted conjecture.

## 5. Three archive lenses, supporting layers and peer bridge

* [Polygon-simplex-staircase trinity S20be](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9): pair-sector coordinates motivate grouping the actual line differences at exposed vertices, rather than charging every pair of arcs. This is a geometric analogy; the exact floor proof is independent.
* [Telescoping butterflies S116n10](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7): oriented chamber boundaries can cancel and eliminate intermediate bookkeeping. Here the telescoping is literal at equal phase endpoints, not a claim about forbidden H.
* [S277 exact segment-end heights](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111): already saw near-total signed cancellation but retained residual sums; (★) is a direct periodic-antiderivative route to avoid that approximation for the fixed rational polygon.

Supporting layers read: [folded jet sufficiency](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclotomic-phase-fields/local-folded-jet-sufficiency.md) keeps the exact surviving register; [812 physical phase cells](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-named-02467-812-phase-cells.md) emphasizes the literal endpoint mesh; [Farey bipartite tariff](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s131-farey-bipartite-triple-quadruple-tariff.md) separates capacity from geometry. Peer [minimal cyclotomic pair-column support](https://github.com/eliottcassidy2000/each-problem/commit/180092a4552905d3082bc18a8da9b61d33486a54) is a useful companion: here leading periodic support is exactly restricted to base endpoints; the more complicated internal vertex denominators enter in higher coefficients. Peer [four-moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/71f21e54028872db2d8af004f33eb6f93a37a2d5) independently closed the preceding session's 19-case positivity question. Next direction: determine the exact minimal second-order period (which internal vertex residues cancel after the first moment) and extend the exact vertex law to two independent cluster clocks, not just a single cluster.
