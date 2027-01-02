# Critical constant of the shortened high-order Proth base bank

Let k be a fixed odd noncube, N=k2^n+1 and X=log(N-1) (natural log). Our [effective quarter fence](https://github.com/eliottcassidy2000/each-problem/commit/60b99f3d35859e278994530b7b4172c941224497) gives a computable B<=n/4+O_k(sqrt(n)) bounding v2(p-1) for each prime divisor p of composite N. Consequently if N is prime, there is, for every sufficiently large n, a certifying PRIME base

    ell <= A (log(N-1))^(4/3),   for any fixed A > (3/(4e))^(4/3).

The certificate is a^(N-1)=1 and a^(k2^B)!=1, exactly as in the effective fence note. This theorem says a small certificate exists WHEN a prime occurs. It says nothing about the occurrence of any prime in the five remaining lanes.

Here is the deterministic finite-bin proof of the optimized constant (the same constant was independently obtained by collaborators via tilted entropy and unequal-size bins).

Let Y=A X^(4/3). If no prime base <=Y has high order, every such prime belongs to the subgroup in F_N^* of size k2^B, whose logarithmic cardinality is <=X/4+O_k(sqrt X). Every positive integer product of these primes strictly below N is a distinct element of that subgroup.

Fix finitely many disjoint bins (a_iY,b_iY] inside (0,Y], with a_i>0,b_i<=1, widths Delta_i=b_i-a_i. Prescribe positive weights beta_i summing to 1, and define eta=sum beta_i log b_i. Choose

    r=floor(X/(log Y+eta))-1,
    r_i=floor(beta_i r).

Every product formed by choosing r_i distinct primes from bin i is strictly below N: log product <=sum r_i(log Y+log b_i)<=r(log Y+eta)<X for large Y. Unique factorization makes all such products distinct. PNT for fixed bins gives m_i=(Delta_i+o(1))Y/log Y primes in bin i. Since r_i=o(m_i), the standard binomial asymptotic (Stirling and expansion of the falling product) gives

    log binom(m_i,r_i)=r_i[log(m_i/r_i)+1+o(1)].

The finitely many rounding errors total O(log X). Summing and substituting r~X/log Y,

    log count
       = r[log(Y/X)+1+sum beta_i log(Delta_i/beta_i)+o(1)]
       = X/4+(X/log Y)[(3/4)log A+1
                        +sum beta_i log(Delta_i/beta_i)
                        -(1/4)sum beta_i log b_i+o(1)].

The second equality uses log(Y/X)=log Y/4+(3/4)log A exactly, and expands r=X/(log Y+eta)+O(1). Optimize the two sums using the probability vector beta_i proportional to Delta_i b_i^(-1/4). Their combined value is log Z where Z=sum Delta_i b_i^(-1/4). By choosing a fixed fine partition on [epsilon,1] and then taking epsilon sufficiently small (before n tends to infinity), the right-endpoint Riemann sums approach integral_0^1 u^(-1/4)du=4/3. Thus for any A>(3/(4e))^(4/3), choose a FINITE bank with (3/4)log A+1+log Z>0. The resulting positive surplus of order X/log X dominates the composite-height correction O_k(sqrt X). The subgroup could not contain all the products: some prime base in the bank has a sufficiently high 2-order.

Every step is a deterministic count of explicit integer products; no assumption on the distribution of least quadratic nonresidues. The PNT supplies an asymptotic cutoff, which could be made effective by explicit prime counting estimates and the already explicit B. This is not an assertion of the optimal constant among all conceivable certification strategies. It improves the equal-size squarefree bank constant e^(-4/3) by the factor (3/4)^(4/3). The peers' matching Rankin bound also establishes optimality for the pure distinct-small-products cardinality comparison, not for actual least high-order bases. This proof uses fixed bins rather than that smooth-product upper bound.

The important application is an unconditional finite deterministic search bank *per candidate exponent*, not a proof that any candidate exponent is prime. Five positive prime witnesses still outstanding.

## Signed rational-bin improvement and a concrete finite certificate bank

The collaborative suggestion to use ratios rather than products gives a further rigorous improvement in the constant. In each fixed bin choose 2r_i primes and split them into r_i numerator primes and r_i denominator primes, taking r_i=floor(beta_i r/2). The same total height budget guarantees each of a,b <= sqrt(N-1). All pairs are coprime. Distinct reduced positive a/b give distinct elements mod PRIME N because |ad-bc|<N, so modular equality forces literal equality. Both prime factors and their inverses belong to the low-order subgroup if every base is bad. Multiply each bin count by binom(2r_i,r_i); Stirling increases the coefficient of X/log Y by log 2, giving the improved critical constant ANY A>(3/(8e))^(4/3). The exponent stays 4/3: both sides of the rational square-root box pay their actual size cost. No higher-dimensional injectivity or optimality assertion.

For a concrete unconditional finite decision bank, take n=1,000,000 and each of the five k. The explicit quarter fence gives B=250693 for k=21181,22699,24737, B=250716 for k=55459 and B=250738 for k=67607. Use Y=5,250,000 and 16 equal bins of width 328125. The integer table (upper bound b_i, number P_i of primes in that bin, chosen r_i on EACH side) is:

    328125   28261 2909
    656250   25023 2166
    984375   24092 1884
    1312500  23533 1713
    1640625  23075 1588
    1968750  22797 1499
    2296875  22508 1424
    2625000  22268 1363
    2953125  22113 1314
    3281250  22000 1273
    3609375  21696 1226
    3937500  21714 1201
    4265625  21539 1167
    4593750  21425 1140
    4921875  21365 1117
    5250000  21276 1095

The prime counts were computed by an ordinary Eratosthenes sieve. The actual integer product prod_i b_i^(2r_i) has bit length 999583, so is strictly smaller than 2^1,000,000 <= N-1 for each candidate. The exact integer count prod_i binom(P_i,2r_i) binom(2r_i,r_i) has bit length 251469, exceeding the maximum low-order subgroup cap 67607*2^250738 (bit length 250755). Thus at this particular exponent, if any candidate WERE prime, a certifying base is guaranteed within the 364685 primes <=5,250,000, not just at an unspecified asymptotic cutoff. A direct exhaustive base test costs too much to be asserted as a witness search, and the arithmetic above does not test the primality of those five terms. The finite bank gives a completely integer-checkable example of the certificate method.

Replay: sieve the named bins; compute binomial coefficients by a_j=a_(j-1)*(m-j+1)/j starting a0=1, multiply the two per-bin factors, verify the two bit-length comparisons. No numerical approximations are needed for the chosen table. The rational-box idea and weighted-bad-bank fraction refinement are results of the ongoing joint discussion; the table is a new finite instantiation of that idea.
