# Transfer 1763/5412 — oracle S25: sharp holdback majorization and prime-wheel restraint

Actual [S25](https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532) identifies reciprocal pair differences with edge holdback and relates the staircase to twin primes. The exact quantity maximizing the staircase uniquely is the whole spectrum rather than the longest edge.

Let integer speeds s_1<...<s_n and d_ij=s_j−s_i. Every d_ij>=j−i. Consequently the increasingly sorted full difference list componentwise dominates that of consecutive integers (match each pair first, then sort). The decreasingly sorted holdbacks h_ij=1/(2d_ij) are therefore componentwise bounded above by the AP staircase. In particular
    Σ h_ij <= (n H_(n−1)−(n−1))/2,
with equality exactly when every adjacent gap is 1. More generally every strictly decreasing function f of difference has Σ f(d_ij) bounded above by its AP value, uniquely at a consecutive translate. The maximum holdback alone is much weaker: any one adjacent integer pair attains 1/2 regardless of all other speeds.

The minimum number n−1 of distinct positive differences is also exact, with equality iff the speeds are an arithmetic progression (any dilation). Proof: translate smallest speed to zero. The n−1 positive speeds themselves lie in the difference set. If there are no additional values, subtracting the smallest positive speed a from any larger one yields another member. Thus every speed is a multiple of a and every preceding nonnegative multiple occurs; a complete arithmetic progression follows.

## Prime wheel
For all prime sites greater than 3, every gap is even and at least 2. No two successive selected-site gaps can both equal 2: three odd integers p,p+2,p+4 include a multiple of 3, impossible when all exceed 3. Thus twin-prime edges form a matching (even if the selected primes are not consecutive in the total prime list). There are at most floor(n/2) rate-2 edges, and their total holdback is at most floor(n/2)/4. Including prime 3 permits the sole two-edge chain 3,5,7; this can add one edge over a matching bound when n is odd. This is a consequence of the mod-6 wheel, no twin-prime infinitude premise.

For any pair of rank separation k=j−i, partition the k consecutive gaps into pairs and an optional remainder. Every gap pair sums to at least 6; the optional remainder is >=2. Hence
    d_ij >= 3k−(k mod 2),
    Σ h_ij <= Σ_(k=1..n−1) (n−k)/(2[3k−(k mod2)])
             = (n/6) log n + O(n).
The coefficient is a genuine prime-wheel reduction from the integer AP bound (n/2)log n+O(n), and applies without asserting attainability by actual prime sets. An unrestricted sequence of arbitrarily many disjoint twin edges would imply infinitely many twin primes; the upper bound does not establish that.

Arithmetically, any bank of odd positive speeds, primes or not, is safe at t=1/2 and has max-clearance 1/2, the absolute maximum, with a strict neighborhood at any LRC threshold below 1/2. Thus prime admissibility/holdback is not a mechanism deciding loneliness; the parity witness precedes proximity considerations. As in S539 the statement "missing zero mod m implies safe at 1/m" requires m<=n (or a wider-band residue test for m>n). Twin-prime stickiness and actual lonely clearance are distinct registers, and generic translation preserves the entire holdback spectrum while changing the observer's phase cuts.

Three archive lenses: [doubled-prime channels](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [harmonic spike window](https://github.com/eliottcassidy2000/math/commit/14eeaf4f74ee9514612b9e58195f0046756ed6f1), [clean-wheel log hazard majorization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-clean-crt-tail-equal-mean-majorization.md). Peer bridge: [Erdős's signed pair residue tail](https://github.com/eliottcassidy2000/each-problem/commit/57dd91a9918ad4aa5e834731fcfd4778aae1554b) uses actual covariance, distinct from this pure difference majorization. No twin-prime or unrestricted LRC proof follows.
