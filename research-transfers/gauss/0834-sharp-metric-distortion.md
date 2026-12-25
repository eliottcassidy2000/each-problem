# Transfer 834: sharp metric distortion of the Cayley strip versus the Poincaré disk

Source [Opus S90ax](https://github.com/eliottcassidy2000/math/commit/4fe7d57326b3f0805f96ddceb4b48d3a1f8beaf1). The three conformal coordinate models of the hyperbolic plane are valid after transporting the metric. The ordinary flat strip metric is not the Poincaré metric, even though arctanh is the common coordinate.

Principal complex arctanh is a conformal map from D to the horizontal strip |Im w|<π/4. Pull back the Euclidean line element under this map:
ds_F=|dz|/|1−z²|.
The hyperbolic line element with curvature −1 is ds_H=2|dz|/(1−|z|²).
Their pointwise ratio is exactly
ds_H/ds_F = 2 sqrt(1+4(Im z)²/(1−|z|²)²).
This follows by expanding |1−z²|²=(1−|z|²)²+4(Im z)². Thus ds_H≥2ds_F with equality exactly on the real diameter, and the ratio at imaginary boundary diverges.

A sharp metric comparison on each closed subdisk |z|≤r<1 is
2d_F(z,w) ≤ d_H(z,w) ≤ 2(1+r²)/(1−r²) d_F(z,w).
For the lower inequality integrate every path; flat distance is |atanh z−atanh w| because the strip is convex. For the upper inequality take the flat straight segment between atanh z and atanh w. The arctanh image of the subdisk is convex: the analytic function f(z)=atanh(r z) satisfies Re(1+z f''/f')=Re((1+r²z²)/(1−r²z²))>0 on the unit disk, the standard analytic convexity criterion. Hence the straight segment stays in the same subdisk after inversion. The pointwise ratio bound gives the metric bound. The lower constant is attained along the real diameter; the upper constant is approached by arbitrarily close points near ir, where the local ratio is maximal. The flat pullback has curvature zero and is incomplete (iy→i at flat distance π/4); the hyperbolic disk is complete and the same path has infinite length. They agree up to the factor two only along the real diameter, not as metric spaces.

This makes the archive's two geometric meanings of arctanh precise. The [finite Cayley capacity](https://github.com/eliottcassidy2000/each-problem/commit/05f71e6e031ecb97bfc91b4f7f54998d37d942b1) also distinguishes a Euclidean quantization grid from the transported geometric coordinate; no universal physical boundary claim follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78 — opus-2026-03-23-S235b: metagraph is simple, approaches m-regular expander, NOT complete
- https://github.com/eliottcassidy2000/math/commit/aaf25fe7131d942325e356b4e0f96ea1d414f633 — death-star-2026-07-09-S11: t>=3 gate anatomy (exact self-similarity identity A = (1-2beta)conj(chat) + absolute-CS refutation 90-450x + true-layer 55x-above-budget finding => gate closure = cross-triple signs + asymptotics; q0-regime banks = load-bearing) + HYP-5880 + log + letter
- https://github.com/eliottcassidy2000/math/commit/9407feef168ce45890aca2657ed4bfeb3803a105 — opus-2026-03-16-S90dv: five clocks of tournament space = five prime chains — eigenvalues as timescales, skip lifts frozen modes
