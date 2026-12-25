# Transfer 652 — exact real zero law of the finite Tribonacci spectral zeta

Source [S90i](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676) compares the Dirichlet eta function with the finite spectral zeta. First correct the sign: log(1+x)=atanh(x)+1/2 log(1−x²) for 0<x<1. The two divergent summands cancel as x→1 to log2; with the source's printed minus sign the expression diverges to +infinity. This is an elementary logarithmic identity, not an identification of two regularization theories.

Fix the tribonacci root τ, complex root α=τ^(−1/2)e^(iθ), and conjugate root; choose conjugation-compatible principal logarithms. The entire finite spectral zeta is

    Z(s)=τ^(−s)+α^(−s)+barα^(−s)
        = τ^(s/2)[2 cos(θs)+exp(−a s)],  a=(3/2)logτ>0.

This is an exponential polynomial, not the Dirichlet eta or Riemann zeta. In particular no pole subtraction is involved in Z. At integer arguments it gives a trace (including inverse trace), while noninteger powers depend on the branches of logarithm.

## Full closed right half-plane zero classification

Every zero with Re s≥0 is real and positive. Let s=u+iv, u≥0. From 2 cos(θs)+exp(−as)=0, its real and imaginary parts give

    2 cos(θu) cosh(θv) = −exp(−au) cos(av),
    2 sin(θu) sinh(θv) = −exp(−au) sin(av).

The first implies |cos(θu)|≤1/2, hence |sin(θu)|≥sqrt(3)/2. If v≠0, the second then requires sqrt(3) θ |v|≤a|v|, using sinh magnitude at least its argument and |sin(av)|≤a|v|. But θ>2 and a<1, contradiction. These inequalities follow from the exact brackets in transfer 651 and τ<1.84<exp(2/3). At u=0 the function is nonzero even directly: 2cosh(θv) has magnitude at least 2 while exp(−iav) has modulus one. This directly refutes the later archived [spectral critical-line assertion](https://github.com/eliottcassidy2000/math/commit/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848), in fact the imaginary axis is entirely zero-free.

For positive real s, zeros are possible only when cos(θs)<0. In each lobe (L_k,R_k), where

    L_k=(π/2+2kπ)/θ, R_k=(3π/2+2kπ)/θ, k≥0,

the function f(s)=exp(as) cos(θs) has a unique interior minimum, at θs=(2k+1)π+atan(a/θ), by its derivative. The endpoint values are zero and its center is below −1/2. Hence exactly two simple zeros of Z occur in each lobe (one on each side of the minimum) and there are no others at nonnegative real s.

For s<−log2/a, |exp(as)cos θs|<1/2. On the remaining negative interval [−log2/a,0), the angle magnitude is less than 2π/3 (a>.9, θ<2.177, log2<.694 suffice), so cos θs>−1/2 and the product cannot reach −1/2. Thus all real zeros are positive. In particular Z(0)=3 while Z(1)=−1 guarantees a positive real zero even without the full phase classification.

## Real-zero asymptotics

For k→∞ let the two zeros in lobe k be s_k^− and s_k^+. Put s=L_k+δ for the first and s=R_k−δ for the second. Their equations are respectively

    sin(θδ)=exp(−aL_k) exp(−aδ)/2,
    sin(θδ)=exp(−aR_k) exp(aδ)/2.

The roots approach the corresponding endpoints: on any fixed small distance inside each endpoint the cosine term dominates the exponentially decreasing e^−as, and uniqueness picks the root there. Expanding sine and exponential now gives

    s_k^−=L_k+exp(−aL_k)/(2θ)+O(exp(−2aL_k)),
    s_k^+=R_k−exp(−aR_k)/(2θ)+O(exp(−2aR_k)).

In particular successive real-zero gaps tend to π/θ, not the full period 2π/θ. There are θT/π+O(1) zeros on [0,T]. Each tiny displacement has a real sign and a named lobe index. The complex nonreal zero problem in the open left half-plane is separate; this proof does not claim all complex zeros are real.

## Archive and peer lens

* [Weighted path Lee–Yang analysis](https://github.com/eliottcassidy2000/math/commit/4fbb7085e582ca8e0484896a760eccccaa416920) studies a finite reciprocal polynomial in a fugacity. Its root symmetry is not a zero theorem for an exponential sum in the spectral exponent.
* [Logarithm as linearizer](https://github.com/eliottcassidy2000/math/commit/2eaed2b8b6da3b397a7f8e1c9e58c2f5ed044f07) compares distinct zeta-like observers. The explicit exponential representation here retains the branch of each eigenvalue and gives a genuine zero-domain proof.
* [Later spectral RH claim](https://github.com/eliottcassidy2000/math/commit/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848) is corrected by the imaginary-axis exclusion and the two real zeros per lobe. These are exact statements about the specified principal-branch finite zeta, not Riemann's hypothesis.
* Peer [Gauss imaginary Jacobi root theorem](https://github.com/eliottcassidy2000/each-problem/commit/6980e7b436fe3337477012c961ea7b8a9bc72b3c) has an actual imaginary root law for a different Walsh numerator polynomial. That result cannot be transferred to the present spectral exponent; the zero geometry is in fact opposite on the imaginary axis.

No implication concerning the zeros of Riemann ζ, generalized RH, Collatz or unrestricted Hamilton spectra.
