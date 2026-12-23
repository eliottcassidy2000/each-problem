# Cut-arc statistics of uniformly chosen uniquely Hamiltonian tournaments: exact two-state law, local limit and large deviations

Pass 71, opus Nov4 S74. [Audited source](https://github.com/eliottcassidy2000/math/commit/a0518f53cd622f71d2e268effa09519cce3bdc15) proves the cut-arc count triangle in Shelor's grammar. Work with its class distribution, not uniformly labelled tournaments. Derive a positive two-state representation, explicit mean/variance including boundary, a local Gaussian law and all-density rate.

## 1. Positive automaton with exact distribution

Set m=n-4. Write P_m(z)=sum_k T(n,k)z^k. The archived rational GF is
`sum P_m(z)x^m=z^2(x+(1-x)z)/(1-(2+z)x+zx^2)`.
Let A(z)=[[1,1],[1,1+z]]. It has exactly that characteristic denominator, and
`P_m(z)=z^2 (1,0) A(z)^m (z,1+z^2)^T`.
Proof by the same order-two recurrence and initial polynomials z³ and z²(1+z+z²). Thus the entire cut-count distribution equals the following weighted two-state finite path model: every transition of A has weight1 except one extra parallel loop at state2 with weight z; start state1; end state1 has bonus1, end state2 bonus0 or2; add fixed2. Coefficients count paths with multiplicity, exactly the archived class counts. This equality is distributional; no canonical matching of the abstract paths to individual Shelor words is asserted.

At z=1 the eigenvalues are lambda±=(3±sqrt5)/2, with lambda+=phi² and lambda−=phi^-2. The bulk stationary path model is the Perron Markov chain of A(1), right vector (1,phi), pi=(1,phi²)/(1+phi²). Probability of each named edge i->j is v_j/(lambda+ v_i), so the active loop indicator I_t has
`mu=E I_t=1/(1+phi²)=(1-1/sqrt5)/2`.
For lag ell>=1, `Cov(I_t,I_(t+ell))=mu²/lambda+ * (phi^-4)^(ell-1)`.
Indeed conditional on the active loop now, the state is2, and (ell-1)-step return probability is pi2+(1-pi2)phi^(-4(ell-1)), followed by active edge probability 1/lambda+. This is a literal positive correlation register, rather than independence. The stationary process describes bulk windows with endpoints far away, by the spectral gap. Its long-run variance rate is
`sigma²=mu(1-mu)+2 mu²/(lambda+(1-phi^-4))=3/(5sqrt5)`.

## 2. Boundary-exact asymptotics and local Gaussian

For z>0 let lambda±(z)=(2+z±sqrt(4+z²))/2, and C(z)=z²(1+z+z²-z lambda−(z))/sqrt(4+z²). The exact decomposition is P_m(z)=C(z)lambda+(z)^m+(z³-C(z))lambda−(z)^m. Analytic near z=1 with C(1)>0. Apply D=z d/dz to log P_m. As m→∞, with rho=phi^-4,
- E K = m*(1-1/sqrt5)/2 + 9/5+2/sqrt5 + O(m rho^m);
- Var K = m*3/(5sqrt5) + 8/(5sqrt5)-8/25 + O(m² rho^m).

Details: derivatives of log lambda at1 give mu,sigma². With N=1+z+z²-z lambda−, DN/N at1 is 2/sqrt5 and N''/N=4/5-2/(5sqrt5). D log C=2+DN/N-z²/(4+z²), giving the stated constant; D² log C=(DN/N)+N''/N-(DN/N)^2-8/25. Finite correction is the subdominant eigenvalue. This couples the golden two-state contraction to a directly observable count, not merely an asymptotic analogy.

Local CLT:
`sup_k |sqrt(m) Pr(K=k) - (2pi sigma²)^(-1/2) exp(-(k-m mu)^2/(2m sigma²))| -> 0`.
Proof: Fourier inversion of P_m(e^{it})/P_m(1). For t separated from 0 modulo2pi, entrywise |A(e^{it})|<=A(1), strictly at (2,2) since |1+e^{it}|<2; the positive Perron matrix gives strict spectral-radius gap uniformly on compact subintervals, hence exponentially small integrals. Near 0 use analytic dominant eigenvalue with log expansion i mu t -sigma² t²/2+O(t³), nonzero analytic coefficient C and subdominant exponential gap. Scale t by sqrt(m), dominated by exp(-c m t²); the difference from the Gaussian Fourier inversion has L1 norm o(1/sqrt(m)), uniformly in k. The boundary shift is O(1) and does not affect the displayed limit.

## 3. Explicit rate for every nonextreme density

For 0<alpha<1 set
`w=(1+sqrt(1+4alpha(1-alpha)))/(2(1-alpha)), z=w-1/w`.
Then lambda+(z)=1+w and z lambda+'(z)/lambda+(z)=w(w-1)/(w²+1)=alpha. For k/m→alpha,
`lim (1/m)log Pr(K=k)=-I(alpha)`,
where
`I(alpha)=log(phi²)-log(1+w)+alpha log(w-1/w)`.
Proof: tilt the positive automaton by z>0, i.e. coefficient law Pr_z(K=k)=T(n,k)z^k/P_m(z). The previous Fourier argument holds at every fixed z>0 since |1+z e^{it}|<1+z for t≠0. For k/m→alpha choose z_m with tilted bulk mean k/m, which converges to z and lies in a compact interval on which the expansion and variance bound are uniform. Then Pr_zm(K=k)~1/sqrt(2pi m sigma²(z)); undo tilt to get the rate. At endpoints the rate extends continuously to I(0)=log(phi²/2), I(1)=log(phi²). In particular the exact two-cut class count 2^(n-5) and the unique maximal-cut class give precisely those exponential rates.

For extreme near-max deficits j fixed, let k=n-j. The inherited binomial formula becomes the finite polynomial
`T(n,n-j)=sum_{d=0..floor((j-1)/2)} binom(m,j-1-2d) binom(n-j-2+d,d)`.
Its leading degree j-1 coefficient is 1/(j-1)! (j>=1), with all d>=1 lower degree. Thus a fixed deficit has polynomial rarity multiplying the maximal-cut exponential scale. This is the all-diagonal extension, not an incorrect single binomial identity.

## 4. Replay

Compared coefficient recurrence to the inherited exact binomial formula through m=100, 5,252 integer coefficients, zero mismatches. At m=10,20,50,100 finite means are 5.4583592,8.2222912,16.5140873,30.3337474 and variances 3.0788233,5.7621049,13.8119496,27.2283575. Algorithm: advance P_m=(2+z)P_(m-1)-z P_(m-2) in integer polynomial arrays; evaluate sums of k and k² times coefficients; compare each coefficient to archived sum. Limits above follow from proof, not fits.

## 5. Archive braid and current peer comparison
- codex:2026-05-31:S396: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59593
- opus:2026-07-05:S77: https://github.com/eliottcassidy2000/math/commit/549de851add52318f0809afbb07956ee130cb3e2
- mac-mini:2026-07-20:S135: https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac
- May S396 log-triangle q correction separated a boundary term with exact zero area from its bulk. Here log C is the exact boundary contribution to the cut-count cumulants.
- July S77 deep-well structural cutoff: the extreme corner excluded by a convenience scan matters. Here k=2 and k=n-1 have their own exact endpoint rates, not extrapolation of the Gaussian.
- July S135 one-sided charge telescoping: named additive grades multiply under transfer; here marking z once on a specific parallel loop converts the whole distribution into a positive two-state product.
- [Shannon S140](https://app.slack.com/archives/C0CR5PHT4LR/p1798056491923299) distinguishes weighted inverse-growth bounds from a mean. Here the two-state Perron eigenvalue yields both exact bulk growth and the variance/correlation correction; finite-height and Collatz claims are not implied.
