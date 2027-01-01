# Exact pair-line cotangent and Plancherel register (rotation S24)

Source: [actual June 19 S24](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430), HYP-2636. Its pair-line harmonic-sum route can be completed exactly for the full signed block, without a height cutoff. The core still requires a separate bound; this is not unrestricted LRC.

For p>=2, unit residue labels 1<=u,v<p (nonzero suffices), speeds A,B>0, put g=gcd(A,B), a=A/g,b=B/g. Define
P_s(u,v)=sum_{x≡u,y≡v mod p, Ax+By=-s} 1/(xy).
This is absolutely convergent on each individual line. It is zero if g does not divide s or, for c=-s/g, c != au+bv mod p. Conversely the latter two congruences suffice: x=u+pk, y=v+pl reduces to a k+b l=(c-au-bv)/p. Choose any one solution X,Y; all marked solutions are x=X+pb k,y=Y-pa k. Neither has a zero coordinate.

## Exact cotangent channel

For c!=0 the source's partial fraction is 1/(xy)=(b/x+a/y)/c. The symmetric principal-value cotangent expansion yields
P_s = pi/(p c) [cot(pi X/(pb))+cot(pi Y/(pa))].
The two principal values combine to the absolutely convergent original sum. Equivalently the bracket is
sin(pi c/(pab))/(sin(pi X/(pb))sin(pi Y/(pa))).
For c=0 one instead gets
P_0 = -pi²/(p²ab) csc²(pi X/(pb)).
The nonzero numerator c P_s is periodic in c with period pab, since replacing Y by Y+pa preserves the marked solution and both cotangents. This is an exact physical-channel identity, not the finite residue coimage approximation. Numerical comparison of the closed expression with symmetric k=-200,...,200 on 25,330 admissible channels (p=3,5,7,11; coprime a,b<=5; |c|<=35) gave maximum omitted-tail error <0.00111. The analytic proof does not depend on these numerical checks.

## Exact speed-independent squared energy

Let F_u(t)=sum_{x≡u mod p} e^(2 pi i x t)/x in L² on the circle. On t=(j+r)/p, 0<r<1, it is exactly constant:
F_u(t) = M_u exp(pi i u/p) exp(2 pi i j u/p),  M_u=pi/(p sin(pi u/p)).
To check this directly, integrate the piecewise constant expression on the p subintervals against e^(-2 pi i x t). The geometric sum vanishes unless x≡u, and in that case the integral is 1/x. Thus its modulus is constant M_u a.e. The Fourier coefficient of F_u(At)F_v(Bt) at frequency -s is P_s(u,v): the product identity follows by L² approximation and Cauchy-Schwarz on each convolution line. In particular Plancherel gives
sum_s |P_s(u,v)|² = M_u² M_v²,
independently of both physical speeds. Summing all the marked bins,
sum_s ||P_s||_F² = [pi²(p²-1)/(3p²)]².
For p=7 the square root is 16pi²/49. (The elementary identity sum_{u=1}^{p-1} csc²(pi u/p)=(p²-1)/3 follows by expanding the derivative of the cotangent multiplication identity at zero.)

Therefore the source's full channel Cauchy envelope is at most (16pi²/49)(sum_s ||Core_s||_F²)^(1/2) at p=7. Global pair energy alone cannot shrink with increasing speeds: energy must move away from the marked core channels instead.

## A uniform no-short-relation estimate on the marked channels

Let J be ANY set of channels s (in particular the finite window used by a truncated four-core). Assume there is no solution of Ax+By=-s with both |x|,|y|<=H, for s in J and the given residues. Take Fejér truncations F_u^[H] having coefficients (1-|x|/(H+1))_+/x, so the product of their lifted functions has zero Fourier coefficients at all frequencies -s in J. Since Fejér is positive convolution of integral one, ||F_u^[H]||∞<=M_u. Also
||F_u-F_u^[H]||₂² <= 2H/(H+1)^2 + 2/H <=4/H
by bounding the omitted reciprocal-square tail and counting the inside terms (even without restricting to one residue). Thus
(sum_{s in J}|P_s(u,v)|²)^(1/2) <= 2(M_u+M_v)/sqrt(H),
by Plancherel and the product telescoping identity, invariant under speed dilation. In particular the bound is uniform in both A,B and the number of channels, not a per-channel loss.

This decouples a finite short-relation sieve from the analytic residual. If the marked core lies in J and the short bank is empty across all residue pairs, the corresponding Frobenius residual norm is at most 2 sqrt(sum_{u,v}(M_u+M_v)^2)/sqrt(H), and Cauchy bounds the actual signed transfer against its core norm. If some marked short relations survive, they must be retained rather than silently deleted; or subtract the known Fejér short-block coefficients and use the same error bound. No equidistribution of unmarked physical lifts is assumed. The exact constant-energy law establishes why an unlocalized speed-only norm cannot prove the conjecture.
