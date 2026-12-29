# Cassidy's constant: an exact log calibration and the Hardy sampling scale

The two supplied readings, a turn of 80.03887… in tournament units and a gap near 0.00306086045, do not specify exact existing real numbers by themselves. Here is a proposed calibration, not a reconstruction:
a = 10030655661646721 / 10^16,
C = log a,
T_cal = 26149 C.
The integer is the nearest integer to the ratio of the supplied readings. The alternating Taylor series for log(1+x), truncated after ten terms, gives C = 0.003060876897778… and T_cal rounds to 80.03887. C is about 5.37 parts per million above the supplied small gap. It is transcendental: C is nonzero and exp(C)=a is algebraic, so algebraic C would contradict Hermite–Lindemann. Addition in the calibrated units gives exact multiplication of the exponentiated scales, exp(mC+nC)=a^(m+n). This neither identifies the original rho nor proves that its independently defined tournament angle is T_cal.

## Exact scale test common to circle and divisor problems
For the circle use the squared-radius parameter X and M(X)=πX. For the divisor problem use M(X)=X log X+(2γ−1)X. The conjectural discrepancy scale for each is X^(1/4+ε) (for the circle see [Hardy's formulation in the modern literature](https://doi.org/10.1112/jlms.12977)). Fix any C>0 and a>0 and put X_n=(Cn)^a. A bound N(X_n)−M(X_n)=O_ε(X_n^(1/4+ε)) at all sampled points is equivalent to the full conjectural bound if a≤4/3. This uses only monotonicity of the actual count N: between adjacent samples its error lies between the endpoint errors with additional loss at most M(X_(n+1))−M(X_n). Differencing the two main terms gives O(X^(1−1/a)) and O(X^(1−1/a)log X), respectively. The log is absorbed by arbitrary ε. The same reduction works for any fixed planar ellipse with squared-size parameter and linear area. In circle radius coordinates the critical mesh is R_n=(Cn)^(2/3).

The exponent is sharp for this interpolation method. For a>4/3, the nondecreasing integer model N(X)=floor(M(X_n)) on [X_n,X_(n+1)) matches every sample to within 1 yet misses the target just before the next sample. For the exponential mesh X_n=e^(Cn) even the main-term gap is of order X (circle) or X log X (divisor), no matter how small the fixed C is. This is a black-box obstruction for monotonicity alone, not a counterexample for either actual count. Shrinking the mesh merely makes a valid equivalent test; it does not prove the sampled discrepancy.

## What changing curvature really buys
Pull the same tangent-plane lattice into a surface of constant curvature κ by the exponential map. Inside the injectivity radius, radial distance is the tangent norm, so the radial lattice count is unchanged (distinct lattice points stay distinct). But the intrinsic disk area is
A_κ(R)=πR²−πκR⁴/12+O(κ²R⁶)
when |κ|R² is small, from integrating the spherical/hyperbolic polar Jacobian. Thus with X=R² one has
[N(R)−A_κ(R)]−[N(R)−πR²]=πκX²/12+O(κ²X³).
Setting κ=C X^(−7/4) gives a signed deterministic shift (πC/12)X^(1/4)+O_C(X^(−1/2)), exactly on the Hardy scale. Spherical and hyperbolic signs reverse the shift. This uses a varying curvature and a transported lattice; it neither describes a fixed hyperbolic group orbit nor cancels the unknown Euclidean oscillations. It locates the critical geometric normalization rather than assuming three counts share an error term.

## Archive comparisons
- [Book-crossing parity descends to the line metagraph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23900-L23908): changing a chart preserves one registered invariant but need not supply the sought optimization. Changing angular units similarly preserves the count, not a discrepancy estimate.
- [Residual-tooth route atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46380-L46388): a coarse phase read needs a physical residual budget. Here the main-term difference gives its exact threshold.
- [Named path-space versus flag-space mismatch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67520-L67532): two geometric observers can agree on the underlying carrier but disagree on the normalized result; here the area difference is computed rather than suppressed.

This is a calibration and an exact proof reduction for the classical target exponents, not a solution of either lattice-point conjecture.
