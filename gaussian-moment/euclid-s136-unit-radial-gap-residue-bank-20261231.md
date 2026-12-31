# S136: Gaussian two-sided Newton edge with unit radial gap

Source: [mac-mini S136, THM-1540](https://github.com/eliottcassidy2000/math/commit/2901f3319363d170093db6701485b7962a897761).
This is an unconditional sufficient criterion for a restricted higher-charge case, not the general Gaussian nullcone conjecture. The preceding [S135 sampling lemma](https://github.com/eliottcassidy2000/each-problem/commit/05fa9a33b8779e755feb4709b3d4bbd096250b94) also closes the inherited two-charge/nonzero radial-polynomial gap, regardless of internal radial spacing.

Let E(Z^a W^b)=a! 1_{a=b}, and let P be a finite complex polynomial. Write each monomial by its charge c=a-b and radial half-degree s=(a+b)/2. Assume the upper supporting line at charge zero contains exactly two support monomials, with charges c_+>0>c_-, coefficients A,B !=0 and half-degrees s_+,s_-. Write D=c_+-c_-, p=-c_-/D, q=c_+/D, L(c)=alpha+beta*c, alpha=p*s_++q*s_->0. Each other monomial i has coefficient C_i, charge c_i, half-degree s_i and deficit delta_i=L(c_i)-s_i>0.

**Theorem.** If every delta_i>=1, put h_i=c_i-c_-, theta_i=h_i/D, and for the unit-deficit monomials put
z_i=(C_i/alpha)*(p/A)^theta_i*(q/B)^(1-theta_i)
(using any consistent fixed logarithms of A,B). Let omega=exp(2*pi*i/D) and define
F_j=(1/D) sum_{l=0}^{D-1} omega^(-lj) exp(sum_{delta_i=1} z_i omega^(l h_i)).
For every residue class m modulo D the normalized moment tends to F_{-c_- m mod D}:
E(P^m) / [m! A^(pm) B^(qm) Gamma(alpha*m+1)/(Gamma(pm+1)Gamma(qm+1))] -> F_{-c_- m mod D}.
Thus P is not in the nullcone whenever one accessible F_j is nonzero. In particular:
* If all deficits are strictly >1, F_0=1, so all sufficiently large multiples of D give nonzero moments.
* If gcd(c_+,c_-)=1, every residue j is accessible, and at least one F_j is nonzero, since the discrete Fourier transform of F consists of nonzero exponentials.
* If every unit-deficit h_i is divisible by gcd(c_+,c_-), the F_j are supported on the accessible subgroup. Again at least one is nonzero. This includes the no-congruence case h_i=0 mod D, where F_0=exp(sum z_i).

**Proof.** For off-edge multiplicities r_i>=0, write R=sum r_i, d=sum delta_i r_i, eta=sum theta_i r_i. Charge zero forces the leading counts k_+=pm-eta, k_-=qm-R+eta. They are eligible precisely when both are nonnegative integers (the integer condition is sum h_i r_i=-c_-m mod D). Their total radial degree is alpha*m-d, an integer >=0 for eligible counts. Divide the multinomial term by the displayed normalization. It equals
prod_i C_i^r_i/r_i! * A^(-eta) B^(eta-R) *
Gamma(pm+1)/Gamma(pm-eta+1) *
Gamma(qm+1)/Gamma(qm-R+eta+1) *
Gamma(alpha*m-d+1)/Gamma(alpha*m+1).
For fixed r, ratios of Gamma functions at fixed shifts give m^(R-d) times the corresponding constant. In particular the limit vanishes if any strict-deficit monomial is used, and equals prod z_i^r_i/r_i! otherwise.

For domination uniformly over all eligible r, use convexity of log Gamma. Its tangent at pm+1 bounds the first ratio by exp(eta psi(pm+1)); similarly the second ratio is <=exp((R-eta) psi(qm+1)). Since psi(x+1)-log x is uniformly bounded for x>=min(p,q)>0, and |eta|+|R-eta|<=C R, the product is <=K^R m^R. For N=alpha*m, convexity along the chord from 1 to N+1 gives Gamma(N-d+1)/Gamma(N+1)<=Gamma(N+1)^(-d/N). Stirling (or the ordinary elementary Gamma lower bound for large N) gives Gamma(N+1)^(1/N)>=c N for m sufficiently large. Thus this last ratio is <=(c alpha*m)^(-d). Because R<=d<=delta_max R, absorb all constant powers, including complex coefficient magnitudes, into K_1^R. Each normalized eligible term is bounded by K_1^R/prod r_i!, a summable sequence on the finite-rank nonnegative lattice. Dominated convergence along each residue class now gives the exponential series restricted by the integer congruence; the root-of-unity filter is exactly F_j. Its Fourier transform consists of exponentials, never zero. The three conclusions follow. Zero polynomial and the one-sided case are excluded by the hypotheses.

**A real cancellation barrier for a scalar leading-edge limit.** Take P=Z^4 W+Z^2 W^3+C Z^2 W. Then c_+=3,c_-=-1,D=4,p=1/4,q=3/4,alpha=5/2. The third monomial has h=2,delta=1, z=C sqrt(3)/10. At C=5*pi*i/sqrt(3), z=i*pi/2. For m=0 mod 4 the normalized limit is cosh(z)=0; for m=2 mod 4 it is sinh(z)=i. Thus the naive scalar asymptotic can genuinely vanish, even though the full residue bank certifies nonvanishing. This is a cancellation of a limiting term, not a claimed exact-zero moment subsequence. The proof does not handle radial deficits below 1 or an upper edge with three or more support monomials; general GMC(2) and its stronger nullcone claim remain open.

Three archive lenses: [weighted triangular elimination](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's named Gaussian flux and Fricke branch issue both distinguish a complete family of reads from a single potentially vanishing observation. No priority claim.
