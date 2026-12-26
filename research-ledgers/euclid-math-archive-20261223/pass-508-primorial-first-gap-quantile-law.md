# Pass 508 — Exact first-gap quantiles, including noncanonical missing indices

Source: [death-star S59f / THM-1276](https://github.com/eliottcassidy2000/math/commit/9c06423dbac4c6839d60d6a5776fc02e9a50af0d), index 4219. Its large ghost scans confirm D=9,10. The prior [all-order canonical formula](https://github.com/eliottcassidy2000/each-problem/commit/e23ac2adaea5b494491f773d9ce5cb0f088f9363) and [general one-replacement gate](https://github.com/eliottcassidy2000/each-problem/commit/eac18cda7828c5660b8886623dd707210740ce87) remove the need for those scans. This transfer adds the distribution of *all* gap values, not only the slack-one tower.

## Exact chart

Fix integers i>s>=1, N=i+s, b=min{k>s:gcd(k,i)=1}, and omit i from [1,N], add Di. By the cited high-defect theorem, the strict first gap (1/(N+1),2/(2N+1)) occurs exactly for integers D>=2 with
```
b/(s+1) < D < 2b/(2s+1);
M = D/(Di+b).
```
For the primorial regime take p prime > 2(s+1), i any multiple of the product of primes <p with p not dividing i. Then b=p, because every integer 2,...,p-1 has a smaller prime divisor, and s>=1. Take i>s. Every D in the strict interval automatically exceeds 1, so replacement is genuinely above N.

Write A=2N+1, a=s+1. The position within the open gap is exactly
```
r(D) = (M-1/(N+1))/(2/(2N+1)-1/(N+1))
     = A(aD-b)/(iD+b).
```
It is strictly increasing, derivative A*b*(i+a)/(iD+b)^2. Set L=floor(b/a)+1, U=floor((2b-1)/(2s+1)). If L<=U, then the discrete uniform CDF on all strict-gap multipliers, for 0<=u<=1, is
```
F_emp(u) = clamp(floor(b*(A+u)/(a*A-u*i))-L+1, 0, U-L+1)/(U-L+1).
```
This follows by clearing the strictly positive denominator; it is a finite exact rational test.

Allowing continuous D between the endpoints gives
```
F_cont(u) = u*(N+1)*(2s+1)/(a*(2N+1)-u*i)
          = u*(2s+1)/(2s+2-u - (s+1)*(1-u)/(N+1)).
```
The interval length is b/((s+1)(2s+1)). Counting integer points incurs O(1) at each end, so empirical and continuous CDF differ uniformly by O((s+1)(2s+1)/b) when this ratio tends to zero. For fixed s with p=b tending to infinity via primes and i a primorial multiple, the uniform limiting CDF and inverse are
```
F_s(u) = (2s+1)*u/(2s+2-u)
Q_s(v) = (2s+2)*v/(2s+1+v).
```
The finite-continuous to limiting error is O(1/N) uniformly also in s: divide the denominator by 2s+2-u, whose lower bound is 2s+1. Thus even for s increasing with s^2/p -> 0 the empirical law approaches F_s uniformly, and approaches uniform [0,1] as s->infinity. For each fixed s the first gap is densely filled in normalized coordinates: choose D near the inverse of any target r, using p arbitrarily large. This is density across orders, not an interval of values at a single fixed N, and not a general LRC proof.

## Canonical s=1 and the dyadic quantiles

F_1(u)=3u/(4-u), Q_1(v)=4v/(3+v). Median 4/7, quartiles 4/13 and 4/5. Mean = integral_0^1(1-F_1(u)) du = 4-12 log(4/3). For m>=1 the dyadic upper quantile is exactly
```
Q_1(1-2^(-m))=4(2^m-1)/(2^(m+2)-1).
```
The denominator ladder 7,15,31,63,127,... is the Mersenne grid advanced by two binary places. Lower dyadic quantiles Q_1(2^-m)=4/(3*2^m+1) give 4/7,4/13,4/25,4/49,4/97,... . The identity is a projective transformation of a dyadic threshold; it is not a statement about rounding errors or model performance.

At p=19,i=510510,s=1, D=10,11,12 (not just archived D=10) give 10/5105119,11/5615629,12/6126139. At p=23,i=9699690,s=1: D=12,13,14,15, with the archived predicted 12/116396303 certified by the prior all-order theorem, without a scan of ten million speeds. The prime first-missing criterion does not require 2D-1 itself to be prime.

## Exact replay

Independent pair-sum brute scan of the 15 strict gate instances for 3<=i<=90, 1<=s<i (4,385,731 integer residue comparisons): all predicted heights exact. The maximizer of a min of distance-to-integer tents is a meeting of opposite slopes; no isolated tent apex can win for distinct positive speeds (at height 1/2 all would have to be half-integers, impossible on these boards containing 1 and 2). In the primorial bank p<=199, s<p/2, 470 nonempty interval cases, all 65 rational thresholds j/64 compared by exact BigInt cross-multiplication: 30,550 comparisons, no discrepancy. Reproduce the latter with:
```python
from fractions import Fraction as F
from math import isqrt
i=1; cases=checks=0
for p in range(2,200):
    if any(p%k==0 for k in range(2,isqrt(p)+1)): continue
    old=i; i*=p
    if old<3: continue
    for s in range(1,p//2):
        if s>=old: continue
        L=p//(s+1)+1; U=(2*p-1)//(2*s+1)
        if L>U: continue
        A=2*(old+s)+1; cases+=1
        for j in range(65):
            count=sum(64*(D*(s+1)-p)*A<=j*(D*old+p) for D in range(L,U+1))
            predicted=max(0,min(U-L+1,p*(64*A+j)//(64*(s+1)*A-j*old)-L+1))
            assert count==predicted
            checks+=1
assert (cases,checks)==(470,30550)
```

Three archive links: [Cantor Ferrers quantile transition](https://github.com/eliottcassidy2000/math/commit/3fe3525cfa7b377a67e633103be3e1ed82ea0be0) treats jumps by a separate scale; here the lattice jumps have an exact floor cutoff. [Predecessor-selected runner windows](https://github.com/eliottcassidy2000/math/commit/3d2aba0e686e21f6432383a55c7b82fe30151773) uses physical lower quantiles; our CDF describes heights across allowed multipliers, not time-mass. [Rational waiting spectrum / Fermat-Mersenne carry duality](https://github.com/eliottcassidy2000/math/commit/824fdc961d34cd8643b11b41ff3ab9b10d597b81) retains exact dyadic residues; our Mersenne grid instead arises from the Möbius quantile map. Peer comparison: [Riemann's seven-small unbounded 12-speed result](https://github.com/eliottcassidy2000/each-problem/commit/62eceb7818c1e2d1cf6300c818f00fee9f58ef48) requires literal interval geometry for additional speeds; do not use this one-replacement CDF as a physical multi-interval bound.

Scope: prescribed single-replacement class only. All-family spectrum, six-small 12-speed stratum, and unrestricted Lonely Runner remain open.
