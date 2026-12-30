# A single inverse depth, a sharp moment budget and a high-floor speedup

Use the positive shortcut T(2u)=u, T(2u+1)=3u+2. This is a finite detector for contained extra cycles. It is **not** a faster way to check a box than iterating forward, and neither rules out such cycles nor handles escape.

Inputs: the inverse-word coding and distinct-visit idea in Plasma [L14193, §§1–3](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14193_two_inverse_tests_for_extra_cycles/_proof.md), its [L13889 bound](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g0_cycles/L13889_distinct_odd_product/_index.md) for distinct odd departures, and below the elementary part of [L14150](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L14150_occupation_of_distinct_orbit_segments/_proof.md). We take those source bounds as inputs, not as independently formalized results.

### 1. No time averaging

For B≥3 an integer and 3≤y≤B take only t=8B. For every positive x with T^t x=y, j odd departures, let

    D=x·3^j/(2^t y)=product_{odd departures u} 3u/(3u+1),  Z=1−D.
    μ=Σ_x (1/x) δ_Z .

Thus the input is a histogram on **one** level of the inverse tree with its actual integer targets. It can be enumerated by the ternary congruence of L14193. No source cutoff, first-visit test, lap labels, or geometric discount. In particular the weight is 1/x, **not** D/x.

* Total mass is ≤1+ln(2^t B)<8B, since each step at least halves and each x appears once.
* Off cycles, all visited sites are distinct and none is one. Thus D>20/29 by L13889, so Z<9/29.
* For y on a cycle contained in [3,B], choose its unique cyclic predecessor x at time t. With least period P and K odd sites, P≤B and P/K≤log₂(16/5)<7/4 by the lap product (odd sites ≥5). The complete laps alone give j>(4/7)(t−P)≥4B odd departures, using the strict ratio or counting the exact laps. Each contributes at least 1/(4B) to −ln D. Hence Z>1−exp(−1)>5/8, with mass at least 1/B.

For absolute clarity, the test is one-sided on cycles crossing the upper box boundary.

### 2. Exact minimax degree in the relaxed data problem

More generally distinguish two classes of positive measures on [0,1] with mass at most M using moments 0 through d. The null has support in [0,a]. The alternative has at least m mass in [b,1], 0<a<b≤1 and 0<m≤M. For d≥1 the moment vectors are disjoint **if and only if**

    m · (1+T_d(2b/a−1))/2 > M,

where T_d is the Chebyshev polynomial. For sufficiency integrate P(z)=(1+T_d(2z/a−1))/2. It belongs to [0,1] on the null support and is nonnegative increasing from 1 above a, so the threshold is M.

For necessity interpolate evaluation at b from nodes z_i=a(1+cos(iπ/d))/2, i=0,…,d. The Lagrange coefficients w_i have signs (−1)^i by counting negative denominator factors. Their sum is 1 and their sign-weighted sum is T_d(2b/a−1) by interpolation. Put mass m w_i at each positive-coefficient node on the null side, and mass m|w_i| at each negative-coefficient node **plus m at b** on the alternative side. The two measures have identical moments through d and both total m(1+T_d(2b/a−1))/2. This proves necessity even against nonlinear postprocessing of the moments. For d=0 a common mass alone never separates the classes. No claim that these interpolating measures arise from integer orbits.

In §1 take a=9/29, b=5/8, M=8B, m=1/B. Thus the sharp relaxed test reads

    1+T_d(109/36) > 16B².

In particular d=ceil(log₂ B)+2 suffices: for u=109/36>3, T_d(u)>5^d/2, and for l=ceil(log₂ B)≥2, 25·(5/4)^l>32. Only rational powers and sums are needed for the integral. The point of the higher moment is to amplify one guaranteed heavy atom, not to estimate the undiscounted first moment.

### 3. Shorter horizons on a high floor

Restrict now to inverse paths entirely ≥X, where 3≤X≤B; do not impose any upper cutoff on their intermediate heights. Suppose every distinct shortcut segment has at most F(v) sites up to v, and take a rational h≤1/8 satisfying

    (1/3) ∫_X^∞ F(v) dv/v² ≤ h,     F(B) ≤ B h.

For t=ceil(32Bh), the same test works with a=h and b=2h. Off cycles, layer cake bounds −ln D by the integral on the left, hence Z≤h. For any cycle wholly in [X,B], P≤F(B). Full laps cover at least t−P≥31Bh steps, hence −ln D≥31h/7>4h, which gives Z>2h by 1−exp(−u)≥u/(1+u). The mass bounds still hold because t≤8B. The sharp degree test now uses T_d(3) with the same sufficient d.

For example [L14150] gives F(v)=10v^θ, θ=H₂(log₃ 2). One can round 10X^(θ−1)/(3(1−θ)) upwards to a dyadic rational within a factor of two: the second inequality follows since 3(1−θ)<1. For sufficiently large X this gives t=O(B X^(θ−1)). Using the [archive's unrestricted symmetric ballot improvement](https://github.com/eliottcassidy2000/math/commit/bf749a4c0afcf79fddb96a7031ff632a172c42d5) in the same integral and increasing the constant for F(B) gives O(B X^(θ−1)/log^(3/2) X). In a fixed-ratio shell this is sublinear in B. This latter substitution requires the uniform finite-segment version, not just a bound on one infinite divergent orbit.

### 4. Application to a first compensated heptagon crossing

Retain exactly [the shadow and first-crossing hypotheses](https://github.com/eliottcassidy2000/each-problem/commit/78e42f6c33991f78e48a1621672c16d9b5a0c9ae) with x>3, inverse odd sites z₀,…,zᵣ and slope A. The [two-shore telescope](https://github.com/eliottcassidy2000/each-problem/commit/c511f05b26997b7a4a3d8bdde254cf589c7daaf9) budgets a finite number of distinct sites. For an arbitrarily long shortest route one has the **additional** bound

    ln A < ln(x/(x−3)) + ln(2x/(2x−1)) + (1/3) ∫_x^∞ F(v) dv/v².

Indeed z₁,…,zᵣ₋₁ in reverse order are distinct odd sites of one forward shortcut segment staying ≥x. A repeated even intermediate site would give a repeated next odd site, so take the segment from zᵣ₋₁ through z₁. The final odd inversion contributes at most ln(2x/(2x−1)); the initial ln(x/(x−3)) is the shadow allowance. Empty internal lists cost zero. This proves uniform convergence of the possible positive log surplus to zero, independently of r. Moreover from zᵣ>A(x−3)exp(−Σ ln(1+1/(3zᵢ))) one gets, for A≥1,

    0 < x−zᵣ ≤ 3 + x/(2x−1) + (x/3) ∫_x^∞ F(v) dv/v².

Thus both the slope and the *physical smaller landing* are confined. These estimates alone leave near-unit resonances and A<1 open. The distinction is that an abstract list of distinct residues need not be part of one orbit.
