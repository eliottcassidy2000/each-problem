# S410 — complete classification of the one-resolvent gamma cascade
Historical [S410](https://github.com/eliottcassidy2000/math/commit/091defd04d67faff0ace3b43ef70b86ed8cfdbb2). Correct historical status: GMC(3) is already false by [Long, arXiv:2607.18186](https://arxiv.org/abs/2607.18186); [Wilson, arXiv:2607.23887](https://arxiv.org/abs/2607.23887) proves GMC(2). Long's three-dimensional quartic is exactly our alpha=1/2 case below, credited; S410 independently gives four-term cubic for alpha=1. The extension here is the classification of **every polynomial A,B and every real gamma shape alpha>0** in a stated family. The generating expressions are FORMAL series of moments; exponential integrability for complex cubic/quartic P is not assumed.

Archive roots: S143 factorial radial Smith, S155 arbitrary-gap cumulant resultant, S157 angular lift. Peer S123 independent digit tariffs and S128 Möbius feedback conductor suggest keeping the actual marked output rational root, not only the scalar vanishing.

Take standard circular complex Z,W=conj Z, independent gamma R of shape alpha and scale1, so E[Z^i W^j]=delta_ij i!, E[R^k]=(alpha)_k. Let A,B be complex polynomials and P=A(Z)W−B(Z)R.
For polynomial f(Z), integrating formally yields
  sum_m E[f(Z)P^m]t^m/m! = CT_z [ f(z) / ((1−t A(z)/z)(1+t B(z))^alpha) ].
Reason: expand W exponent j, contraction against holomorphic z factors contributes j!, canceling j! in exponential. Gamma gives binomial series. Let xi=t A(xi) be unique root in t C[[t]]. For any t-adic holomorphic g,
  CT_z g(z,t)/(1−t A(z)/z) = g(xi,t)/(1−t A'(xi)).
Formal Lagrange coefficient identity (or small-root residue g(z,t)/(z−tA(z))); the simple derivative is a unit in C[[t]]. Hence complete marked response is
  f(xi)/[(1−tA'(xi))(1+tB(xi))^alpha].
In particular nullness iff denominator identically1.

## Exact classification
If A(0)=0 then xi=0, and nullness is equivalent to A'(0)=B(0)=0: the linear factors (1−t A'(0)), (1+t B(0)) cannot multiply with positive exponent alpha to 1 unless both constant. This follows by logarithmic derivative and positive root multiplicities. Such P is strictly positive charge (unless zero) and no GMC witness.

If a=A(0)≠0, substitution t=z/A(z) is valid at z=0. The nullness equation is
    (A−zA') (A+zB)^alpha = A^(1+alpha)
as a normalized local formal power identity (equivalently divide by A and avoid branch choices). Logarithmic derivative gives
    D'/D + alpha E'/E = (1+alpha)A'/A,
D=A−zA', E=A+zB.
Any zero of D or E outside A would contribute strictly positive residue to left and zero to right. Thus every root of D lies among roots of A. If degree A=d>=2, then D has degree d, and at each root rho≠0 of A of multiplicity k its multiplicity in D is exactly k−1. All such multiplicities sum to d−#distinct roots<d, contradiction. So degree A<=1.

If A constant a, D=a and E=a+zB, forcing E constant and B=0, benign strictly negative charge. If A=a+bz with ab≠0, D=a, and E must have only the root of A with integer multiplicity 1+1/alpha. Necessarily alpha=1/v for a positive integer v, and E=A^(v+1)/a^v by E(0)=a. Conversely these satisfy the identity. Thus the ONLY nontrivial cancellation in this family (outside strict one-sided charge) is
   alpha=1/v, A=a+bz, B=[A^(v+1)/a^v−A]/z, a*b≠0.
The quotient is polynomial, with degree v. Every holomorphic marked response is exactly f(a t/(1−b t)) after scalar nullness. Any nonconstant f has a pole at t=1/b, hence infinitely many nonzero mixed moments. For f=z^k, m>=k>=1:
   E[Z^k P^m]=m! a^k b^(m−k) binom(m−1,k−1).

Gamma shape 1 corresponds to one additional complex Gaussian radius; v=1 yields the archived four-term cubic at a=b=1. Gamma shape 1/2 is T²/2 for standard independent real T; v=2 yields B=(1+z)(2+z), precisely Long's five-term quartic. For a sum of d independent squared standard Gaussians divided by2, alpha=d/2, only d=1,2 can give this nontrivial cascade. For general v>2 gamma is not realized by such a sum; no lower-dimensional Gaussian implication. This does not assert global support minimality of Long's counterexample, only complete classification within the marked ansatz.

Exact independent contraction: v=1..6, m=0..12,k=0..5, total468 controls. Scale P by v so vR has kth moment ∏_(j=0)^(k−1)(1+vj). Direct expansion in j W factors and coefficient of z^(j−k) in (v A)^j B^(m−j) verifies v^m m! binom(m−1,k−1) at a=b=1. All orders follow from formal classification, not test depth.
