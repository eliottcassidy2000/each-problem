# Weighted bridge chains: exact asymptotic transition, with arbitrary switching

Start from the [three-state weighted transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798311823413369), which proved finite-word optimality of all-1 for 1≤z≤7 and gave a counterexample at z=9. This is different from the [touching-window run polynomial](https://github.com/eliottcassidy2000/each-problem/commit/93da500acafa74c95e7d157e360c8aed95c07891): here the marked triangles are disjoint and the statistic is the minimum over all port words. We determine its exponential rate, not the finite-length optimizer in the transition region.

For every fixed z≥1 the minimum packing-polynomial value across k-block words is Θ_z(λ(z)^k), where λ=min(λ_0,λ_1) and λ_i is the Perron root for constant port i. For z≤z_*=(51+21√5)/11≈8.90522 the minimizing exponential rate is that of all-1; for z≥z_* it is that of all-0. At equality both give the same rate. **No alternating or aperiodic word beats the smaller pure growth rate.**

## Matrices and Perron crossover

Write x=(H,S,E)^T, S=E+O. From the weighted transfer the matrices are
```
M0 = [(1+z), z, z; 3, 4, 0; 1,2,0]
M1 = [(1+z), z, z; 3, 2, z; 1,1,0]
M2 = [(1+z), z, z; 3, z+1, z; 1,1,z−1].
```
The initial state is (1+z,3,1); the last output uses only H. For z≥1, M2≥M1 entrywise, so port 2 cannot improve any finite minimum. The characteristic polynomials of M0 and M1 respectively are
```
p0(t)=t³−(z+5)t²+4t−2z,
p1(t)=t[t²−(z+3)t−(3z−2)].
```
For z≥5 each Perron root is the unique root above z+3 of its respective polynomial: p0(z+3)<0 and p0′>0 in this region; p1 has just one positive root. Reducing p0 at λ_1 gives (z−4)λ_1+4−8z. If u=(8z−4)/(z−4), substitution into the quadratic factor of p1 gives −z(11z²−102z+36)/(z−4)². Thus λ_1≤λ_0 exactly for 5≤z≤z_*, and λ_0≤λ_1 exactly for z≥z_*. For 1≤z≤5 the earlier finite-word theorem applies directly.

## Two paired gauges certify all switching

For z≥5, H≥S≥E≥0 and zE≥S give an invariant cone containing the initial state. In fact H′−S′ for ports 0,1,2 is respectively (z−2)H+(z−4)S+zE, (z−2)(H+S), (z−2)H−S. Meanwhile zE′−S′ is respectively (z−3)H+(2z−4)S, (z−3)H+(z−2)S−zE, (z−3)H−S+z(z−2)E. All are nonnegative under H≥S≥E, and S′≥E′ follows from the nonnegative O registers.

Fix λ=min(λ_0,λ_1), and define positive row gauges
```
b=z/λ,  a=(λ−1−z−b)/3,
c=3a/(3+b),  d=b(1+c),
w0=(1,a,b),  w1=(1,c,d).
```
The first and third coordinates of w_i M_i−λw_i vanish. Write the second as D_i. In λI−M_i replace its first row by the linear combination with coefficients w_i and expand there. This gives D_0=−p0(λ)/(3λ), D_1=−p1(λ)/(3λ+z), which are both nonnegative. Using a−c=bc/3 and d−b=bc, the cross gauges are exactly
```
w1 M0 − λ w0 = (0, D0+2bc/3, 0),
w0 M1 − λ w1 = (0, D1−bc/3, zbc/3).
```
The apparently negative term in the second row is harmless on zE≥S. Thus F(x)=min(w0x,w1x) satisfies F(M_i x)≥λF(x) simultaneously for all ports, including port 2 by entrywise domination. On the invariant cone H≤F(x)≤C_z H. Iterating gives the universal λ^k lower bound up to a positive constant depending only on z. A constant minimizing port gives the matching upper rate by Perron–Frobenius, proving the claim. In particular the bound is uniform over all words at a given fixed z, not just over periodic schedules.

The [touching-window run polynomial](https://github.com/eliottcassidy2000/each-problem/commit/93da500acafa74c95e7d157e360c8aed95c07891) has a product at z=2 but is a different boundary grammar; no mixed touching/disjoint optimization is asserted. The [literal port-cover transfer](https://github.com/eliottcassidy2000/each-problem/commit/3e93f90f6dc93173e9ca4999aeda0efac7cdb817) and the reported 18-site search concern different scopes. This does not close the unrestricted six-pack minimum or Chan–Pak.

Three archive parallels:
- [Prescribed-zero Floquet ranges](https://github.com/eliottcassidy2000/math/commit/7bcc037757c8e756a50e0d9fdea02cc715adcbbb) use physical phase information before comparing transfer multipliers; here a pair of gauges is needed for arbitrary switching.
- [Three-gap max-plus splice transport](https://github.com/eliottcassidy2000/math/commit/15c68948b98e6543df86a0d02a0c08299e1ec679) shows the same need for one transport invariant across all compatible continuations rather than repeating a two-site bound.
- [Cap-three alternating Fibonacci hierarchy](https://github.com/eliottcassidy2000/math/commit/f623feccd2325e60b9c9616f225b5e180aca0181) separates a literal boundary-state quotient from the recurrence it induces.
