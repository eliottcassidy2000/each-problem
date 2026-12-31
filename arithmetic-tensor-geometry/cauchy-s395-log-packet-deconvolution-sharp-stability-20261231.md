# S395: exact log-packet deconvolution and a sharp inverse stability exponent

Source: [S395 q-gauge reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/hyperbola-triangle-q-gauge-s395.md), [THM-368](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-368-hyperbola-triangle-q-gauge.md). The archive distinguishes the movable half-area q-packet from the singular reciprocal counterterm. We give the exact inverse of the *positive scale-mixture* packet transform and a sharp quantitative stability law. This is not a claim about the signed counterterm or an unrestricted logarithmic constant.

## 1. Positive mixture characterization

Let q_L(x)=x/L^2 on 0<x<L, zero for x>L. Let nu be any probability measure on log scales ell=log L, with finite first moment. Form q(x)=integral q_(exp ell)(x) dnu(ell). Then q has area 1/2. Up to values at jumps, nonnegative integrable q of half-area belongs to this mixture class iff q(x)/x is nonincreasing on (0,infinity). Indeed q(x)/x is the tail of the positive measure L^-2 dmu(L), where mu is the pushforward of nu under exp. Conversely take the negative Stieltjes derivative of q(x)/x and multiply by L^2; integrability and integration by parts (or Tonelli on the tail) give total mass 2 integral q=1. Restricting scales to L<=2 retains the original finite-part gauge on [0,2].

Normalize the packet to probability density 2q(x)dx. In the log coordinate u it is the law of U=ell-E with E an independent exponential random variable of rate 2. Its convolution kernel is K(t)=2e^(2t) 1[t<0]. The log density rho is K*nu, and as distributions
[
 K'=2K-2\delta_0,\qquad \nu=\rho-\tfrac12\rho'.
]
Thus a full marked log density reconstructs the scale law exactly. At atoms this must be understood with the proper one-sided value, or distributionally. On cumulative functions F=F_nu and G=F_U, we have F=G-G'/2 almost everywhere. Merely knowing the half-area or mean log scale cannot reconstruct the mixture.

## 2. Sharp Wasserstein inverse modulus

For two such laws nu1,nu2 of finite first moment and their packet laws U1,U2, set d=W1(U1,U2). Then
[
 W_1(U_1,U_2)\le W_1(\nu_1,\nu_2)\le d+2\sqrt d.
]
The first inequality follows by coupling the same E. The inverse exponent 1/2 is optimal, even when both scale laws have support in the fixed interval [-1,0] and equal means.

Proof of upper inverse. On the line W1 is the L1 norm of the difference of cumulative functions. Write f=F1-F2 and g=G1-G2. Then f=g-g'/2, ||g||_1=d, and total variation of f is at most 2. Let phi_epsilon be the uniform probability density on [0,epsilon]. Translation of a BV function gives ||f-f*phi_epsilon||_1<=epsilon, since the mean absolute shift is epsilon/2. Also
[
 \|f*\phi_\epsilon\|_1
 \le\|g*\phi_\epsilon\|_1+\tfrac12\|g*\phi'_\epsilon\|_1
 \le d+d/\epsilon.
]
Take epsilon=sqrt d (d=0 follows by identifiability).

Sharpness construction. Divide [-1,0] into m equal cells of width h=1/m. In each cell let nu1 place mass 1/(2m) at each endpoint and nu2 mass 1/m at its center. Both have the same mean; their CDF difference f is alternately +1/(2m),-1/(2m) on the two half-cells, so W1(nu1,nu2)=1/(2m). Its primitive I(t)=integral_{-infty}^t f is a triangular pulse in every cell, compactly supported, of height 1/(4m^2). Thus ||I||_1=1/(8m^2). The packet CDF difference is g=K*f=K'*I. The variation norm of the signed measure K'=2K-2 delta_0 is 4. Therefore
[
 W_1(U_1,U_2)\le4\|I\|_1=1/(2m^2).
]
No uniform stronger inverse power d^alpha with alpha>1/2 is possible as m increases. This is a concrete loss of alternating small-cell scale information, even though the full density determines the original law uniquely.

The exact polynomial-moment read for a scale packet is integral x^s q(x)dx=E[L^s]/(s+2) when finite. Thus the packet transfer multiplies each Mellin mark by a known resolvent; the inverse W1 obstruction concerns continuum stability, not algebraic recoverability of finitely many moments.

Archive connections: [S394 positive-power two-moment rigidity](https://github.com/eliottcassidy2000/each-problem/commit/1cf6a5ac6b97a0e70a128698625cebd820c7a347) uses a different positive-mixture cone; [S393 sheet-alias correction](https://github.com/eliottcassidy2000/each-problem/commit/c4130ef7fea0aad98c94b766710e5997965bee02) shows why a projection can be correct but erase branch information; [S388 equal fragments](https://github.com/eliottcassidy2000/each-problem/commit/4fb4384a6f144b7f49a196c254e4d695afa57023) suggests the alternating short-cell construction. The q-gauge has a literal log-translation kernel and bounded smoothing, not an identification of the Collatz dynamics, prime gap distribution, or a theorem on transcendence of Cassidys constant.
