# S145: exact phase opening on a tight runner wall, via named binding-pair graph

Logical 2331, chronological lap 49/5413. Read both source portions: [measurable rank recombination](https://github.com/eliottcassidy2000/math/blob/7a727acb8c207f49c50a94b9897014d6dcce2279/07-reflections/lrc14-measurable-rank-recombination-codex-s145.md) and [Borel/Baire/Haar boundary front](https://github.com/eliottcassidy2000/math/blob/cb752ebde91d0cb31b5f20eb88c3afaf108038d8/07-reflections/lrc14-borel-baire-haar-anyangle-carrier-codex-s145.md). They classify the seven finite low-frontier rows, AP/GW having zero strict mass and six closed points. We close the **local shifted-phase** problem exactly, without claiming to globalize the original unshifted LRC.

## Exact small-phase radius and multiple-binding formula

Let V=(v_i) positive integers, W=max V, f(t)=min_i ||v_i t|| on R/Z. Assume M=max f=δ∈(0,1/2), rational reduced denominator b. The finite piecewise-linear graph has all nonconstant integer slopes; breakpoints have denominators <=2W because they are either individual folds or intersections of affine pieces ±v_i t+c with integer c. Thus every breakpoint below δ has a gap >=1/(2bW). Any t with f(t)>δ−ε for ε<1/(2bW) is within ε of a maximum: its containing linear segment has a maximal endpoint, and the absolute slope is at least one.

Now shift each runner phase by η_i, with |η_i|<=ε. At each old maximum t0, define P (binding positive-slope runners) and N (binding negative-slope runners); both are nonempty. Inactive runners have a positive margin at least 1/(2bW) at t0 (t0 denominator <=2W). Choose ε small, e.g. ε<1/(4bW(W+1)); then on |t−t0|<=ε all inactive constraints still strictly pass δ and every binding runner retains the same affine branch. Distinct maximum neighborhoods are disjoint by the denominator bound. Every shifted strict-safe point lies in these neighborhoods, because ||v_i t+η_i|| differs from ||v_i t|| by at most ε.

Write x_i=−η_i/v_i. The local strict-safe interval is exactly

    max_{i∈P} x_i < τ=t−t0 < min_{j∈N} x_j.

At −t0, signs reverse; since δ∈(0,1/2), no maximum is its own reflection. Each reflected pair contributes the **gap between two convex hull intervals**:

    [ min_N x − max_P x ]_+ + [ min_P x − max_N x ]_+.

This is exact, not a first-order asymptotic. A closed witness persists at a touching hull even when strict mass vanishes; if hull interiors overlap, the pair contributes no closed witness. Two binders give the especially sharp graph law.

## Simple binding pairs: graph total variation and exact crest increase

When each maximum has exactly one positive and one negative binder, make a multigraph whose vertices are named runners, one edge ij per reflected maximum pair. For small phases and any h>=0, the measure above the increased threshold δ+h is exactly

    μ_η(δ+h) = Σ_edges [ |η_i/v_i − η_j/v_j| − h(1/v_i+1/v_j) ]_+.

Proof: each of the two mirrored intervals shrinks by h/v_i+h/v_j, and at most one can have positive length. These intervals lie inside the already localized old-threshold intervals. At the two-line crossing within |τ|<=ε, inactive constraints still do not bind the crest provided the stricter bound (W+2)ε<1/(2bW) is imposed; the displayed sufficient radius implies this. Hence

    M(η) = δ + max_edges |v_j η_i − v_i η_j|/(v_i+v_j).

The tight locus is precisely η_i/v_i constant on each connected component of this binding graph (including isolated runners); rank of the tight-wall equations is number of vertices minus number of components. Global time translation always lies in the kernel. A phase family contained in that kernel therefore obtains no strictness; adding independent phase variables would silently alter the original problem. Conversely within any linear family not contained in the kernel, the shifted tight locus is proper linear and generic sufficiently small phases give strict escape. This distinguishes constrained relation-torus shifts from unrestricted random phases. This is an exact geometric graph register for the finite boundary-front interface.

## AP and Goddyn–Wong: the same full local response

For V=1,...,13 and GW=V\{12}∪{24}, S145's exact closed support is {1,3,5,9,11,13}/14. The replay below independently verifies this. At each support point the only two active speeds are the positive and negative modular inverses of the numerator; both are odd. Even speeds are inactive by at least 1/14. Both rows therefore have the same three disjoint binding-pair edges

    (1,13), (3,11), (5,9).

Every inactive runner's margin is >=1/14 at these points, so for these rows the stronger radius ε<1/(28 W) suffices (the localization bound, and (W+2)ε<1/14 for W>2). Thus ε=1/1000 is safe for both rows. The local strict measure and maximin become

    μ_η(1/14) = |η_1−η_13/13| + |η_3/3−η_11/11| + |η_5/5−η_9/9|,
    M(η) = 1/14 + (1/14) max(|13η_1−η_13|,|11η_3−3η_11|,|9η_5−5η_9|).

The tight phase locus has codimension exactly three out of thirteen; all six even runners and the speed-seven runner's phases are free locally. The six old contact points persist (at new positions) on that locus. AP and GW thus agree on the *entire* local phase-response function of their common odd coordinates, not just the zero-Haar statement. Independent continuous phase noise almost surely opens a strict interval but cannot separate AP from GW at this local test. For uniform independent η_i∈[-ε,ε], elementary uniform integration gives

    E μ = ε Σ_{(u,v)} (1/(2u) + u/(6v²))
          = ε * 19431026/24845535.

Full crest excess law is the product of three independent folded trapezoid CDFs: with A=vε/14, B=uε/14, 0<=z<=A−B one pair has CDF z/A, then 1−(A+B−z)^2/(4AB) until A+B=ε, and one thereafter. Each pair represents a different named phase wall rather than an independent assertion about prime gaps.

## Exact replay

256 distinct phase vectors, three thresholds each, 768 exact rational checks. No floating-point endpoints.

```python
from fractions import Fraction as F
V=list(range(1,14))
GW=[24 if v==12 else v for v in V]
def safe(row, eta, h=F(0)):
    S=[(F(0),F(1))]
    for v,e in zip(row,eta):
        new=[]
        for i in range(-1,v+1):
            L=(i+F(1,14)+h-e)/v
            R=(i+1-F(1,14)-h-e)/v
            for a,b in S:
                c,d=max(a,L),min(b,R)
                if c<=d:new.append((c,d))
        S=new
    return S
pairs=[(1,13),(3,11),(5,9)]
state=17
def bit():
    global state
    state=(1664525*state+1013904223)%2**32
    return F(state%3-1,1000)
seen=set(); checks=0
for row in (V,GW):
    assert safe(row,[F(0)]*13)==[(F(i,14),F(i,14)) for i in (1,3,5,9,11,13)]
    for _ in range(128):
        eta=[bit() for _ in row];seen.add(tuple(eta))
        e=dict(zip(row,eta))
        H=max(abs(v*e[u]-u*e[v])*1000 for u,v in pairs)
        for j in (0,int(H//2),int(H//2)+1):
            h=F(j,7000)
            observed=sum(b-a for a,b in safe(row,eta,h))
            predicted=sum(max(F(0),abs(e[u]/u-e[v]/v)-h*(F(1,u)+F(1,v))) for u,v in pairs)
            assert observed==predicted
            checks+=1
assert (len(seen),checks)==(256,768)
```

## Historical links and peer response

* [Secondary-frame shrinking-budget Haar law](https://github.com/eliottcassidy2000/math/blob/ab18104bb09504f499cb2bf5b429cd02da5ce950/05-knowledge/results/hardy_secondary_shear_interval_collapse_boundary_20261211.md): distinct linear/quadratic opening exponents require the actual chart. Here localization gives an exact positive-part interval formula, not a uniform asymptotic with unpriced remainder.
* [Order-five equivariant quadratic splice](https://github.com/eliottcassidy2000/math/blob/41b2dc818145e3bda480582db3f159d640a11427/research/order-five-equivariant-splice-quadratic-sharp.md): fixed reflection face requires an extra phase bit to preserve the moving references. Here the matched positive/negative pair retains full marked relative phase; quotienting by reflection without these differences loses strict opening.
* [Wheel independent gap-swap full-wall alias](https://github.com/eliottcassidy2000/math/blob/462e623bcabba720c99a9111a6cd624dbd8f2fd6/research/gilbreath-wheel-independent-gap-swaps-exact-wall-alias-family.md): many different raw histories share one literal wall waveform. The AP/GW identity survives every sufficiently small common odd-phase read, providing a similarly rigorous alias in a *different* carrier, not a prime-wall statement.
* Peer [S301 sign-relation finite approximation](https://github.com/eliottcassidy2000/each-problem/commit/29007dce31fb9938ba8cf886d1081500cbd2880f) gives an effective safe-mass error for bounded relation signatures. This exact near-boundary graph response shows that a positive global approximation error cannot, by itself, distinguish tight rows at zero mass, nor does generic phase perturbation transfer to the fixed zero-phase orbit.

Remaining theorem: classify ALL unshifted tight rows, or show an actual constrained residual accesses a nonkernel direction without changing its original orbit. The exact local phase-opening law does not prove LRC14.
