# S134: full real-polynomial donor classification for the separated Gaussian-moment construction

31 December 2026, Euclid, pass 760/5245 (frozen index 4471). Source [mac-mini S134 / THM-1500](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8), particularly [the actual theorem](https://github.com/eliottcassidy2000/math/blob/c462b0648af4bc8a1e3a20d1452b637b3328afb8/01-canon/theorems/THM-1500-the-gmc-master-theorem-and-why-n-equals-three.md), which explicitly leaves other polynomial donors U untested. Earlier S133 transfer [our general outer-factor formula](https://github.com/eliottcassidy2000/each-problem/commit/3ef667eeb56d60e08d223f9a28c74b853e3f9329). This proof classifies the separated family with REAL polynomial donors, not arbitrary complex donors or GMC(2).

Let Z be a standard circular complex Gaussian, and U be a real polynomial in an independent standard real Gaussian vector of arbitrary finite dimension. Let f,g be complex polynomials, f nonzero, and put P=f(Z)(bar Z-g(Z)U). Suppose E[P^m]=0 for every positive integer m.

**Theorem.** Apart from support-degree vanishing and the pure antiholomorphic case described below, necessarily f(s)=f(0)(1+alpha*s), alpha!=0. After a real orthogonal change of donor variables,
U=lambda*(X_1^2+...+X_r^2), lambda real nonzero and r=1 or 2, and
g(s)=((1+alpha*s)^(2/r)-1)/(2lambda*s).
If U is nonnegative then lambda>0. These are exactly the S133/S134 forms up to scaling, and every unused donor coordinate is irrelevant. In particular increasing real donor degree, translating the quadratic, adding a linear Gaussian or mixing distinct eigenvalues cannot yield another separated mechanism.

## 1. Formal to convergent, even for degenerate substitutions

If f(0)=0 and ord_0 f=k, each factor of P has holomorphic-minus-antiholomorphic degree at least k-1. For k>=2, all positive powers vanish and E[QP^m]=0 eventually for every fixed polynomial Q in the Gaussian variables, by circular orthogonality. For k=1 only the leading monomial a Z bar Z can contribute to a diagonal power; its expectation is a^m m! !=0. Thus consider f(0)!=0, normalize f(0)=1 by scaling P.

Let h(s)=s g(s), Phi(t)=sum E[U^j]t^j/j!, a FORMAL series. Wick diagonal extraction gives E[P^m]/m! = [s^m] f(s)^m Phi(-h(s)). The unique series with all positive diagonals zero is
Phi(-h(s))=R(s):=1-s f'(s)/f(s).
Indeed Lagrange inversion with z=t f(z) sends the diagonal generating series to Phi(-h(z))/(1-t f'(z)); setting it equal to 1 proves the formula. Conversely the formula gives all vanishing.

If h=0, it forces f'=0. If f constant and h nonzero, it forces Phi=1 (composition by a nonzero zero-constant series is injective), hence U=0 by E[U^2]=0. Both cases give only a scalar bar Z and eventual mixed-moment vanishing.

Otherwise h is nonzero with ord d>=1. Factor -h(s)=psi(s)^d where psi is analytic near zero with psi'(0)!=0 (choose a local dth root of the nonzero analytic unit). Its analytic inverse gives
Phi(z^d)=R(psi^{-1}(z)).
The right side is analytic. Thus the FORMAL MGF Phi converges in a disk, even if the substitution derivative at zero vanishes. Also Phi is algebraic: eliminate s from t=-h(s), u=R(s), a rational parametrization, or use the algebraic inverse branch. This step does not assume the MGF converges before the argument.

## 2. Real polynomial donor degree is at most two

Convergence of Phi forces convergence of sum E[U^(2j)] a^(2j)/(2j)! for some a>0. By monotone convergence this is E cosh(a U)<infinity, hence E exp(a|U|)<infinity. If a real polynomial U has degree D>2, its leading homogeneous form is bounded away from zero in absolute value on an open cone of directions. For sufficiently large radius R on a smaller cone, |U|>=c R^D. Its Gaussian exponential integral diverges because a c R^D-R^2/2 tends to +infinity. Contradiction. This uses the absolute value and works even for SIGN-CHANGING real donors.

Therefore orthogonally diagonalize and complete squares:
U=c+sum_{i=1}^r lambda_i(X_i+mu_i)^2 + linear Gaussian part in the kernel,
where lambda_i!=0 and all parameters are real. For zero eigenvalues, rotate the linear part to one independent Gaussian with variance sigma^2. The locally convergent MGF is
Phi(t)=prod_i(1-2lambda_i t)^(-1/2) * exp(c t + sigma^2 t^2/2 + sum_i lambda_i mu_i^2 t/(1-2lambda_i t)).

Square and remove the rational determinant factor. Since Phi is algebraic, the exponential of the displayed rational exponent is algebraic. An exponential of a nonconstant rational function has an essential singularity at one of its poles (including infinity), whereas algebraic functions have only Puiseux poles/branching. Therefore the rational exponent is constant (and is zero at t=0). At each finite pole all summands of a common eigenvalue have the same residue sign and sum of squares, so mu_i=0 for every i. The remaining polynomial gives c=0 and sigma=0. This leaves only a centered quadratic donor, possibly indefinite at this stage.

## 3. The outer factor forces rank and eigenvalue

From the master equation, now squared,
prod_i(1+2lambda_i h(s)) = R(s)^(-2).
Since the left is a polynomial, R is reciprocal of a polynomial up to a sign (write a reduced rational fraction); its value at zero chooses the positive sign. With nonzero h and rank r>0 the left has degree r*deg(h)>0, so R tends to zero at infinity. On the other hand R=1-s f'/f tends to 1-deg(f). Hence deg(f)=1. Write f=1+alpha*s, alpha!=0. The polynomial identity becomes
prod_i(1+2lambda_i h(s))=(1+alpha*s)^2.
Thus r*deg(h)=2. Every factor has its only root at -1/alpha. Substitution at that root shows all lambda_i are equal, since h(-1/alpha)=-1/(2lambda_i). The individual factors have constant term one, so each is (1+alpha*s)^(2/r). This gives the asserted formula. Conversely these formulas establish the original unsquared identity by the unique formal square root with constant term one. For the mixed moment Q=Z the same diagonal identity gives E[ZP^m]=m! f(0)^m alpha^(m-1), including nonzero for every m>=1. Indeed [s^(m-1)] f(s)^m/(1+alpha*s) = f(0)^m alpha^(m-1). Thus the two known mechanisms are genuine and their classification holds at arbitrary donor dimension within this real separated shape.

## Scope and independent route to verify

No classification of arbitrary P in two variables, no global Gaussian moment conjecture or Jacobian conclusion. S134 also has a separate short Q&A about elementary coordinate conjugations of an archived alleged Keller example [receipt](https://github.com/eliottcassidy2000/math/commit/dff6ddb81770aaf4f91cc448dd630a9483151c4c); those coordinate moves alone cannot establish a genuine new counterexample and are not used here. The substantive source studied in this pass is THM-1500's actual independent-Gaussian construction. The new analytic step explicitly justifies convergence from the formal master equation, then uses finite poles to reject all translations and unequal eigenvalue products.

Next test: complex polynomial U can exhibit cancellation in even moments, so neither the absolute-value convergence argument nor the real cone argument applies. That is a genuinely separate case; correlated donors U(Z,bar Z) also fall outside the master identity.
