# Mac-mini S47: exact complete outsider ladder over the second-rung core

Source receipt: [S47](https://github.com/eliottcassidy2000/math/commit/7d4090fd34fea63984b2076d573029270c9c2eed), including [literal output](https://github.com/eliottcassidy2000/math/blob/7d4090fd34fea63984b2076d573029270c9c2eed/05-knowledge/results/compressed_1over13_structure_macmini_S47.out). The asserted tight-locus census in that output is finite (range <=16); its unrestricted spectral assertion is not established by this census. The loose-base step is open in general. Here is an all-height result for its named second rung, not a proof of the global compressed conjecture.

Let M(V)=max_t min_{v in V} ||vt|| and B={1,...,11,24}. For an integer X>=12 other than 24:
[
 M(B\cup\{X\}) =
 \begin{cases}
 2X/[25(X+1)] & X\equiv0\pmod {25},\\
 (2X+1)/[25(X+1)] & X\equiv12\pmod {25},\\
 (2X-1)/[25(X+1)] & X\equiv13\pmod {25},\\
 2/25 & \text{otherwise}.
 \end{cases}
]
The unique X with M<1/13 is X=13, giving 1/14. Equality at 1/13 occurs exactly for X=12,25,38. In particular the exceptional board at X=13 does not cover modulus 14, and no covering board in this family falls below 1/13. For every primitive dilate dB with d>=2 and gcd(d,X)=1, M(dB union {X})=2/25, regardless of X.

## Proof

Write h0=1/13, H=2/25, t0=H. On the half-circle [0,1/2], literal closed-interval intersection for B at h0 gives exactly the interval [1/13,25/312] and the five singleton sites j/13 for j=2,...,6. The following rational certificate performs only 12 intersections and reproduces this list. For h>h0 the singleton sites have a binding core speed: for each j the unique residue inverse up to sign mod13 is among 1,...,11 (the inverse is not 12 since j is neither 1 nor12). Thus only the first interval can survive. Throughout that interval all constraints besides speeds 1 and 24 are strictly above h0; more precisely for 2<=v<=11 the phase vt lies between 2/13 and 275/312 < 1-H, and hence their distances are >H. Speed 24 has phase 24t in [24/13,25/13], lying between 3/2 and 2, so the envelope is min(t,2-24t). Its unique maximum H is at t0, and for h0<h<=H its safe segment is [h,(2-h)/24].

If X mod25 is not 0,12,13, the outsider is safe at t0 and M=H. Otherwise Xt0 lies at signed offset 0,-1/25,+1/25, respectively, from its nearest integer k. At h>h0 the point t0 is inside the open bad component ((k-h)/X,(k+h)/X). The whole core segment is killed iff it lies inside this component; escaping left is possible iff (X+1)h<=k, and escaping right iff (X+24)h<=2X-24k. (At a boundary equality is safe.) Thus the larger of the two ceilings determines the optimum whenever above h0; the first ceiling wins for X>=12 in each of these three cases. Indeed k=(2X-r)/25 with r=0,-1,+1; the two deficits from H are respectively (2+r)/(25(X+1)) and 24(2-r)/(25(X+24)). Their comparison is immediate for X>=12. At X=12,25,38 the first ceiling equals h0 and t=h0 is safe. At X=13 it is 1/14<h0; both neighboring ceilings are below h0 and every other h0 site is killed since 13t is integral. The exact finite endpoint check below gives M=1/14 (the time 1/14 attains it). This establishes the full formula, not just a finite census.

For the dilation statement, take t=(t0+j)/d, j=0,...,d-1. Coprimality makes the outsider phases an equally spaced grid of d sites, so the maximal distance to Z is at least (d-1)/(2d)>=1/4. Select one such time. All base speeds retain H. More generally the same shift argument preserves the optimum of ANY integer base W with M(W)<=(d-1)/(2d) when gcd(d,X)=1; there is no AP hypothesis.

## Exact replay

Python 3, standard library only. The maximum of a min-envelope of triangular waves occurs at an intersection of an increasing and decreasing affine segment (including a single wave peak). The denominator is the sum of their speeds before reduction; endpoints 0 and 1/2 are covered as well.

```python
from fractions import Fraction as F
B=list(range(1,12))+[24]
def clip(V,h):
    intervals=[(F(0),F(1,2))]
    for v in V:
        intervals=[(max(a,(k+h)/v),min(b,(k+1-h)/v))
            for a,b in intervals for k in range(v//2+1)
            if max(a,(k+h)/v)<=min(b,(k+1-h)/v)]
    return intervals
assert clip(B,F(1,13))==[(F(1,13),F(25,312))]+[(F(j,13),F(j,13)) for j in range(2,7)]
def M(V):
    ans=F(0)
    for d in {v+w for v in V for w in V}:
        for a in range(1,d//2+1):
            r=min(min(v*a%d,d-v*a%d) for v in V)
            if r*ans.denominator>ans.numerator*d: ans=F(r,d)
    return ans
assert M(B+[13])==F(1,14)
for x in range(12,1001):
    if x==24: continue
    r=x%25
    expected=F(2*x+{0:0,12:1,13:-1}[r],25*(x+1)) if r in (0,12,13) else F(2,25)
    assert M(B+[x])==expected
```

An independent integer cross-product replay of the 988 outsider instances X=12,...,1000 excluding 24 returned zero discrepancies. The closed-interval certificate and single exception are finite proof substeps; the ladder itself follows from the component argument at all heights.

## Structural links

* [Residue-tree precision](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005): the signed nearest residue is a separate mark from the maximum value.
* [Reflected progression pieces](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012): preserving interval holes rather than the hull is essential before taking the single surviving collar.
* [Row thinning](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b): exact occupancy, not sampled visibility, gives the finite shift argument.
* Compare the [previous AP collar](https://github.com/eliottcassidy2000/each-problem/commit/f7e22ed06d9154e0ff25198e056a74547bdae2d0): that collar is symmetric only in selected coordinates; the second-rung one has slopes 1 and 24, so the best repair chooses the shallow side even when the nearest escape is to the steep side. The live antipodal-family work likewise distinguishes equal scalar spectra from named directional marks.

This leaves the genuinely arbitrary primitive loose base, and does not establish LRC or classify its equality cases.
