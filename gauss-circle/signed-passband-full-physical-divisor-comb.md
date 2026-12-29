# Full signed passband comb is a physical divisor convolution

**Result:** extends [Euler's reduced-frequency signed Poisson transform](https://app.slack.com/archives/C0CR5PHT4LR/p1798509669069949) from the coprime-denominator sawtooth model to both weighted hyperbola rows, at their common physical center. Gives a precise signed shifted-divisor formulation of the fourth-moment problem, not a bound for that fourth moment.

Let U=sqrt(Y), X in [Y,2Y], H<=U, H>=1. Use the exact smooth hyperbola split of the [leading Gram proof](https://github.com/eliottcassidy2000/each-problem/commit/d4591653b64efac711fa6e2bb16112cdddb9490c). Thus w_1(a)=P(t>=a), w_2(b,X)=P(t<=X/b) with t/U smoothly distributed on [1,2]. Choose g a fixed smooth compactly supported positive-frequency passband away from zero, and write f(z)=g(z)/z, F=hat f using hat f(y)=integral f(z)e^{-2pi izy}dz. One may absorb the centered-difference multiplier into g. Define the positive-frequency weighted bank by multiplying each row's Fourier coefficient at lambda by g(H lambda), and freezing the row's cutoff weight at X as in the exact Gram proof. Use C_chi(m)=sum_{b|m}chi(b) (ordinary divisor for principal unit weight). Then
  2pi i [full positive-frequency bank] = sum_{m>=1} C_chi(m) F((m-X)/H) + O_epsilon(H(H+1) U^{-2+epsilon}+U^{-10}).
Here constants depend on g and the smooth split, with U^-10 replaceable by any fixed negative power. In particular at the Cassidy width H~sqrt(U) the replacement error is pointwise o(1).

## Exact Poisson transfer

For the weighted saw row -chi(b)psi(X/b), the positive-frequency coefficient is chi(b)/(2pi i h) at h/b. With h over all integers (extend g by zero away from positive support), the rescaled sum is
 sum_h g(Hh/b)e^(2pi i h X/b)/h = sum_k F((kb-X)/H).
This follows directly from Poisson after setting z=Hh/b, since g(Hh/b)/h=(H/b)f(Hh/b). For a character step row S_chi(X/a)-mu with period qa, the coefficient at h/(qa) is sum_{c mod q}chi(c)e^(-2pi i hc/q)/(2pi i h) by differentiating the stepped function. The same Poisson substitution with X replaced by X-ca gives, after summing the residue c,
 sum_{ell in Z} chi(ell) F((a ell-X)/H).
Hence the full two-row bank is exactly
 sum_{a,b>=1} chi(b)[w_1(a)+w_2(b,X)] F((ab-X)/H)
plus the b<=0 or a<=0 comb terms, which are O(U^-10) by Schwartz decay (the retained row indices are O(U)). For the ordinary divisor, both rows have unit weights and the same expression holds with chi identically one.

## Physical radius replacement without a boundary ambiguity

At the exact product m=ab, w_1(a)+w_2(b,m)=1, since m/b=a and t has a continuous density. For |m-X|<=Y/2, the difference w_2(b,X)-w_2(b,m) is O(|m-X|/Y) uniformly: if a weight changes, the interval between X/b and m/b intersects [U,2U], which forces b comparable to U; the t-density is O(1/U). Otherwise the difference is exactly zero. Summing over factor pairs, using |chi|<=1 and d(m)<<_epsilon U^epsilon on this range, gives
 <= C_epsilon U^{-2+epsilon} sum_m |m-X| |F((m-X)/H)|
 <= C_epsilon U^{-2+epsilon} H(H+1).
The complement |m-X|>Y/2 is negligible after enlarging the Schwartz exponent, using the elementary divisor bound and H<=U. This proves the claim for the actual shared center. The two row weights are complementary only at their product m; discarding that mark without the estimate would be unjustified.

## Precise fourth-moment target

The transform has integral zero since f vanishes near zero, so integral F=f(0)=0. For the fourth moment write m_j=m+h_j, h_1=0, and integrate in X against a smooth weight w(X/Y)/Y. The leading translation kernel is
 K(h_2/H,h_3/H,h_4/H)=integral F(-z)F(h_2/H-z)F(h_3/H-z)F(h_4/H-z) dz
(with conjugates in the appropriate factors for mixed complex moments). The exact physical kernel instead keeps w((m+Hz)/Y) inside this integral, with the common prefactor H/Y. Thus the problem becomes a weighted signed fourfold shifted divisor correlation in actual integer variables. Every marginal integral of the translation kernel in any one h-coordinate is zero by integral F=0; this gives the precise cancellation condition a disconnected approximation would need to respect. Passing from continuous marginal cancellation to the discrete signed correlation, controlling the actual joint shifts, is not automatic. This is an equivalent passband representation, not a proof of Gaussian moments or pointwise Hardy.
