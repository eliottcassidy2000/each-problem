# Exact memory on the two sides of expanding odd-inverse pressure

Extends the [4/7 memory argument](https://github.com/eliottcassidy2000/each-problem/commit/5403089e624551b094f5a2689f4dc8d808139a4d), using the public [six-step upper replay](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe) and [lower replay](https://github.com/eliottcassidy2000/each-problem/commit/89adb3f1bcd7acbb4564172c75b48e7e82d53f2a). With fertile k≥2 and a positive potential on units modulo 3^d:

* The *maximum* over lifts admits TV<V at s=1/2 first at **d=11**.
* The *minimum* over lifts admits TV>V at s=49/100 first at **d=13**.

These are restrictions on the memory of a certificate, not physical impossibility below a given depth. No k=1 moves are included.

## Reproducing the three additional comparisons

Use P=10^8, Q=10^9, all k from 2 through 7 in the base sum and ten six-step updates with lifted permutation y→64y; normalize V←ceil(P Z/max Z) simultaneously, starting from P. The vector indexed by units has one extra zero dummy. The final check uses all three lifts and is independent of normalization history.

1. In the [lower code](https://github.com/eliottcassidy2000/each-problem/commit/89adb3f1bcd7acbb4564172c75b48e7e82d53f2a) put l=10, a=1, b=2 and 60 rounds. **Replace min(axis=0) by max(axis=0)** while retaining downward rounding. Then min V=7385426, sum V mod 1000000007=320568170, floor(10⁹ min Z/V)=1003488489. Thus the true maximum operator exceeds V componentwise.
2. In the [upper code](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe) put l=11, a=1, b=2 and 60 rounds. Keep the maximum and upward rounding. Min V=7011573, checksum 135701348, ceil(10⁹ max Z/V)=998706110. Use comparison 1000 Z≤999 V. Thus the true maximum operator is strictly below this V.
3. In the upper code put l=12, a=49, b=100 and 55 rounds. **Replace max(axis=0) by min(axis=0)** while retaining upward rounding. Min V=8622945, checksum 14993576, ceil(10⁹ max Z/V)=999758283. Replace the last assertion by Z<V. Thus the true minimum operator is strictly below V. The [original lower code](https://github.com/eliottcassidy2000/each-problem/commit/89adb3f1bcd7acbb4564172c75b48e7e82d53f2a) at l=13 proves the reverse sign with its own vector.

The lower code's binary search intentionally returns a strict lower approximation, even for a grid-exact value like 1/8. These are correctly directed comparisons. The charged rows of the infinite series lie between these two roundings because the initial zero and 4P respectively bound the omitted tail and every six-step update is monotone.

Both finite-depth operators are order preserving and positively homogeneous. A strict global subsolution and a weak supersolution cannot coexist: maximize the ratio of the subsolution to the supersolution and use the touching coordinate. The reversed version is identical. Shallower all-lift inequalities pull back to deeper grids by ignoring extra digits. This proves both minimal depths.

## A finite-depth analytic bound, not a rate from the average alone

Write T for the exact infinite-gap operator on 3-adic units at the mean critical exponent s₀, A_h=T^h1, m_h=min A_h, M_h=max A_h. In h steps the test uses depth h+1. Every A_h has Haar mean one, but the two extreme values remain separately relevant. The finite-depth upper and lower thresholds at depth h (infimum of strict upper exponents, supremum of strict lower exponents respectively) satisfy

    s⁺_h ≤ s₀ + ln M_h / (h ln(4/3)),
    s⁻_h ≥ s₀ + ln m_h / (h ln(4/3)).

A nonpositive lower bound is vacuous. Indeed each nominal gap ratio is ≥4/3; shifting the exponent by ε scales h-step weight by at most (4/3)^(−hε) upward in exponent and at least (4/3)^(hε) downward. If the corresponding h-step maximum is below one or minimum above one, then V=Σ_{j<h} T_s^j1, evaluated at the shifted exponent, is already a depth-h certificate: T_sV−V=T_s^h1−1. Take strict shifts approaching the stated bounds. This also shows the role of ln(M_h/m_h)/h. A Haar identity alone does not show it goes to zero.

More precisely, the limiting lower threshold equals s₀ iff ln m_h=o(h). The forward direction uses convexity control for moving back up in s: for fixed 0<a<s<s₀, log convexity at each y gives
    ln A_h(y;s) ≤ θ ln A_h(y;a) + (1−θ) ln A_h(y;s₀),    θ=(s₀−s)/(s₀−a).
A strict lower certificate at s implies A_h(y;s)≥C_s λ_s^h uniformly for some λ_s>1 by positivity. Also A_h(y;a)≤(Σ_{k≥2}(3/2^k)^a)^h. Divide by h, take the infimum, then let s increase to s₀. This gives liminf ln m_h/h≥0. The reverse direction follows from the depth bound and the Haar upper obstruction. This is a criterion rather than a numerical effective convergence rate.
