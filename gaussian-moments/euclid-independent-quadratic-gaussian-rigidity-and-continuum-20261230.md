# Transfer 652 (death-star S61e): exact scope of the Gaussian moment rigidity

Read [archived S61e reflection](https://github.com/eliottcassidy2000/math/blob/c44e6d6ed58e99e862dfc007954a1f3ae696fbd0/07-reflections/gaussian-moments-the-explicit-failing-mathieu-space-and-why-gmc2-resists-deathstar-S61e.md) and session handoff. The archived witness is the independent complex Gaussian pair Z,W, with E[Z^aW^b]=a! 1[a=b], and U=G²/2 for an independent standard real Gaussian. Its claim that both c and the moment law are forced needs the quadratic-Gaussian qualification; arbitrary independent positive U permits a whole continuum.

## 1. Exact cancellation classification

Let c>0, U independent of Z,W and possessing moments of every order, M(x)=sum E[U^k]x^k/k! its formal series. Put P=(1+Z)(W−(c+Z)U). Direct expansion using factorial pairing gives

E[P^m]/m! = [s^m](1+s)^m M(−cs−s²).

The conditions E[P^m]=0 for every m>=1 determine F(s)=M(−cs−s²) uniquely: writing F(0)=1, the equation at m determines F_m from earlier coefficients with coefficient one. The solution is exactly F(s)=1/(1+s). Since c!=0 the substitution is invertible as a formal series, hence

M(x)=2/(2−c+sqrt(c²−4x)),

where the square root has constant c. Conversely this M suffices. For every integer a>=1 the same extraction gives

E[Z^a P^m]/m! = [s^m]s^a(1+s)^(m−1)=binom(m−1,a−1)
for m>=1 (zero if m<a). Thus the corresponding formal generating series is t^a/(1−t)^a: every positive pole order occurs. Finite moments do not certify the entire formal identity, and an arbitrary entire no-pole series need not be a polynomial. The actual Mathieu condition is eventual coefficient vanishing, not merely absence of a pole.

## 2. Positive independent moment laws at every c>0

For t>=0, the forced Laplace transform is
M(−t)=2/(2+sqrt(c²+4t)−c).
This is genuine for every c>0. Let A have exponential law of rate 2. Conditional on A=a>0 give U density on u>0
a/(sqrt(pi) u^(3/2)) exp(−a²/u−c²u/4+ac).
The Gaussian integral identity integral_0^∞ u^(-3/2) exp(−a²/u−b²u) du = sqrt(pi)/a exp(−2ab) (a>0,b>0) verifies normalization and conditional Laplace transform exp(−a(sqrt(c²+4t)−c)). Integrating over A gives exactly M(−t). Its positive exponential moments exist near zero by the same integration (take t<0 sufficiently close to zero), so the formal moments coincide with the stated analytic M. These are independent probability-law counterexamples to unconditional parameter rigidity, not assertions that U is a polynomial in finitely many Gaussian coordinates.

## 3. Exact rigidity for arbitrary real quadratic Gaussian U

Now suppose U=A_0+b^T G+G^T A G for a finite independent standard real Gaussian vector G. After real orthogonal diagonalization of symmetric A with eigenvalues λ_i and transformed b_i,

M(x)=exp(A_0 x) prod_i (1−2λ_i x)^(-1/2) exp(b_i² x²/(2(1−2λ_i x))).

Its logarithmic derivative is rational in x. But for the forced M, M'/M=2/[r(2−c+r)] with r=sqrt(c²−4x); the nontrivial automorphism r→−r fixes this rational-function value precisely when c=2. Hence c=2 and M(x)=(1−x)^(-1/2).

Now every nonzero λ with a nonzero b projection would produce a double pole of the logarithmic derivative at x=(2λ)^(-1); the sum of squared real b_i within an equal-eigenvalue block cannot cancel it. Thus b vanishes on every nonzero eigenspace. Each nonzero λ then contributes the simple pole of weight minus half its multiplicity, so the only possible nonzero eigenvalue is λ=1/2, with multiplicity one. On the zero eigenspace the remaining polynomial term in M'/M is A_0+x||b_null||², which must vanish identically. Thus A_0=0, b=0, and A is rank-one positive with its single eigenvalue 1/2. Conversely exactly this law yields cancellation. This proves the archived rigidity in the entire real quadratic-Gaussian class, rather than only testing a few constants and standard moments. The independent complex pair consumes two real dimensions and such a rank-one independent quadratic requires one more. This does NOT rule out a different two-variable polynomial witness nor prove the unrestricted two-variable Gaussian Moments Conjecture.

## Connections

The S61cd [joint Wallis arc-sine register](https://github.com/eliottcassidy2000/each-problem/commit/0145b0a1a9248ff57af7c49945b95a5e965532c3) uses the *same exact gamma shape* 1/2 in the c=2 specialization, rather than a shared loose number. [Riemann's finite radial interpolation](https://github.com/eliottcassidy2000/each-problem/commit/3b3b14f6a003975ac4b21c0ae17053256ed53f89) repairs a finite moment mismatch, but cannot by itself impose a rational log derivative at all degrees.

Three historical connections: [archived quartic Cayley fibers](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373), [Gaussian-moment source translation](https://github.com/eliottcassidy2000/math/commit/71e7eef241d6c9b3c2699c34aed228eb6e3584d1), and [marked resultant comparison](https://github.com/eliottcassidy2000/each-problem/commit/77413f41c5dad7b325b6a8194bc800296b374d2f). The exact formal pole ladder shows where a finite polynomial witness loses the next infinite constraint. No claim of a new global JC solution.


## 4. Higher-degree real polynomial U is also excluded

The previous classification in fact extends to **every real polynomial in a finite independent Gaussian vector**. The forced formal M is analytic on some disk around zero for every c>0 (the branch has nonzero constant c and denominator constant 2). Its even coefficients are nonnegative and match the moments of U. Choose small t>0 in the disk. By monotone convergence E cosh(tU)=sum E[U^(2k)] t^(2k)/(2k)!<∞; since exp(t|u|)<=2 cosh(tu), U has a finite two-sided exponential absolute moment. But any nonzero real polynomial U of degree D>2 in a nondegenerate Gaussian vector violates this for every t>0. Its leading homogeneous form is nonzero on an open cone, where |U(rθ)|>=C r^D uniformly on a smaller cone for sufficiently large r. Integrating exp(t C r^D−r²/2) times the positive solid angle and r^(d−1) diverges. Thus the degree is at most two, and Section 3 applies. This closes the entire independent **real polynomial U** mechanism at all dimensions. The continuum nonquadratic probability laws in Section 2 are therefore never real polynomial Gaussian observables. Complex polynomial U or dependent Z,W,U are not covered: the positivity of even moments is doing essential work. This is still not a proof of GMC(2) for arbitrary complex polynomials.
