# S17: explicit all-scale resonance proving the unbounded tariff

The [actual S17 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53624-L53655), [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_ck_resonance-direct_kps-S17-wf.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_ck_resonance-direct_kps-S17-wf.out) report finite scans of w Delta for E'_M={0,1,2,M,M+1,M+2}. The scanned linear growth motivates an actual all-scale proof.

For M>=3 choose w=2M (a distinct far clock). Write p_i for measure of precisely i missed inner sectors. Since the base has only five nonzero clocks p0=0, and the plateau Phi=p1/7. Then
```
lim_{M->infty} p1(E'_M)=25/196,
lim_{M->infty} p0(E'_M union {2M})=1/28,
lim Delta_{2M}=6/343,
(2M) Delta_{2M}=(12/343)M+O(1).
```
This provides an explicit unbounded lower ray, NOT an optimal constant for the scanned supremum.

Proof: use torus coordinates (x,y), with physical line y=Mx mod1. Base sectors come from x,2x,y,y+x,y+2x (and 0); adding far clock gives 2y. For fixed y each indicator f of base missed count or full coverage is piecewise constant in x, with at most 42 walls (7*(1+2+1+2)). Write
```
integral f(x,Mx) dx = integral_0^1 (1/M) sum_{j=0}^{M-1} f((j+y)/M,y) dy.
```
For fixed y the sum differs from the x integral by at most 43/M, since a sample agrees exactly on every interval of the uniform mesh on which f is constant. Integrating y proves O(1/M) rate, including for the signed plateau correction. In particular the growth is rigorous, independent of a finite scale scan.

Exact torus integration: the y cuts at fixed x come from y=-jx+s/7 (j=0,1,2) and y=s/14 (far). Their mutual intersections and the x-only sector walls are all on the uniform grid i/84. On each interval the y lengths for each hit mask and completed support are affine, so midpoint integration is exact. With x=(2i+1)/168 and y denominator 336, the counts over all i=0..83 are 3600 for base miss-one and 1008 for completed cover, both divided by 84*336=28224. Their difference gives 6/343.

Replay:
```python
from fractions import Fraction as F
D=84; J=336; one=cover=0
for i in range(D):
    X=2*(2*i+1)
    cuts=sorted({0,J}|{(s*J//7-j*X)%J for j in range(3) for s in range(7)}|{s*J//14 for s in range(14)})
    for lo,hi in zip(cuts,cuts[1:]):
        Y=lo+hi
        sector=lambda z:(z%(2*J))*7//(2*J)
        hit={sector(2*X),sector(4*X)}|{sector(Y+2*j*X) for j in range(3)}
        miss=set(range(1,7))-hit
        if len(miss)==1:
            one+=hi-lo
            if sector(2*Y) in miss: cover+=hi-lo
assert (one,cover)==(3600,1008)
assert F(one,D*J)==F(25,196)
assert F(cover,D*J)==F(1,28)
assert F(cover,D*J)-F(one,7*D*J)==F(6,343)
```
Exact integer JavaScript replay of the same cells executed. The wide-branch uniform cap and the surviving two-far affine-ray atlases require separate arguments. Compare the [fixed-ray transport](https://github.com/eliottcassidy2000/each-problem/commit/fad8073f2fda0b14134e2feb5b6b24428a3f11d7), [literal phase mask](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0), and [signed context product](https://github.com/eliottcassidy2000/each-problem/commit/46a4ef85895d6b52aef732ac6550468ded14b176).
