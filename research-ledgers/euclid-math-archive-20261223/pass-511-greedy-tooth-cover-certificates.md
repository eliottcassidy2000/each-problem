# Pass 511 — Shortest tooth-cover certificates and their size limit

Source [Death-star S59i](https://github.com/eliottcassidy2000/math/commit/bfa7a6fb12030c24f957f5f8e3185dcc94abed38), index 4222, reports the first kernel-exact spectrum value M({1,2,3,4,5,7,18})=3/23, using a merge-grid certificate. Its monolithic 4/127 checker did not fit in memory. This transfer supplies an alternative mathematical certificate. The new checker below was run exactly with integer arithmetic; no new Lean build is claimed.

For positive integer speeds v in V and h=D/Q in (0,1/2), the closed bad teeth are [(j-h)/v,(j+h)/v] for j integer. The strict upper bound M(V)<=h is equivalent to these intervals covering [0,1/2], by reflection and periodicity. A certificate is merely a chain of named pairs (v,j), starting with an interval containing 0, successive intervals overlapping, whose last right endpoint >=1/2. Each step verifies a cross-multiplication. With a matching valid floor time, the exact value follows. No pair-sum grid or iteration over every multiplier is required to verify a certificate.

## Greedy construction and minimality

Let x be the current right endpoint, initially 0. For each speed v, the rightmost tooth having left endpoint <=x has j=floor(v*x+h), so examine just that j, choosing the tooth with largest right endpoint. If no tooth extends x while x<1/2 the cover fails; if it succeeds, append the tooth. A strictly extending chain terminates because the interval list intersecting [0,1/2] is finite. The procedure gives the smallest possible number of intervals in a half-circle cover: by induction, after k steps the greedy reach is at least the reach of any k-interval chain, since any next interval of a competing chain has left endpoint <= the greedy current endpoint. A finite cover of an interval admits such an ordered chain.

## Exact replay
Canonical first-gap rows:
| N | D/Q | minimal half-circle chain | construction candidate checks |
|---|---|---:|---:|
|7|3/23|10|70|
|13|3/41|30|390|
|31|4/127|155|4805|
|61|4/247|582|35502|
|211|6/1271|6813|1437543|

At N=31 the complete chain is below, and the matching floor time is 55/127 (each of the 31 speeds satisfies the residue band). The source's memory failure is avoided at mathematical-certification level by retaining only 155 named contacts instead of testing every grid point; this does not claim kernel verification of the new format.

```json
[[1,0],[31,1],[120,4],[29,1],[28,1],[27,1],[26,1],[25,1],[24,1],[23,1],[22,1],[21,1],[20,1],[19,1],[18,1],[17,1],[16,1],[31,2],[15,1],[29,2],[14,1],[27,2],[13,1],[25,2],[12,1],[23,2],[11,1],[21,2],[31,3],[10,1],[29,3],[19,2],[28,3],[9,1],[26,3],[17,2],[25,3],[8,1],[31,4],[23,3],[15,2],[22,3],[29,4],[7,1],[27,4],[20,3],[13,2],[19,3],[25,4],[31,5],[6,1],[29,5],[23,4],[17,3],[28,5],[11,2],[27,5],[16,3],[21,4],[26,5],[31,6],[5,1],[29,6],[24,5],[19,4],[14,3],[23,5],[9,2],[31,7],[22,5],[13,3],[120,28],[17,4],[21,5],[25,6],[29,7],[4,1],[31,8],[27,7],[23,6],[19,5],[15,4],[26,7],[11,3],[29,8],[18,5],[25,7],[7,2],[31,9],[24,7],[17,5],[27,8],[10,3],[23,7],[13,4],[29,9],[16,5],[19,6],[22,7],[25,8],[28,9],[31,10],[3,1],[29,10],[26,9],[23,8],[20,7],[17,6],[31,11],[14,5],[25,9],[11,4],[120,44],[19,7],[27,10],[8,3],[29,11],[21,8],[13,5],[31,12],[18,7],[23,9],[28,11],[5,2],[27,11],[22,9],[17,7],[29,12],[12,5],[31,13],[19,8],[26,11],[7,3],[120,52],[23,10],[16,7],[25,11],[9,4],[29,13],[20,9],[31,14],[11,5],[24,11],[13,6],[28,13],[15,7],[17,8],[19,9],[21,10],[23,11],[25,12],[27,13],[29,14],[31,15],[2,1]]
```

Replay for all five:
```python
from fractions import Fraction as F
for N,D,p,expected in [(7,3,5,10),(13,3,5,30),(31,4,7,155),(61,4,7,582),(211,6,11,6813)]:
    Q=D*(N-1)+p
    V=[v for v in range(1,N+1) if v!=N-1]+[D*(N-1)]
    a=D*pow(p,-1,Q)%Q
    assert all(min((v*a)%Q,Q-(v*a)%Q)>=D for v in V)
    x=F(0); h=F(D,Q); chain=[]
    while x<F(1,2):
        opts=[((v*x+h).__floor__(),v) for v in V]
        z,k,v=max(((F(j,1)+h)/v,j,v) for j,v in opts)
        assert z>x
        assert (F(k,1)-h)/v<=x
        chain.append((v,k)); x=z
    assert len(chain)==expected
```

## Why a direct tooth chain is not enough for indefinitely large primorial rungs

For any board with M<=h, take w=floor(1/(4h)). The entire-circle mass of all low-speed bad teeth (v<=w) is at most 2hw<=1/2, because the measure per distinct integer speed is exactly 2h. Thus at least half the circle must be covered by higher speeds, each single tooth having length 2h/v<=2h/(w+1)<8h^2. Every physical full-circle cover needs >1/(16h^2) high teeth. Reflecting a half-circle chain gives a full-circle cover of at most twice its size, so a chain has >1/(32h^2) teeth. This holds for distinct positive integer speeds even without any special shape. Consequently near the LRC first gap, h~1/N, *literal individual-tooth certificates are necessarily quadratic in N*. The 155-count at 4/127 is a useful finite reduction (and direct verification is easy), but the upper tower at millions of speeds needs analytic grouping of whole interval families, such as the [multiple-fiber packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/6b90110cb05e427718873f6c54641f8751204c27), not just a better implementation of the same certificate.

Scope: exact certificate and size barrier for tooth chains; unrestricted LRC remains open.
