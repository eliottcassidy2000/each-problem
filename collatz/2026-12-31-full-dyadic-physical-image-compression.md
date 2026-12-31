# Physical Collatz image compression at full dyadic precision

2026-12-31, extends [the adjacent-boundary image bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798738937797169) and [its log-free update](https://app.slack.com/archives/C0CR5PHT4LR/p1798738947767359). This uses the literal affine height alongside the first parity prefix, rather than a coalescence-time estimate.

Let T be the shortcut map, m=floor(log_2 X), and F_m=T^m on the integers [1,X]. Define H_2(s)=-s log_2 s-(1-s)log_2(1-s) and alpha the unique root in (1/2,1) of H_2(alpha)=alpha log_2 3. Put theta=alpha log_2 3=.9653844417322043..., sigma=(log_2 3)/(2(log_2 3-H_2'(alpha)))=.3562065653952175.... Then
|F_m([1,X])| = O(X^theta/(log X)^sigma).
If Y is uniform on [1,X], the Shannon entropy in bits obeys
H(F_m(Y)) <= (log_2 3)/2 log_2 X + (1/2)log_2 log_2 X + O(1),
whose leading coefficient is .79248125036... . Both bounds persist at every later time by deterministic image inclusion/data processing. They are unconditional finite-time statements, not convergence or a uniform bound on individual orbit maxima.

**Proof.** If u is the number of odd steps among the first m, the exact affine correction gives T^m(n)=3^u/2^m(n+S), with 0<=S<=2^(m-1), so for n<=X<2^(m+1), T^m(n)<(5/2)3^u. The m-bit parity word is determined bijectively by n mod2^m. Each residue occurs at most twice in [1,X]. Thus at most 2 binom(m,u) starts have u odd steps, and the output values from u<=h are all at most (5/2)3^h. Consequently
|image| <= (5/2)3^h + 2 sum_(u>h) binom(m,u).
Pick h=floor(alpha m-gamma log_2 m), gamma=1/[2(log_2 3-H_2'(alpha))]. Since alpha>1/2, the binomial tail is bounded by a constant times its first term using the ratio of successive binomial coefficients; Stirling and Taylor give O(2^(m H_2(alpha)) m^(-1/2-gamma H_2'(alpha))). The height term is O(2^(alpha m log_2 3) m^(-gamma log_2 3)). By the defining equalities both powers coincide with 2^(theta m)m^(-sigma). This is optimal up to constants for this particular two-term envelope, not a lower bound for actual image size. For optimality of the envelope, a threshold below h by more than a bounded integer increases the binomial tail, while one above increases the height term; the monotone intersection balances their scales.

For entropy, U=# odd steps has mean m/2+O(1): for each position j the first j+1 parity word is uniform on a dyadic modulus up to O(2^(j+1)/X) counting error; sum geometrically through j=m-1. The U distribution is bounded by twice the fair Bin(m,1/2) law, so E[(U-m/2)^2]<=m/2. The entropy of an integer random variable with variance O(m) is at most (1/2)log_2 m+O(1), by comparison to the continuous Gaussian after adding an independent uniform unit interval (or the discrete Gibbs bound). Conditional on U=u, the positive integer output is bounded by (5/2)3^u, hence H(F_m(Y)|U)<=E[U]log_2 3+log_2(5/2). Adding the entropy of U proves the claimed result. No independence after m bits or assumption of stopping-time convergence is needed.

**Exact illustrations** for X=2^m: direct iteration of all positive starts gives
m=8, image 87, entropy 5.85726279;
m=12, image 1023, entropy 9.07460433;
m=16, image 12866, entropy 12.32637749;
m=20, image 164675, entropy 15.58505773.
The image sizes are exact integer counts; entropy is numerically evaluated from multiplicities. These are illustrations, not part of the proof.

The difference between support size and Shannon entropy matters: the very high-weight parity words are rare yet can produce very large outputs, so no upper bound on their heights or a proof of individual descent follows from compression alone. This is complementary to [the nonspecial affine early-merge obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4ef26302c36b2314eebed26aad84e5fa5e7a5d).

Three archive lenses: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354).
