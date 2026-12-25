# S6640: Exact differential solvability at two reciprocal gap poles

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/planar_jacobian_moving_line_gap_factors_20261202/README.md) (base 1938, pinned).

## Transfer

Let δ²=1/g(b), g=c(b−a)^u(b−d)^v, c≠0, a≠d, u,v positive integers. The source's differential test (3) implies that with two roots the total degree u+v must be even: a polynomial primitive coefficient must have both roots as factors, hence degree>=2, and its leading degree>1 can cancel at infinity only when degree=(u+v)/2. Thus opposite parities are impossible. Make the fractional linear change t=(b−a)/(b−d). Up to a nonzero constant, δ db=t^(−u/2)(1−t)^((u+v)/2−2) dt.

If both exponents are even, M=(u+v)/2−2>=0 and the residue at t=0 is a nonzero signed binomial coefficient binom(M,u/2−1), since v>=2 guarantees the index lies in [0,M]. Hence not exact. If both are odd and u+v>=4, put t=z². The form becomes a nonzero multiple of z^(1−u)(1−z²)^M dz, a Laurent polynomial differential whose exponents are all even. It has no z^(−1) term, so integrating monomials gives a rational primitive. If u=v=1, M=−1 and the form is proportional to dz/(1−z²), which has simple poles of nonzero residue at z=±1 and fails. Therefore the exact two-pole criterion is precisely: u,v both odd, u+v>=4. For genuine generic-direction Keller collisions the independent inertia/escape theorem may rule out two finite poles altogether; this result is a differential classification of the proposed factors, not their physical realizability.
