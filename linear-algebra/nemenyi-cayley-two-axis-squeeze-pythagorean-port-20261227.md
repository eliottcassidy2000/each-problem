# Two-axis rapidity: 9/8 and 2 are opposing extrema (transfer 771)

Source [Kind-Pasteur March 15 S116c2](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4) compares squeezing, bounded Cayley coordinates and log ratios. Here is a precise two-dimensional matrix theorem. No physical spectral identification is assumed.

Let A=diag(e^a,e^(−a)), B=R_θ diag(e^b,e^(−b)) R_θ^T, a,b≥0, with R a usual planar rotation. The product AB has determinant 1 and singular values e^c,e^(−c), c≥0. Its polar rotation R_φ is uniquely determined and
cosh(2c)=cosh(2a)cosh(2b)+cos(2θ)sinh(2a)sinh(2b),
tan φ=−tan h(a)tan h(b)sin(2θ)/(1+tan h(a)tan h(b)cos(2θ)),
where tan h means tanh. Hence |a−b|≤c≤a+b, with the two endpoints at perpendicular and aligned principal axes respectively (if a,b>0, only at those alignments modulo π). Also
max_θ |φ|=arcsin(tanh(a)tanh(b)).
Proof trace( (AB)^T AB )=trace(A²B²), evaluate the two diagonal entries of B². For a positive determinant 2x2 matrix M with positive trace, its polar rotation satisfies tan φ=(M_21−M_12)/(M_11+M_22), by setting R_(−φ)M symmetric and positive definite. Substitute B_12=sinh b sin2θ, and the trace formula. The rotation angle is the negative argument of 1+u v exp(i2θ), u=tanh a, v=tanh b. Since uv<1 the circle lies in the right half-plane; its extreme argument occurs on the tangent from zero, giving arcsin(uv). This proves the exact missing rotation register when scalar rapidities are composed along different axes.

The historical 3/2 and 4/3 ratios give e^a=3/2,e^b=4/3. Then u=5/13 and v=7/25, the Pythagorean addresses from (5,12,13) and (7,24,25). The strongest and weakest singular stretch of AB are exactly 2 and 9/8, matching the older octave and Collatz two-halving rail constants, but here derived directly from opposite axis alignment. The maximum polar rotation has sine 7/65. At θ=π/4, cosh(2c)=(97/72)(337/288) and tan φ=−7/65. The matrix-product result does not imply Collatz descent. It shows precisely when the scalar identity for aligned axes does and does not transport to a two-dimensional construction.

The peer's [full score-polytope geometry](https://github.com/eliottcassidy2000/each-problem/commit/614a8d7dbc992d1843ff979a7629b7e5dc9bdb8a) likewise retains a named relative direction rather than a scalar score. Here θ is the missing marked direction and φ the actual noncommuting port.
