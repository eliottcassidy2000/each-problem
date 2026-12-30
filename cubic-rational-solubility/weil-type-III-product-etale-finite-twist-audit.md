# Audit of the finite Type III twist bank, including product M

2026-12-30. Supplemental classical singular cubic witness session. Source checked directly: Colliot-Thélène–Salberger, Arithmetic on some singular cubic hypersurfaces (1989), pp.535–539, equations (6.1)–(6.13), https://www.imo.universite-paris-saclay.fr/~jean-louis.colliot-thelene/CTSalberger.pdf . This audits the finite valuation bank proposed by Ramanujan (Slack 1798619443.568279); correctness requires the separately established Type I witness compiler for the descent cubic.

## 1. Literal algebra
Let E,L be cubic fields over Q, theta a primitive generator of L, and M=E tensor_Q L, a finite etale product of total rank 9 (it need not be a field). The chart is
   N_E(X)=c N_L(t-theta)!=0.
For rho in L*, the source's torsor equation is
   t-theta=rho lambda N_(M/L)(xi), lambda in Q*, xi in M*.
Then the two equations split exactly as
   N_E(Y)=c N_L(rho),
   t-theta=rho lambda N_(M/L)(xi),
where X=lambda N_(M/E)(xi) Y. The verification uses the commuting norm identity N_E(N_(M/E)xi)=N_L(N_(M/L)xi)=N_M/Q(xi), true also when M is a product; N_E(lambda)=lambda^3.

## 2. Finite twist bank from an actual existing point
Choose a finite rational prime set S containing c's numerator/denominator, all integral basis/primitive-generator denominators and discriminants of E,L, and all rational primes below Minkowski class representatives of *every field factor* of M. Then each ring O_{M_j,S} has trivial class group (invert all those primes); no class-group assumption about the tensor product as a domain is made.

Suppose an actual rational point (X,t) in the indicated open exists. It is used only to prove that the finite search bank is complete, not given to the algorithm. For a good rational p outside S, the residue extension L/Q_p is unramified and the reductions of theta's distinct roots are distinct. If v_p(t)<0, every prime of L over p sees the same negative valuation of t-theta. Divide those by a rational factor lambda_0 with p-valuations min(0,v_p(t)); the remaining fractional ideal outside S is effective. If v_p(t)>=0 and any component has positive valuation, it is at exactly one degree-one prime of L above p: a reduction root theta=t lies in F_p, and separability rules out a second factor at the same root. All other valuations are zero.

At that degree-one L prime, M tensor_L L_w is just E tensor_Q Q_p. A cubic unramified etale Q_p algebra either has a degree-one factor (splitting types 1+1+1 or 1+2) or is the unramified cubic field. In the first case its ideal norm allows every integer valuation. In the second case, v_p N_E(X) is divisible by three, while c is a p-unit and all other L valuations vanish, hence the unique positive valuation is divisible by three and lifts as an ideal norm as well.

Therefore the outside-S fractional ideal of (t-theta)/lambda_0 lifts to an actual ideal I of the product M by picking one appropriate prime in its appropriate field factor at each relevant p. Norm of an ideal of a product is the product of the component ideal norms, so no compatibility among these picks is needed. Since every S-class group is trivial, there exists xi with S-fractional ideal I componentwise. Then rho_0=(t-theta)/(lambda_0 N_(M/L)xi) is an S-unit of L. Its S-unit class modulo cubes has a representative rho_1 in a finite explicitly computed bank, using the bounded unit/class arithmetic compiler. If rho_0=rho_1 b^3, absorb the cube into xi via the scalar embedding L* -> M*, since its norm is b^3 even for product M. This proves completeness of the finite rho bank. It does not require computing t, its prime divisors, or xi from the unknown original rational point.

## 3. Recover a marked rational point from a successful candidate
Enumerate every representative rho_1 of O_{L,S}*/(O_{L,S}*)^3 (all signs and torsion included). For each:
 (a) solve N_E(Y)=c N_L(rho_1) by the already established bounded cubic field norm solver;
 (b) form the explicit cubic h_rho(xi) = [theta^2](rho_1 N_(M/L)xi) in 9 rational variables, with u=[1](...), v=-[theta](...). This coefficient polynomial is exactly the source's (6.10),(6.11). Require h=0 and v N_M(xi)!=0.

Over the algebraic closure M splits into 3x3 slots, and h=sum_{i=1}^3 alpha_i Y_i1 Y_i2 Y_i3 with every alpha_i!=0; coefficient extraction [theta^2] is the Lagrange interpolation weights and each rho_i nonzero. Hence h is geometrically integral and noncone. Its specified three conjugate singular points can be taken on the indicated plane of one column of the 3x3 slots, with every row coordinate nonzero, via a bounded linear grid over E. Their quadratic tangent forms have rank six; the source's (6.13) shows this descent cubic is Type I, or an earlier rational degeneracy, never Type II or III. Therefore the separately priced Type I witness compiler or the early rational constructors gives a bounded complete yes/no and point algorithm for h.

The forbidden polynomial v N_M(xi) is genuinely nonzero on h=0: over the algebraic closure the norm map of the split product onto the three L slots is surjective on units, so choose arbitrary u,v with v!=0, u-v theta_i!=0 for all i, then pick three nonzero entries in each row with product (u-v theta_i)/rho_i. This supplies a geometric h-zero with all marks nonzero, independent of arithmetic solubility. From an actual rational h-point use the already proved dominant polar or conjugate-secant parametrization; substitute the entire polynomial product and choose a finite nonvanishing grid above its explicit degree. A rational point in the open follows, with no separate arithmetic search for a norm-avoidance point.

Set lambda=1/v, t=u/v, X=lambda N_(M/E)(xi) Y. The original norm equation holds exactly by the commuting norm check. If desired multiply the final marking into the avoidance polynomial (after clearing denominators), or use the ambient marked escape.

## 4. Logic
If the original noncone geometrically integral cubic has any rational point, classical unirationality/marked escape can move it to the open; thus the existence-only valuation argument proves at least one finite candidate has both actual witnesses. Conversely any candidate with the two witnesses yields a rational point by the literal formula. Hence the finite scan is complete *without needing to invoke the global Hasse theorem for existence of a twist*; the theorem is relevant separately for Boolean local tests. In particular product M does not introduce an unbounded norm or ideal problem. The Type I resource proof and the early degeneracy compilers are still required for the complete all-dimension three-orbit theorem. This note audits only the binary irreducible Type III reduction and its actual nonzero marks.

If the binary C factors over Q, a rational root gives a rational seed at X=0. For more base variables the source §7 reduction uses a fixed nonzero coefficient c_0 of x_3^3, approximates at the finite places where -c_0 is not a norm, and then selects rational hyperplane ratios. Outside those places the coordinate direction with C=c_0 is a local point uniformly in the choice of ratio. For existence-only witness search, if the newly specialized binary C is reducible, use its rational factor; otherwise the irreducible reduction applies. The exact Type I/higher-base bounded approximation audit should be kept separate.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc joint prime divisibility; https://github.com/eliottcassidy2000/math/commit/cbd5de986341b4b1ee4d10ce5a583f7920df81ab trace-dual descent; https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 literal boundary subspace. No smooth-cubic-surface or IΣ1 proof follows.
