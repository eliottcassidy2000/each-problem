# The optimal limiting weight ratio for alternating Grundy returns

The [finite-register obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cd2056438b71440476caab0918ad032bdae0ac50) rules out a positive finite certificate at the critical rate itself. Here is an exact criterion for **approaching** that rate with a uniform prefactor. The [stationary dual for individual pairs](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef) motivates a distinct, return-time dual below.

Use u=(y+2)/9 at fertile sites y≡7 mod 9. On the 3-adic integers with normalized Haar m put l=u mod 3 in {0,1,2},

    e(u)=64u−14,     A(u)=(2·4^l u−2(4^l−1)/3)/3,
    L_t v(u)=t³ v(e(u))+t^(1+l) v(A(u)).

These are respectively D³ and RD^l with D=EE and R=OE. A positive function of K trits satisfying L_t v≤v pointwise is exactly a worst-lift certificate at rate λ=1/t: quantifying over all u in a K-trit cell takes the maximum of the three possible A lifts. Let t₀=3/4, L=L_{t₀}, a=27/64 and b_l=(48,36,27)_l/64.

## Criterion with no loss in the ratio

L is the Haar density action of a probability kernel P: choose e inverse with probability a, or the inverse of A on branch l with probability b_l/3. Indeed e is an isometry; each inverse A branch is a similarity of ratio 1/3 onto its low-trit cell. Synchronous random maps coalesce modulo 3^j after j contracting choices, giving a unique compatible stationary law. Let f_j denote its Haar density on j trits, extended constantly on each cell, f₀=1. The finite stationarity equation is

    f_{j+1}(u)=a f_{j+1}(e(u))+b_l f_j(A(u)).

Each f_j is positive by induction. Put R_j=max f_j/min f_j. It is nondecreasing by projection.

**The least possible uniform ratio max v/min v for a sequence of certificates with λ↓4/3 is exactly sup_j R_j**, allowing infinity. Equivalently, finite ratio is possible precisely when the stationary law has density bounded above and bounded away from zero. This does not assert finiteness.

Necessity, with a rate: normalize v to integral 1 and write σ=v m. The inequality gives σ≥(t/t₀)³ Pσ, so TV(σ,Pσ)≤ε=1−(t/t₀)³. At depth j the distance to stationarity is at most

    ε j/(1−a).

Indeed telescope successive kernels. Each signed difference contracts by at least the coupling estimate in the sense that its remaining TV is at most ε times the probability of fewer than j contracting draws so far. These probabilities sum to the mean waiting time j/(1−a). Every fixed projected ratio thus tends to R_j and cannot exceed the full ratio.

Sufficiency: let 0<c≤f_j≤C uniformly with C/c=sup R_j, using monotone extrema. For V=(f₀+…+f_{N−1})/N,

    LV−V = [f_N−1−a(f_N−1)∘e]/N.

This follows by summing the finite stationarity equations. Thus LV≤(1+D/N)V, D=(1+a)(C−c)/c. Because both costs are ≥1, t=t₀/(1+D/N) gives L_t V≤V. This is an actual worst-lift certificate of depth N−1, ratio ≤C/c. Uniform bounds on the cylinders and a two-sided density bound are equivalent by extension from the cylinder algebra. For any fixed pair budget, the usual prefix-free mass bound now passes to λ=4/3 with a bounded prefactor: stop upon reaching or passing the budget; overshoot ≤2, and distinct unfinished physical prefixes have distinct extensions to the stopping bank. This last implication is conditional.

## Quantitative obstruction at fixed precision

For a depth K certificate, the projection to K+1 trits is uniform on each set of three lifts. By the two TV bounds at K and K+1,

    (1/2)∫|f_{K+1}−f_K| dm ≤ ε(2K+1)/(1−a).

Integer intervals at level 12 give sup R_j ≥ R₁₂ ≥ 1562547492019/802025852603 > 1.94825. The level-12 TV detail is at least 314371906412936/(2·3^12·10^12) > .00029577. Thus any certificate of depth **at most 11** requires λ−4/3 > .00000316, since ε≤3(λ−4/3)/(4/3). This tests the return coordinate, not the single-pair coordinate.

Replay with directed rounding below. The initial upper bound is valid by max f_k ≤(48/37) max f_{k−1}; iterate the fixed-point equation inside the resulting interval. The lower bound on the TV numerator adds disjoint distances of intervals. All intermediates are safely within signed 64-bit range: the density bound through 12 is below 24, so even summing 3^12 differences at scale 10^12 would require care at that crude bound; the final sum uses Python integers.

```python
import numpy as np
Q=10**12
lo=hi=np.array([Q],dtype=np.int64)
for k in range(1,13):
 N=3**k;r=np.arange(N,dtype=np.int64);i=r%3
 a=(64*r-14)%N
 g=((2*4**i*r-2*(4**i-1)//3)//3)%(N//3)
 b=np.array([48,36,27])[i]
 v=b*lo[g];w=b*hi[g]
 l=r*0;h=l+((48*int(hi.max())+36)//37)
 for j in range(46):
  l=(27*l[a]+v)//64
  h=(27*h[a]+w+63)//64
 detail=sum(map(int,np.maximum(l-hi[r%(N//3)],0)+np.maximum(lo[r%(N//3)]-h,0)))
 print(k, l.max(),h.min(),round(l.max()/h.min(),7),int(detail),detail/(N*Q*2),l.argmax(),h.argmin(),max(h-l))
 lo=l;hi=h
```

The finite data do not decide the all-depth ratio or the forward Collatz problem.
