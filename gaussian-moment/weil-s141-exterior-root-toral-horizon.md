# S141 — a finite toral nullcone read horizon from exterior-root products

Historical source [S141 THM-1610](https://github.com/eliottcassidy2000/math/commit/80984c0c742a78b3ea272f08a9a7ac58153e3bad). The classical all-powers toral theorem is due to [Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf). [Erman–Smith–Várilly-Alvarado, Laurent polynomials and Eulerian numbers](https://arxiv.org/abs/0908.2609) states the much sharper Sturmfels conjecture that M+N moments suffice, normalized by the two nonzero endpoint coefficients. The following elementary binomial bound is independently derived, not claimed to solve that sharper conjecture.

## 1. Explicit finite witness for arbitrary complex Laurent coefficients
Let Lambda(u)=u^(-M)R(u), M,N>=1, deg R=M+N=d, R(0)=r0!=0 and r_d!=0. Then
**CT Lambda^m !=0 for at least one 1<=m<=binom(M+N,M).**
This gives a uniform finite nullcone test; no transcendence or arithmetic specialization needed.

Proof. For t near zero, u^M=t R(u) has M small roots alpha_i of t-adic order 1/M and N large roots beta_j of order -1/N. These valuations follow directly from Newton polygon or rescaling u=t^(1/M)v and u=t^(-1/N)v; the leading polynomials have simple nonzero roots. Work in convergent Puiseux series near zero, write Pi(t)=prod alpha_i, with Pi(t)~c t, c=(-1)^(M+1)r0. Factor on the unit-circle annulus:
1-t Lambda(u) = A(t) prod_i(1-alpha_i/u) prod_j(1-u/beta_j).
The product of all roots is (-1)^d r0/r_d, so A(t) Pi(t)=c t. All nonconstant logarithmic series of individual inside/outside factors have zero constant term. Taking the constant term of the analytic log at t=0 (all logs near zero) yields
log(Pi(t)/(c t)) = sum_(m>=1) CT(Lambda^m)t^m/m.
Thus if the first nonzero constant term occurs at m, Pi−ct has valuation m+1. If all vanish, Pi=ct identically.

Now let z_1,...,z_d be all roots and form the exterior multiplicative characteristic polynomial
G(t,y)=prod_(I subset [d],|I|=M) (y-prod_(i in I) z_i(t)), degree D=binom(d,M) in y.
Its coefficients are symmetric polynomials in the roots and therefore polynomials in the elementary symmetric functions. The normalized root equation has coefficients constant in t except for one term proportional to 1/t. Consequently G(t,ct) lies in C[t,t^-1] with highest t-degree at most D. In fact all z_i stay bounded as t→infty (normalized polynomial coefficients bounded), and G(t,ct)~c^D t^D. Hence it is NOT identically zero. In particular Pi(t)−ct is not identically zero, so some CT is nonzero.

At t=0 only the selection of ALL M small roots has product of valuation 1; every other selection has valuation strictly less than one. For every other factor ct−prod z_i, valuation is therefore the valuation of the root product. The sum of valuations of all subset products is binom(d−1,M−1) times the sum of valuations of all roots, which is zero since the total root product is a nonzero constant. Excluding the all-small-root selection leaves valuation sum -1. Hence ord_0 G(t,ct)=(m+1)−1=m. Since G(t,ct) is a Laurent polynomial of degree exactly D, m<=D. Moreover G(t,ct) is actually a polynomial (all negative and constant terms vanish) and its smallest degree is EXACTLY the first nonzero constant-term read. This is a directly computable polynomial certificate.

This proof also gives the univariate toral nullcone theorem itself, crediting the classical result, independently of the historical coefficient ladder. The binomial D is the dimension of the Mth exterior power of the d×d companion matrix; G is its ordinary characteristic polynomial. At M=1 or N=1, D=d, and the bound is sharp (Lambda=u^N+u^(-1), or reciprocal). At M=N=2, the sharper d=4 bound is direct: normalize r0=1, r4!=0, first read r2=0, second gives r4=−r1 r3, third gives r3=r1³, and fourth equals −12 r1^8 !=0. This last expression follows by scaling the variable to reduce to R=1+u+u³−u⁴, whose first four diagonal coefficients are 0,0,0,−12. This case illustrates why the exterior bound is not generally sharp.

For the Gaussian lower-face method of [S134](https://github.com/eliottcassidy2000/each-problem/commit/dcb7c50aaea49af6f07f4b222366e16f76306f51), if the face weights range from −M to N and diagonal height denominator B, applying the theorem to Lambda^B supplies a nonzero face read CT Lambda^q for q=B n with n<=binom(B(M+N),BM). Then the all-depth p-adic certificate applies at almost every prime to this explicitly bounded index q. This is a bound for the exposed face, not a universal bound for the first actual Gaussian moment independent of coefficients.

## 2. Repair the historical Gevrey normalization
For polynomial p of degree D>=1 and a rotated ray v=r exp(i phi), |phi|<pi/2, assume t ranges in a closed interior subsector satisfying Re(t a_D exp(i D phi))<=−epsilon|t|. Along this ray, for small |t|, Re(tp(v)) is bounded above uniformly in r (the real part of the leading negative degree dominates lower degrees). Thus the integral of exp(tp(v)−v) has Taylor remainder bounded after K−1 terms by
C |t|^K/K! integral_0^infty (A(r+C0)^D)^K exp(−r cos phi) dr
<= C1 A1^K (DK)!/K! |t|^K
<= C1 (A1 D^D)^K (K!)^(D−1)|t|^K.
Here constants depend on phi, polynomial and subsector; use |p(v)|<=A(r+C0)^D, shift and gamma integral. Polynomial moment coefficients are unchanged by contour rotation as the connecting arcs vanish for each polynomial times exp(−v). The complex exponential Taylor remainder bound comes from its exact integral form with exp(max(0,Re(tp(v)))). Therefore it is Gevrey order D−1 in t, not D: the historical note had accidentally used raw moments rather than their divided-by-m! coefficients. For D=1 it is ordinary analyticity. On coherent overlapping decay sectors this supports a local Borel analysis, but we do not claim that every ray glues on a single plane domain. Moreover holomorphic complex moments do NOT in general determine the underlying positive measure on C (uniform circle has all positive algebraic moments zero), so the old F=1⇒pushforward delta argument needs extra special structure. The radial p nonvanishing is already established rigorously by [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875).

## 3. Archive and peer crosswalk
- The historical S141 coefficient ladder stalls on nonlinear unknowns, while the S137-reported Wiener-Hopf small-root product tracks the right observable. The exterior characteristic polynomial compresses all branches into one finite degree bound without asserting an unproved linear-peeling pattern.
- S138 Vieta arithmetic reads symmetric polynomials as coefficients. Here Vieta proves that G(t,ct) is Laurent-polynomial even while each root is Puiseux; the finite witness comes from its bounded degree, not each branch being rational.
- [S140 sharp six-read gate](https://github.com/eliottcassidy2000/each-problem/commit/6754f715fe747c0196455a997d4eb0cab20fd5ff) shows that a branch with q=0 can require an extra last reading; the exterior bound handles all toral branches at once but pays a larger combinatorial budget.
- Peer [S225 graft observation Smith](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/archive-s225-graft-observation-smith.md) distinguishes an invertible update from an insufficient scalar observer. The full exterior determinant supplies precisely the otherwise missing branch budget here; this is not an identity with the tournament graft's Smith factors.

A finite toral read horizon and a marked lower-face witness do not transfer automatically to consecutive primes. The iterated absolute-value differences lack a demonstrated Laurent polynomial carrier of fixed support and the required signed prime-run estimates remain open.
