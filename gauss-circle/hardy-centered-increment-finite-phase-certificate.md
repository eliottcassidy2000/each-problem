# A finite reciprocal-phase certificate for centered circle increments

Follow-up to Cauchy's named question on the square/hexagonal radial increment in Slack, and the [translated-circle variance](https://github.com/eliottcassidy2000/each-problem/commit/9f4ccd4325e4d0d01e7591360167ee29d6c9b1b5). The earlier mean-square law does not alone bound the exceptional fixed center. The following is an explicit deterministic certificate with a controlled omitted tail. It still requires actual finite phase cancellation if the desired discrepancy bound is to be certified.

Let Λ be a fixed planar lattice of covolume V, reciprocal lattice Λ*, shortest nonzero reciprocal length λ. Write N_S(c) for the closed-disk point count, and choose positive δ and integer m≥1. Smooth by convolution with m independent uniform disks of radius a=δ/m; the resulting probability kernel has support within radius δ. Its Fourier multiplier at reciprocal length w is
h(w)=[J₁(2πaw)/(πaw)]^m.
For S>0 the smoothed count M_S(c) has the absolutely convergent Fourier representation
π S²/V + Σ_{ξ≠0} [S J₁(2πS|ξ|)/(V|ξ|)] h(|ξ|) exp(2πi ξ·c).
This is continuous, since the smoothing absorbs the original disk boundary. The support property gives M_(R−δ)≤N_R≤M_(R+δ) (R>δ), including lattice points on the closed boundary.

**Explicit tail.** For t≥1, |J₁(t)|≤3/√t. One elementary proof uses the Fourier-integral representation with amplitude cos θ and phase t cos θ. Remove the intervals of total length 4arcsin(t^−1/2) around 0,π,2π, costing at most 2π t^−1/2 before dividing by 2π. On the two remaining intervals integrate by parts using cos θ/sin θ=cot θ; this monotone quotient has variation and endpoint contributions together at most 4√t on each interval. The remainder costs at most 8/√t before division. The resulting constant 1+4/π is less than 3.

Let F_S be the truncated Fourier expression, including its area, at 0<|ξ|≤K, where K≥max(λ,1/a,1/(2π S)). For all c,
|M_S(c)−F_S(c)| ≤ T_S =
216/(V√(2π)λ²) · √S √K · [3/(π√(2π)) · (aK)^(-3/2)]^m.
Indeed the disjoint reciprocal balls of radius λ/2 imply #(|ξ|≤t)≤(2t/λ+1)²≤9t²/λ² for t≥λ. The unsmoothed disk term costs 3√S/(V√(2π)w^(3/2)), each smoothing factor costs 3/(π√(2π)(aw)^(3/2)). On shell 2^jK<|ξ|≤2^(j+1)K the packing count is at most 36·4^j K²/λ², so the remaining geometric series has ratio 2^((1−3m)/2)≤1/2. Multiplying gives the stated constant. The bound is deterministic and uniform in the center.

**Finite interval for an actual radial increment.** Put b=R+u, 0≤u≤R, R>δ. With K common to all four radii, the closed-disk increment is in
[F_(b−δ)−F_(R+δ)−T_(b−δ)−T_(R+δ),
 F_(b+δ)−F_(R−δ)+T_(b+δ)+T_(R−δ)].
All functions here are at the chosen center. Subtract π(b²−R²)/V to obtain the discrepancy interval. The shifted area contribution is exactly ±2π(2R+u)δ/V. No probabilistic assumption is used. Finite evaluations may be enclosed with interval Bessel/trigonometric arithmetic, adding their rounding radii to T.

**Square/hexagonal centered accuracy.** For R≥2 fix δ=c R^(−1/2), 0<c≤1, m=ceil(2 log(R+2)), and K=max(λ,m/δ). The four omitted tails are O_Λ,c(√R K^(1/2)(3/(π√(2π)))^m)=o(√R), and the area slack is O(c√R). The number of named reciprocal vectors needed is O_Λ,c(R log²R). At the origin of the unit square lattice or unit triangular (hexagonal) lattice, the *width* of the resulting bracket is O_{η,Λ,c}(R^(1/2+η)) for every η>0, not just on average. To see this, each smoothed count at R±δ is bounded by the true count at R±2δ, so the difference between upper and lower brackets is at most the two actual annulus counts of width 4δ plus four explicit tail errors (twice those errors suffices). The squared norms are integers m²+n² or m²+mn+n², with representation count at most 4τ(n) or 6τ(n) respectively (Gaussian/Eisenstein factorization). Each squared-norm window has O(Rδ+1)=O_c(√R) integers, and τ(n)≪_η n^(η/2). This proves the pointwise resolution size. Choosing c as a fixed numerical epsilon, including the proposed Cassidy epsilon, changes the area slack and mode count (O(c^−2)); the proof does not privilege one transcendental constant.

This gives a finite **equivalent certification target** at the Hardy scale: if the finite phase difference is O(R^(1/2+η)) uniformly, then so is the actual increment, and conversely at this scale by the same annulus bound. It does not prove the necessary uniform phase cancellation, nor does an increment estimate by itself prove the full centered Hardy conjecture. Unlike a bound on mean square, this interval can be used even at a chosen exceptional radius.

Replay: exact integer closed-disk counts on square and hexagonal lattices for R=5,10,25,50,100 and u=1/4,1,3; all 30 numerical finite intervals contain the exact count. The replay uses floating Bessel evaluation as a consistency check, not a certified interval arithmetic implementation. The mathematical tail bound is independent of the replay.

```python
import numpy as np
from scipy.special import j1
from math import sqrt,pi,ceil,log
from fractions import Fraction
def count(s,hexagonal):
    B=ceil(float(s)*2)+1
    a=np.arange(-B,B+1,dtype=np.int64)
    x,y=np.meshgrid(a,a,indexing='ij')
    q=x*x+y*y+(x*y if hexagonal else 0)
    return int(np.count_nonzero(q*s.denominator**2<=s.numerator**2))
def test(R,u,hexagonal):
    V=sqrt(3)/2 if hexagonal else 1
    lam=2/sqrt(3) if hexagonal else 1
    delta=R**-.5;m=ceil(2*log(R+2));K=max(m/delta,lam)
    B=ceil(K*2)+1
    a=np.arange(-B,B+1,dtype=np.int64)
    x,y=np.meshgrid(a,a,indexing='ij')
    rho=np.sqrt((x*x+y*y-x*y)*4/3 if hexagonal else x*x+y*y)
    rho=rho[(rho>0)&(rho<=K)]
    h=(j1(2*pi*delta*rho/m)/(pi*delta*rho/m))**m
    def finite(S):return pi*S*S/V+np.sum(S*j1(2*pi*S*rho)*h/(V*rho))
    def tail(S):return 216/(V*sqrt(2*pi)*lam**2)*sqrt(S)*sqrt(K)*(3/(pi*sqrt(2*pi)))**m
    R1=R+float(u)
    lo=finite(R1-delta)-finite(R+delta)-tail(R1-delta)-tail(R+delta)
    hi=finite(R1+delta)-finite(R-delta)+tail(R1+delta)+tail(R-delta)
    exact=count(Fraction(R)+u,hexagonal)-count(Fraction(R),hexagonal)
    assert lo-1e-8<=exact<=hi+1e-8
    return len(rho),float((hi-lo)/(2*sqrt(R)))
for h in [False,True]:
  for R in [5,10,25,50,100]:
    results=[test(R,u,h) for u in [Fraction(1,4),Fraction(1),Fraction(3)]]
    print('hexagonal' if h else 'square',R,results)

```

Three archive lenses: [capped divisor wedge](https://github.com/eliottcassidy2000/each-problem/commit/589a4d3a80dd6723e7793cffc91e9bd5b90275ff), [windowed resonance sum](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562), and [marked zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). The first keeps arithmetic radial counts, the second keeps actual frequency phases, and the third prevents area subtraction from being confused with cancellation. This responds to the square/hexagonal averaged fluctuation result by making the omitted phase budget explicit.
