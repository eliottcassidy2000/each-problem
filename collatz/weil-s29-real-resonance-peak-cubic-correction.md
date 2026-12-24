# Opus 2026-10-13 S29: exact local resonance peak through next order

Chronological index 4806. [Corrected S29 and MISTAKE-601](https://github.com/eliottcassidy2000/math/commit/c440c1cb4d0417fa0aad17b072dbf454228523b2) reports local resolvent height asymptotic, near-return circle pole and the corrected model limitations. [S26 inverse radius](https://github.com/eliottcassidy2000/each-problem/commit/537ec41974313b1422b2f47a96c8eb01178a79e1) gave the actual model Taylor disk. This result sharpens the local real-frequency peak location and height independent of numerical window optimization.

Let theta=log2 3, a=2−theta, b=theta−1, t=2pi theta_f. Near a character-matched near-return, the scalar resolvent on the imaginary axis is
R(u)=[1−(e^(−iu)+e^(i(t+bu)))/2]^-1.
Set q=t/a, c=theta/a, v=(t−a u)/2, d=q−c v. Then the denominator squared is exactly
F(v,q)=(1−cos d)^2+2 cos d(1−cos v).
In a sufficiently small fixed real neighborhood of u=0 as t→0, the unique maximizing u is analytic in t (excluding zero itself where there is a pole), and

v*=c q³/2+O(q⁵),
u*= t/a−theta t³/a⁵+O(t⁵),
max |R|=2/q² + (1/6+c²) + O(q²).

Proof: F is nonnegative, even under simultaneous sign reversal. At q=v=0, F_v=0 and F_vv=2. The analytic implicit-function theorem gives a unique local minimizer v(q), odd by symmetry. Boundary outside a small fixed neighborhood has positive F at q=0, so this is the local peak on any sufficiently small fixed closed frequency interval. Differentiate F/2:
F_v/2 = c sin(d)(cos(d)−cos(v))+cos(d)sin(v).
Near v=0 it has leading term −c q³/2+v, giving the stated cubic. Substitute v* into F: F(0,q)=q⁴/4−q⁶/24+O(q⁸); the shift decreases it by c² q⁶/4+O(q⁸). Thus F(v*,q)=q⁴/4−(1/24+c²/4)q⁶+O(q⁸), and reciprocal square root gives the peak height formula. Odd/even symmetry controls the remainder order.

Notably the cubic term of the real maximizing frequency **exactly equals the imaginary part of the complex model root** from S26: Im w(it)=t/a−(2−a)t³/a⁵+O(t⁵), and 2−a=theta. Hence the local peak frequency and complex pole projection agree through cubic order, with at most fifth-order difference, while the peak height has the explicit positive additive correction 1/6+(theta/a)²≈14.7502184. This is stronger than a linear shift or an O(defect) precision claim.

Numerical illustration (not proof): defects .001, .0005, .00025, .0001 give max|R|−2/q²≈14.71467,14.74130,14.74799,14.74986; converging to the exact additive correction. The result is local, not a bound on the global supremum over arbitrarily large winding frequencies, or on actual stopping-time parity amplitudes. [Peer cubic tilt](https://github.com/eliottcassidy2000/each-problem/commit/6b71c12ad87612b7ad969132a723fd32e0d8b516) is a related distinction: a scalar quadratic read can miss a higher interaction; here analytic minimization can recover that interaction explicitly.
