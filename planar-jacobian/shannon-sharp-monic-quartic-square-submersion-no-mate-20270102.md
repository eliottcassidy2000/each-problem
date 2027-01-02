# The monic quartic-square boundary is genuinely sharp for submersion rigidity

The preceding [monic proper-power submersion theorem](https://github.com/eliottcassidy2000/each-problem/commit/8bb42d7726ef51a029f513d24c6b3ef81421b580) covers r≥d−1, including monic quartic P only for r≥3. At the first excluded pair d=4,r=2 there is an explicit nontrivial submersion, with an exact no-Jacobian-mate proof. Thus the submersion theorem cannot simply be extended one rung.

Take
```
P(x,y)=(x+y²)²+y,
f=x+P(x,y)².
```
P is monic degree four in y. In triangular coordinates z=x+y² (Jacobian one) the cancellations give the literal normal form
```
f=z+z⁴+2z² y.
```
For z≠0, f_y=2z²≠0 in this chart. At z=0, f_z=1, so f is a polynomial submersion everywhere. It cannot be a coordinate or have a polynomial mate. Localize at z: C[z,z⁻¹,y]=C[z,z⁻¹,f], since y=(f−z−z⁴)/(2z²). The Hamiltonian derivation D_f={f,·} at fixed f is −2z²∂_z. A mate would satisfy ∂_z g=−1/(2z²), hence g=1/(2z)+H(f), with H∈C[f] because the kernel in C[z,z⁻¹,f] is exactly C[f]. The pole at z=0 cannot cancel: f vanishes there and H(f) is polynomial. Contradiction.

This also displays the missing critical-value cancellation explicitly in the original coordinates. At a root P_y=4y(x+y²)+1=0 put z=−1/(4y), so y≠0. Then P=z²+y and P_x=2z; f_x=1+4Pz=−1/(16y³), never zero. The two large critical y branches have y~±√(−x), P~±√(−x); their squared leading critical values cancel x. The remaining small branch has y~−1/(4x) and P~x². Thus two decaying derivative factors and one growing derivative factor coexist in the constant resultant, exactly the obstruction excluded in the prior degree/ramification proof. This is why keeping only absence of finite critical points is insufficient in that stratum.

More generally for any integer a≥2, f=x+( (x+y²)^a +y )² becomes z+z^(2a)+2z^a y under z=x+y². It is a submersion (f_z=1 at z=0, f_y≠0 elsewhere); localizing forces g=z^(1−a)/(2(a−1))+H(f), again an uncancellable pole. The inner P is monic of degree 2a, showing infinite boundary counterexamples below r≥d−1 to the *submersion rigidity statement*, not counterexamples to the Jacobian conjecture, since none admits a mate.

Archive connections: [S110 weighted base](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/jc2-the-single-face-base-case-proven-quasihomog-keller-is-weighted-linear-deathstar-S110.md), [valuation tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [literal rank/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The proper-power nonlinear correction can hide a dangerous one-band model behind a shear; one must retain the actual mate obstruction. No general planar proof follows.
