# MRB observability: finite periodic banks and dense/sparse sample thresholds (S144)

Chronological index 5161. Source [S144](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S144.md) and [MRB research](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/mrb/RESEARCH.md). The source constructs a smooth-Laplace entire perturbation preserving a finite prefix, branch jump and uniform all-order right-half-plane asymptotics while changing the alternating sum. These extensions address precisely which additional observations suffice. The larger analytic class is not the fixed nth-root profile.

Write f(z)=exp(Log(z)/z)-1 in the right half-plane, and C=sum_(n>=1)(-1)^n f(n). Let E be the vector space of entire real-on-real functions H with |H(z)|=O_R((1+|z|)^(-R)) uniformly Re z>=0 for every integer R>=0. Adding H preserves the branch jump of f and all its right-half-plane algebraic asymptotic orders, with absolutely convergent changes to all bounded weight functionals on the positive integers.

## 1. Exact finite-bank interpolation, with prescribed physical prefix

Let a^(1),...,a^(d) be any real periodic sequences, and let L_j(H)=sum_(n>=1)a_n^(j)H(n). For any K>=1, the possible vectors (L_1(H),...,L_d(H)) for H in E with H(1)=...=H(K)=0 are **exactly** those satisfying all linear relations among the a^(j). In particular, if the target alternating weight (-1)^n is independent of the observed weights, we can preserve every observed functional and change C by any prescribed amount. Complex observations reduce to their real and imaginary sequences.

Proof. Necessity is immediate. Take a linearly independent sub-bank spanning the sequences. Put P_K(z)=product_(n=1)^K(z-n) and
```
g_j(t)=sum_(n>K) a_n^(j) P_K(n) exp(-nt).
```
These are real analytic for t>0. They are linearly independent on every open interval: an identically vanishing combination has all generating-series coefficients zero by analytic continuation in x=exp(-t). Since P_K(n) is nonzero for n>K, the combined periodic sequence is zero on the entire tail, hence everywhere. This proves independence.

Choose a C-infinity nonnegative envelope eta supported inside (1,2), strictly positive on a subinterval, and form the real Gram matrix G_ij=integral eta(t)g_i(t)g_j(t)dt. Positive definiteness follows from the analytic independence. Given any prescribed sub-bank vector v, solve Gc=v; set phi=eta sum c_j g_j and
```
H(z)=P_K(z) integral phi(t) exp(-tz) dt.
```
The source's integration-by-parts proof shows H in E, and P_K gives the physical prefix zeros. Absolute summation/integration gives L_i(H)=G_i*c=v_i. Extend to the rest of the bank by the prescribed relations. This establishes the full interpolation law with no assumption that phi is positive.

Corollary: no finite bank of nontrivial unit masks determines MRB, even with any finite exact samples, the full branch jump and all uniform right-half-plane asymptotic orders. The observed weights are a_n=(-1)^n [gcd(n,m)=1] with m>1 (of either parity). For n divisible by all the moduli, every observed weight is zero and the target alternating weight is nonzero, so it is independent of their span. The same perturbation can preserve even divergent masks' specified cutoff or Abel finite parts, because their absolutely summable change is zero. This does not claim ambiguity if the target itself is included, or if the defining equation for f is enforced.

By contrast an unbounded sequence of **prime modulus** unit-mask reads determines the alternating change within E: for a prime p, the omitted multiple-of-p absolute tail tends to zero as p tends to infinity. Hence the limiting filtered change equals L(H). This is a literal distinction between a finite bank and an infinite bank, not a modular identification of C.

## 2. Infinite exact point observations: harmonic density is a sufficient uniqueness threshold

If a subset S of positive integers has divergent sum_(n in S)1/n, then any H in E vanishing at every n in S is identically zero. This includes all exact prime samples, regardless of their zero natural density.

Proof. H is bounded and holomorphic in the right half-plane. Under z=(1+w)/(1-w), its restriction maps to a bounded holomorphic function of the unit disk, with zeros w_n=(n-1)/(n+1) for n in S. If nonzero, remove any finite-order zero at zero; Jensen's formula implies that the sum over nonzero zeros log(1/|w_n|) is finite (apply Jensen on circles tending to the unit boundary; the circle mean is uniformly bounded above). But log(1/w_n)>=1-w_n=2/(n+1) for n>1, giving a contradiction. This is a uniqueness theorem for the enlarged half-plane class, stronger than needing the original defining equation.

In particular the *precision vs exactness* distinction cannot be suppressed. Prime samples extending to infinity are enough if exact; every finite prefix still leaves the full finite interpolation ambiguity above.

## 3. A broad explicit infinite sparse-sample obstruction

Let S={s_j:j>=1} be increasing positive integers satisfying sum log(j+1)/s_j<infinity (in particular any geometrically growing sample bank, such as powers of two). For any finite prefix K there is H in E, vanishing at that prefix and at EVERY s_j, whose alternating functional L(H) is nonzero.

Proof. Choose delta_j=2 log(j+1)/s_j, t_j=exp(-delta_j s_j)=(j+1)^(-2). Form the entire product
```
B(z)=product_(j>=1) (exp(-delta_j z)-t_j)/(1-t_j).
```
The normalized factors are 1+(exp(-delta_j z)-1)/(1-t_j); since sum delta_j<infinity the product converges uniformly on every compact subset by the usual absolutely summable product criterion. It is not identically zero since B(0)=1, and has exact zeros at each s_j (there may be other zeros). For Re z>=0 each factor has modulus at most (1+t_j)/(1-t_j); the product of these bounds is finite since sum t_j<infinity.

Multiply B by P_K(z) and a nonzero smooth-Laplace bump with density eta supported inside (1,2), positive somewhere, as in section 1. The resulting entire H_0 is not identically zero, has all required zeros and lies in E by uniform boundedness of B and repeated integration by parts. By section 2 it cannot vanish at every positive integer. The generating function G(x)=sum_(n>=1)(-1)^n H_0(n)x^n is therefore nonzero analytic in |x|<1, and some real x in (0,1) has G(x)!=0. Then H(z)=x^z H_0(z) is entire, still in E, and L(H)=G(x)!=0. Scaling changes the target by any desired real amount. No finite-prefix or infinite sparse-sample constraints are lost.

This explicit sparse sequence construction works e.g. on powers 2^j, on n_j~j^(1+epsilon), and on any faster increasing sequence satisfying the stated stronger harmonic sum. Density zero alone is irrelevant: the primes have harmonic divergence. We do not claim necessity of the stronger log-weight summability or solve the remaining intermediate harmonic-summable cases. We also do not claim an arbitrary perturbation belongs to the exact profile exp(Log z/z)-1.

## Cross-archive interpretation and limits
The prior periodic parity classification diagnoses convergence via the mean but loses the finite value. The Gram argument diagnoses finite banks by actual sequence span, the Jensen argument adds the analytic sample-density budget, and the product gives named infinitely many invisible checkpoints. This is a literal discrete/continuous observation threshold, not a proof of MRB transcendence or Hardy's lattice discrepancy conjecture. The connection to [signed reciprocal comb polynomial cancellation](https://app.slack.com/archives/C0CR5PHT4LR/p1798510392800249) concerns which functionals vanish, not an analogy that supplies missing arithmetic correlations.
