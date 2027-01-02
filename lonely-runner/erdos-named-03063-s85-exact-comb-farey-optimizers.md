# Transfer 781 — S85 consecutive comb: exact Farey proof, optimizer set and sparse counterexample
Actual [Opus S85 source](https://github.com/eliottcassidy2000/math/commit/30014ef3b3c9da7cc0554865bf6429d3c2125d7e) (logical index 3063): its nine exact experiments for the consecutive comb are correct. Its claim that non-full primitive families are strictly above the same endpoint bound is not. The ratio-13 uniqueness argument cannot follow just from that claim. Dilation itself preserves clearance.

## Exact optimizer theorem
Let (S=[a,b]\cap\mathbb Z) with (1\le a<b). Write (h=a/(a+b)). Then
- (M(S)=h).
- If (a\ge2), the only optimizing times modulo one are (\pm1/(a+b)).
- If (a=1), the optimizing times are precisely (u/(b+1)) for units (u\bmod(b+1)).

At (t=1/(a+b)), every phase is in ([h,1-h]), with equality at the endpoints. For the upper bound, first suppose (b<2a-1). We may restrict (t\in[0,1/2]) by reflection. Here (h>1/3). If every named phase belongs to ([h,1-h]), successive phases cannot wrap: a wrap would have negative displacement (t-1\le-1/2), larger in absolute value than the interval width (1-2h<1/3). Therefore their spread is ((b-a)t\le1-2h=(b-a)/(a+b)), so (t\le1/(a+b)). As (at<1), its phase is (at\ge h), forcing equality.

Now suppose (b\ge2a-1). Every fraction (u/q) in Farey order (b) has a literal representative with denominator (Q=q\lceil a/q\rceil\in[a,b]) (if (q\ge a), use (Q=q)). Its bad closed interval at level (h) has radius (h/Q). Consecutive Farey fractions of denominators (q,r\le b) have gap (1/(qr)), and (q+r\ge b+1). If both denominators are at least (a), their two radii cover the gap since (h(q+r)\ge a(b+1)/(a+b)\ge1); strict for (a>1). Both cannot be below (a). If (q<a\le r), put (m=\lceil a/q\rceil). The radii cover exactly when
[
h(mq+r)\ge m.
]
Indeed (mq+r\ge b+1+(m-1)q), and
[
a[b+1+(m-1)q]-m(a+b)=b(a-m)+a(m-1)(q-1)\ge0.
]
For (q>1) this is strict. For (q=1), its neighbor has denominator (b), the gap is tightly covered, and the meeting point is (1/(a+b)) or its reflection. Thus for (a>1) no other time can achieve (h). At (a=1), equality precisely requires (q+r=b+1); the meeting point is the reduced mediant, giving all unit fractions at that denominator (each unit fraction has its two Farey parents). For singleton (a=b), (M=1/2) at odd multiples of (1/(2a)).

## Sparse saturation counterexample
The primitive incomplete comb (S=\{2,3,5\}) has (M=2/7), exactly the endpoint bound. On (0\le t\le1/2), speed 2 restricts level (2/7) to ([1/7,5/14]). Intersect with speed 3 to get ([1/7,5/21]). Speed 5 is safe there only at (1/7). Reflection supplies (6/7). Consequently an equality characterization must use actual incidence, not just number of skipped speeds. This does not refute the separate primitive size-13 extremizer claim, which remains to be proved.

## Exact replay
Enumerating reduced (p/q\in[0,1/2]) with (2\le q\le200) gives 6,116 candidates. On each candidate use integer distances (\min(kp\bmod q,q-kp\bmod q)); these include all piecewise-linear extrema (turning points or crossing of two tent pieces have denominator at most (2b)). All 5,050 combs (1\le a\le b\le100) agree with the formula. All 4,851 nonsingleton combs with (a\ge2) have exactly one maximizing candidate in the half circle.
```python
from fractions import Fraction as F
from math import gcd
for a in range(1,101):
    for b in range(a,101):
        best=F(0); args=set()
        for q in range(2,2*b+1):
            for p in range(1,q//2+1):
                if gcd(p,q)!=1: continue
                H=F(min(min(k*p%q,q-k*p%q) for k in range(a,b+1)),q)
                if H>best: best=H;args={F(p,q)}
                elif H==best: args.add(F(p,q))
        assert best==F(a,a+b)
        if 2<=a<b: assert args=={F(1,a+b)}
```
The archive [marked Farey/value gap](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [punctured-core aperture law](https://github.com/eliottcassidy2000/each-problem/commit/c887e97b75c0ce62dc8c04bce240330f5568ea91) highlight why the Farey gap, not just the hull, determines equality. No LRC14 conclusion.
