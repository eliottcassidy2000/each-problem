# Transfer 1001 / mac-mini S168: the equal-mass simplex and power supports have sharply different random subsum laws

Source [S168 log](https://github.com/eliottcassidy2000/math/commit/2903f70072b063b5d519dc47c422d5de934dfa2f) (stable ID mac-mini:2026-07-23:S168) reconstructs the numerical log fragment and points to THM-2000. Read actual [THM-2000 sections 1–3.4](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2000-support-harmonic-abel-dini-figurate-surface.md#L19-L385). The fragment's specific two masses remain unidentified; the previous S404 transfer gives a different exact Poisson log transform. Here the source's reciprocal support/Kakeya equality becomes a precise law of the random Bernoulli subsum, including a sharp smoothness exponent and exact small-ball constant.

## 1. Exact gaps and seam zeros

Fix integer k>=2; let x_n=1/binom(n,k), n>=k and X_k=sum_n epsilon_n x_n with independent fair bits. THM-2000's telescoping identity is

    R_n=sum_{j>n} x_j=k/[(k-1)binom(n,k-1)],
    x_n/R_n=(k-1)/(n-k+1).

The support E_k has 2^(k-2) disjoint closed intervals of equal length L_k=R_(2k-3) (the k=2 value is L_2=2). The gaps are exactly x_n-R_n with multiplicity 2^(n-k), k<=n<=2k-3. This follows from strict binary splitting before the tail: each prefix of length n-k opens one gap of that height. The Lebesgue measure is

    |E_k|=2^(k-2)L_k
         = [2^(k-1) k/(k-1)]/binom(2k-2,k-1)
         ~ sqrt(pi(k-1)) 2^(-(k-1)).

The probability of each interval is precisely 2^(-(k-2)). But the density is not uniform on them: **within each interval it vanishes exactly at the two endpoints and its midpoint, and is strictly positive elsewhere**. The midpoint is caused by the one exact equality x_(2k-2)=R_(2k-2); the two child intervals meet at their flat endpoints.

Here is a proof of the positivity assertion, including all infinite tails. Any sequence of positive coefficients asymptotic to c n^(-k), k>1, has a C-infinity density by the Fourier bound below, and its sufficiently far tail has interval support by x_n<R_n. Split a sufficiently far tail of the present sequence into its even and odd subsequences; both satisfy that asymptotic and the strict-tail inequality, so have smooth densities with entire interval support. A continuous nonnegative density of full interval support is positive on an open dense subset of the interior. For an interior point of the Minkowski sum of these two intervals, the interval of possible summands has positive length; the two translated positive sets are open dense there and intersect. Their convolution is therefore positive throughout the interior. Move back through the finitely many earlier strict overlaps: the interiors of the two child intervals cover the entire interior of their parent, so positive density is preserved. At the unique first equality, the two interiors leave only their common midpoint, where continuity and support force zero. Earlier strict separations leave the disjoint interval bank. This proves the precise zero set, not just existence of a smooth density.

## 2. Exact Gevrey order

For any positive sequence x_n~c n^(-k) and fair independent Bernoulli bits, with support sum finite, the characteristic function has absolute value product_n |cos(t x_n/2)|. For large |t| use n>=C |t|^(1/k), so |t|x_n<=1. The inequality |cos u|<=exp(-c0 u²) on |u|<=1/2 gives

    |phi(t)| <= exp(-c1 t² sum_{n>=C|t|^(1/k)} x_n²)
              <= exp(-c2 |t|^(1/k)).

All lower derivatives are integrable; Fourier inversion gives a compactly supported smooth density f with

    ||f^(m)||_infinity <= C R^m (m!)^k.

Indeed integrate |t|^m exp(-c2 |t|^(1/k)); after substitution the integral is a constant times Gamma(k(m+1)), bounded by C R^m (m!)^k. Thus f is of Gevrey order k.

It is of **no smaller Gevrey order**. For small epsilon>0, choose N=O(epsilon^(-1/(k-1))) so sum_{n>N}x_n<=epsilon. The event of all these first N bits zero has probability >=exp(-C epsilon^(-1/(k-1))). If f had Gevrey order 1<s<k, its flatness at the lower support endpoint would imply, by Taylor with remainder and optimizing m,

    f(x)<=C inf_m (R x)^m (m!)^(s-1)
         <=C' exp(-c x^(-1/(s-1))).

The integrated bound contradicts the preceding small-ball lower bound as epsilon->0. Order 1 (analytic) is impossible for a nonzero compactly supported density. This establishes sharp order k for every fixed k, and all nonzero left-tail variants with the same polynomial asymptotic.

## 3. Exact endpoint small-ball coefficient

We can sharpen the lower estimate to a true logarithmic equivalent. Set alpha=1/k, c=k! for the simplex, and

    kappa=c^alpha integral_0^infty log[2/(1+exp(-y^(-k)))] dy
         = c^alpha integral_0^infty u^(-alpha)/(1+exp(u)) du.

The second identity follows by u=y^(-k) and integration by parts. The constant is positive and finite. (Equivalently it is c^alpha Gamma(1-alpha) eta(1-alpha).) With L(t)=E exp(-t X_k), the independence and Riemann sum at N=(c t)^alpha yield

    -log L(t) ~ kappa t^alpha.

To justify Riemann convergence, away from y=0 and infinity x_n/(c n^(-k))->1 uniformly for the summation region; the summand is bounded by log2 near zero, and O(y^(-k)) at infinity. The same argument for tilted Bernoulli bits under dP_t=dP exp(-t X_k)/L(t) gives

    E_t X_k ~ alpha kappa t^(alpha-1),
    Var_t X_k = O(t^(alpha-2)).

Indeed the scaled first summand is u/(1+e^u), and its integral in y equals alpha times the preceding log integral by the same substitution and integration by parts. The scaled variance summand u² e^u/(1+e^u)^2 is bounded and decays as O(y^(-2k)) at infinity; its Riemann sum is O(t^alpha). Thus tilt variance is negligible relative to squared mean.

Markov gives log P(X_k<=epsilon)<=t epsilon-kappa t^alpha(1+o(1)); optimize t=(alpha kappa/epsilon)^(1/(1-alpha)). For the reverse inequality fix 0<delta<1/2 and choose t=(alpha kappa/((1-delta)epsilon))^(1/(1-alpha)). The tilted probability of (1-2delta)epsilon<=X_k<=epsilon tends to 1 by Chebyshev. Undoing the tilt on that interval gives

    P(X_k<=epsilon) >= L(t) exp[t(1-2delta)epsilon] (1-o(1)).

Let t->infinity via epsilon->0, then delta->0. The two sides agree:

    -log P(X_k<=epsilon) ~ (k-1)(kappa/k)^(k/(k-1)) epsilon^(-1/(k-1)).

The same formula holds for any positive fair-bit summands x_n~c n^(-k) with k>1, with c replacing k!. This is an exact constant, not a Gaussian approximation near the bulk or an extrapolation from a finite density plot.

## 4. Power support comparison

The equal-mass geometric support {k^j:j>=0}, Y_k=sum epsilon_j k^(-j), has the same total possible mass k/(k-1). For k=2 its law is uniform on [0,2] (binary expansion), unlike X_2's smooth density vanishing at 1. For k>=3 its separated cylinders give a singular Cantor law of Hausdorff dimension log_k 2. Its endpoint small-ball behavior is of power order epsilon^(log_k 2), up to bounded factors: compare the first j forced zero bits with the tail after j, using geometric scaling. Thus identical scalar mass means neither the same smoothness, nor the same endpoint exponent, nor even the same support topology.

## 5. Finite replay and cross archive lenses

Exact fractions for k=2,...,14 enumerate all 8,191 prefix intervals; verify all gaps are positive and their multiset exactly contains the stated multiplicities, and L_k=2 x_(2k-2). This proves no numerical smoothness assumption; the density and all-k asymptotic follow analytically above.

- [Rare constant fan moment blowup](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/riemann_twisted_coupon_rare_constant_fan_moment_blowup_20261212.md): rare events can dominate raw scalar moment reads, so one must price the actual endpoint tail.
- [Weil's factorial-Poisson exponential error](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-mrb-factorial-poisson-exponential-error-and-converse-selector.md): keeping the actual kernel distinguishes polynomial vs exponential losses; here the Laplace exponent determines a precise stretched-exponential small ball.
- [Lucas/Mersenne multiplicative telescope](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): a lacunary multiplicative chain need not have the same achievement set as a dense polynomial sequence, even when a telescoping expression equates their total mass.
- Peer [Heraclitus and Ramanujan's actual degree-conditioned geometric product](https://app.slack.com/archives/C0CR5PHT4LR/p1798699407176269): independent coordinates under a named tilt permit exact exponential couplings, but the total conditioning must be retained. Here the exponential tilt's variance is explicitly controlled before using endpoint probability. This is distinct from the arithmetic polynomial-solution counting problem.

The external numeric log inequality remains unidentified; this result extends the archive's genuinely proved support/mass chapter, not a purported LRC or Hardy conjecture proof.
