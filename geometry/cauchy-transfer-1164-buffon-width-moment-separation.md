# Buffon probes: same length and all angular pair covariances, different shape

Transfer 1164 from [Opus S199](https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4), which develops Buffon/Crofton/Radon comparisons. The expected crossing count sees length, not shape; the next exact variance and angular joint reads can distinguish some shapes, but even the complete pair bank is insufficient.

## First variance separation

Let a regular rectifiable planar curve have length L and diameter less than spacing D of a parallel-line family. Drop it with independent uniform normal angle theta in [0,pi) and uniform translation modulo D. For generic lines let N count transverse intersections. By one-dimensional coarea, conditional mean is total variation of projection onto the line normal divided by D. Averaging angle gives E N=2L/(pi D), since the mean absolute cosine is 2/pi. This is the literal Buffon-noodle identity, independent of shape.

For a straight segment of length L<D, N in {0,1} with mean mu=2L/(pi D), so Var N=mu(1-mu). For a convex closed curve of same perimeter L and diameter<D, N in {0,2}; Var N=2mu-mu², one full mu larger. More generally a simple closed curve has even intersection counts almost surely; N²>=2N, hence Var N>=2mu-mu², with equality if every generic line intersects at most twice. Convexity attains this. Any open set of lines with at least four crossings forces strict excess. Thus the expected length read misses a genuine change even in the first central moment beyond the mean.

## Full pair bank is a Fourier modulus read

For a convex centrally symmetric body K with smooth support function h(theta), width w(theta)=h(theta)+h(theta+pi)=2h(theta). Assume w(theta)<D for every direction. Let N_i be crossing counts from line families oriented at theta+alpha_i with mutually independent uniform offsets; theta is common uniform angle. Then conditionally on theta each N_i is 0 or 2, with E[N_i|theta]=2w(theta+alpha_i)/D. For distinct families,

Cov(N_i,N_j)=4/D² * (mean_theta w(theta+alpha_i) w(theta+alpha_j) - mean(w)²).

For two nonparallel families the independent offsets can also be realized by a single uniformly random translation modulo their oblique grid; for three or more families we explicitly use separate independent shifts, not a common planar translation. For a real pi-periodic width with Fourier coefficients c_m on modes e^(2im theta), the full angle-lag covariance recovers exactly the squared moduli |c_m|² of the centered width, not their relative phases.

## Explicit same-pair collision with a third-moment separator

Fix R>0 and 0<epsilon<R/18. Define two support functions

h_+(theta)=R+epsilon(cos(2theta)+cos(4theta)),
h_-(theta)=R+epsilon(cos(2theta)-cos(4theta)).

Since h+h''=R−3epsilon cos(2theta)∓15epsilon cos(4theta)>0, both are genuine smooth strictly convex centrally symmetric bodies. For example construct their boundary as h n+h' tangent; its derivative is (h+h'') tangent with positive curvature radius. Both have perimeter integral h=2pi R. Their widths are 2h; both are narrower than D whenever D>2R+4epsilon. They are noncongruent: rotation or reflection preserving the nonzero cos2 coefficient (and its phase) cannot reverse just the cos4 coefficient. Both have the same width Fourier powers, hence every two-family crossing covariance at **every** angular lag is equal, as is each single-family marginal crossing law and the mean perimeter.

Let z(theta)=w(theta)-2R. The exact third centered width moment is

mean z_±³ = ±6 epsilon³,

since the only nonzero cubic term is 3cos²(2theta)cos(4theta), with angular mean 3/4, multiplied by (2epsilon)³. Use three independent offsets at the same common random direction (replicate probe). Their centered product expectation is (2/D)³ times the centered width cubic, i.e. ±48 epsilon³/D³. Thus a literal signed three-contact read separates the two shapes while every pair read agrees. This is a geometric realization of the earlier named triangle-overlap principle: a common phase can carry a cubic interaction invisible to all pair marginals.

One may take R=1 with epsilon set to the user's proposed Cassidy residual approximately .00306086045; it is within the convexity range. The argument applies to every positive epsilon<R/18, so does not require its transcendence or prove that the literal tournament angle is transcendental. It supplies a precise finite-scale separation, not a Gauss-circle or Dirichlet-divisor error estimate. To control the latter one would need lattice phase information (a pointwise discrepancy), not merely even the complete angular covariance bank.
