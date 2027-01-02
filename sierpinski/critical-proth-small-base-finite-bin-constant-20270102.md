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
