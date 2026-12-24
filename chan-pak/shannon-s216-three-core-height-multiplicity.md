# S216: exact logarithmic recipe multiplicity in the three-core grammar

**Proved asymptotic for marked recipes; universal occupancy remains open.** Source: [three-core proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/PROOF.md), including equations (4),(5),(6), and [80 core-cut states](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/CORE_STATES.txt). Count parameter tuples, not distinct graphs or Hamilton counts (even isomorphic tuples are counted separately).

Let B(X) count all legal strong recipes with output H≤X, without a padding cap. Then

    B(X) = (53/42) X ln X + O(X).

Moreover let a,b be prefix/suffix lengths, L=a+b, and V=2-rev_b(r)/2^b. Conditional on H≤X under uniform recipe sampling, as X→∞, the three coordinates a/L, H/X, V jointly converge to independent variables: Uniform[0,1], Uniform[0,1], and the density 1/(v ln2) on [1,2]. Assign arbitrary a/L at L=0. For every rectangular test in these domains, the counting error is O(X), uniformly in its endpoints. The limiting core-state weights are proportional to 1/q.

## Proof

For a≥1, legal p ranges from 2^(a-1) to 2^a-1; r ranges 0..2^b-1. With U=p/2^(a-1), the two normalized coordinates U,V independently run uniform discrete grids on [1,2], because fixed-length bit reversal is a permutation. Inherited formula (4) writes H as q p(2^(b+1)-rev_b(r)) plus terms bounded (for the fixed core bank) by O(2^a+2^b). This follows from 0≤f(z)≤z and the fixed constants A,G,T,S,E,h. Thus

    H/2^L = q UV/2 + O(2^(-a)+2^(-b)).

Couple U,V to independent continuous uniform variables on [1,2] by adding/subtracting an appropriate fractional mesh interval. The product is uniformly Lipschitz on this square and has bounded density (ln w for 1≤w≤2, ln(4/w) for 2≤w≤4). Restricting V to [v0,v1], a simultaneous test H≤yX, V in interval differs in probability from the continuous rectangle/product test by O(2^(-a)+2^(-b)), uniformly in all endpoints and y∈[0,1]. Indeed disagreement implies proximity to a product-cut boundary or either V endpoint. There are exactly 2^(L-1) recipes per positive-a split, hence summing errors over splits gives O(2^L), even for b=0.

For a=0 the nonempty core cut guarantees A>0. H≥A2^b+h bounds b≤log2(X/A), so these recipes together cost O(X). All other legal tuples satisfy H≥q p 2^b ≥ q 2^(L-1), hence L≤log2 X+O(1). The product test also vanishes above this bound. Sum O(2^L) errors to obtain O(X). For a/L∈[u0,u1], the number of splits at L is (u1-u0)L+O(1), uniformly. Replace L by log2 X in this weighted sum: the cost is O(X) since sum_{L≤log2 X+O(1)} 2^L(1+|L-log2 X|)=O(X). Extending the sum to all integral L adds only O(log X), absorbed in O(X).

For a single core cut, interchange sum and integrals. For fixed v, the disjoint intervals [2^L,2^(L+1)] partition the positive real line up to endpoints, so

    sum_{L in Z} 2^L integral_1^2 1[(q/2) 2^L u v ≤ yX] du
        = 2yX/(qv).

Therefore the count with a/L in [u0,u1], H≤yX and V in [v0,v1] is

    (u1-u0) (log2 X)/2 * (2yX/q) ln(v1/v0) + O(X)
    = (u1-u0) y X ln X * ln(v1/v0)/(q ln2) + O(X).

For H∈[y0 X,y1 X] subtract cumulative tests (endpoints can be chosen half-open; a single endpoint has O(X) count by the same boundary estimate). For the full range the coefficient is 1/q. There are 16 q=32 states and 64 q=84 states, giving 16/32+64/84=53/42. This also proves all asserted joint distribution and core-selection laws.

The dyadic periodization cancels exactly because one uniform factor integrates across consecutive dyadic intervals; no logarithm-periodic leading multiplier remains. The average multiplicity across all positive odd integers up to X is asymptotic to (53/21) ln X. This cannot by itself prove that even one particular target beyond the audited range is attained: a fine local non-concentration theorem for the integer-valued map H is needed. Compare the [fixed-cap distinct-height rank law](https://github.com/eliottcassidy2000/each-problem/commit/d29e26d3b8350c3e8825672b5fe9ca7d8d6e5aef), which counts distinct heights in a different grammar.

## Exact small checks

Using the archived states, enumerated 1,028,572 legal bounded candidates for X=65536 via the exact bound (6), no even outputs. Counts:
4096: 28201 (B/(X ln X)=0.827747)
8192: 63606 (B/(X ln X)=0.861667)
16384: 141723 (B/(X ln X)=0.891388)
32768: 312257 (B/(X ln X)=0.916528)
65536: 681945 (B/(X ln X)=0.938262)

Replay (Python; CORE_STATES.txt from pinned source):
```python
from math import log
X=65536
states=[list(map(int,s.split())) for s in open('CORE_STATES.txt') if s.strip()]
f=[0]*(X+1)
for z in range(1,X+1):
    u=z//2
    f[z]=f[u]+(u+u%2 if z%2 else 0)
rev=[[0]]
for b in range(1,17):
    rev.append([(r%2)*2**(b-1)+rev[b-1][r//2] for r in range(2**b)])
ns=[4096,8192,16384,32768,65536]; counts=[0]*5; tests=0
for h,q,A,G,T,S,E in states:
    for a in range(17):
        if a==0 and A==0:continue
        for p in range(2**(a-1) if a else 0,2**a if a else 1):
            A0=q*p+A
            if A0+h>X:break
            b=0
            while A0*2**b+h<=X:
                rmax=min(2**b-1,(X-h-A0*2**b)//h)
                for r in range(rmax+1):
                    H=A0*(2**(b+1)-rev[b][r])+h*(2*r+1-f[r])-p*G-h*f[p]-T-(p%2)*S-E*(r//2**(b-1) if b else 0)
                    tests+=1
                    if H<=X:assert H%2==1
                    for j,N in enumerate(ns):counts[j]+=H<=N
                b+=1
assert tests==1028572
assert counts==[28201,63606,141723,312257,681945]
```

## Historical bridges

* [S198 hidden circles](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694): independence before geometric integration, here producing ln2 rather than a Gaussian constant.
* [S667 embedded maximality](https://github.com/eliottcassidy2000/math/commit/0e6a386093222d26e135396d00565c542d42e2c6): retain legal ambient split/length and nonempty boundary condition; a finite recipe count does not determine the infinite image.
* [S2 marked four-far scaling](https://github.com/eliottcassidy2000/math/commit/de81e989cea2bfe4ea9deebdff1824ed7350736c): exact scale transport versus a forgotten metric fiber. Here the dyadic continuum read preserves height distribution but not exact integer occupancy.
* [Eight-coordinate seam](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda): the joint aperture must remain physical, as both-side digit words do here. Our logarithmic budget is a global average, not a uniform CRT or valuation-adaptive cost bound.
