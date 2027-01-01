# Prime restrictions save a diverging term below the half-log Pell height

Let H(N) be the largest number of edges of a component of the [high-owner prime forest](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d), zero if empty. N is 3 mod 8. Write λ=2+√3, L=log X (natural log), and

    A(X) = L log log L / log L.

For every fixed ε>0 and η>0, uniformly in integers h≥η L, the number of **oriented h-edge segments**, summed over X/2<N≤X, is

    ≪ X^(3/2) λ^(−h) exp(−(1/8−ε) A(X)).

Consequently outside a set of relative size O(exp(−c_ε A(X))) on this shell,

    H(N) ≤ [ (log N)/2 − (1/8−ε) A(N) ] / log λ.

The same upper bound with X in place of N and an additive O_ε(1) holds for the mean over N≤X in the progression. This sharpens the [invariant-only count](https://github.com/eliottcassidy2000/each-problem/commit/ba7228d37ccdc60868ec3e324eb3f6dd3714c405) by actually imposing primality. It does not improve the universal leading coefficient, give a lower estimate near the typical maximum, or prove an Euler prime exit.

## 1. Center the segment before sieving

At each edge put u=a−p and v=a−t for the triple N=a²+2pt with p,t>√N/2. Both differences have magnitude <√X. The transition (u,v)↦(−v,u−4v) has two independent real linear forms u−λv and u−v/λ with absolute multipliers λ and 1/λ. At the middle edge (index floor((h−1)/2) starting at zero) propagate one estimate from the last edge and the other from the first. Hence

    |u|,|v| ≪ √X λ^(−h/2).

The middle vector is nonzero and integral. Thus h=O(L) whenever a segment exists; there are O(X λ^(−h)) possible middle vectors, with no rounding loss since the box must contain a nonzero lattice point.

For fixed middle vector the remaining parameter is an integer b: the middle triple is (b,b−u,b−v). The step and its inverse are integral linear and fix (1,1,1). Thus the h+1 sites take the form b+r_i for fixed integer offsets. Discard any vector not permitting distinct sites, or with an offset of absolute value >√X, since all actual sites and b are in (0,√X). This reduces matters to the following uniform sieve; importantly, changing b does not change the offsets. We may overcount by ignoring the actual quadratic constraint once the middle box is fixed.

## 2. A growing moment sieve, uniform in every offset list

Fix m=h+1 distinct such offsets. Take small fixed δ>0 and let P consist of the primes

    L^(2+δ) < p ≤ Z=L^(2+2δ).

For large X all the required prime values exceed Z. Let ν_p be the number of forbidden b classes mod p and μ=∑ ν_p/p. Then μ is comparable to L, with constants depending on δ and η. In fact

    ∑ (m−ν_p)/p ≤ log |∏_{i<j}(r_i−r_j)| / (L^(2+δ) log(L^(2+δ)))
                 ≪ L^(1−δ)/log L.

Each missing class is paid by at least one coincident pair. This is the same collision charge as in the [adaptive prime-gap palette sieve](https://github.com/eliottcassidy2000/math/commit/ddd5ff4da0faf76a8f50e46316f3a285dc23c532). The sum of reciprocal primes in P is bounded above and below by positive constants: ∑_{p≤x} log p/p=log x+O(1), and throughout P, log p is comparable to log L. For completeness, expand log(floor(x)!) by prime powers. Replacing floors by their arguments costs O(x) since ∑_{p^j≤x}log p=O(x) (bound primes between n and 2n using binom(2n,n)≤4^n, sum dyadically, then add higher powers). Terms j≥2 in the divided main sum are bounded by ∑_{n≥2}log n/[n(n−1)]. Integral comparison for the factorial gives the stated estimate.

For b uniform on 1,…,B=floor(√X), set S equal to its number of forbidden hits in P. Compare to S* a sum of independent Bernoulli variables with means ν_p/p. For every j≥1,

    |E S^j − E (S*)^j| ≤ (Z m)^j/B.

Indeed each ordered j-tuple of primes involves only its distinct members, and CRT gives at most m^j classes modulo their product. Each class costs at most 1/B in the discrepancy. Thus at even order 2k the discrepancy for the normalized centered moment is at most (1+Zm/μ)^(2k)/B.

For k=o(μ) take t=√(k/μ). Independence and exp(±t)−1∓t≤t² for small t give E exp(±t(S*−μ))≤exp(k). The inequality |x|^(2k)≤(2k)! t^(−2k)(exp(tx)+exp(−tx)) then yields

    Pr(S=0) ≤ E[((S−μ)/μ)^(2k)]
            ≤ 2(4e k/μ)^k + (1+Zm/μ)^(2k)/B.

Take k=floor(κ L/log L), with 0<κ<1/(8+8δ). Then the second term is exp(−Ω(L)), since 2κ(2+2δ)<1/2. The first is exp(−(κ+o(1))A(X)) because log(μ/k)=log log L+O(1). Choose δ sufficiently small and κ>1/8−ε. Multiplying by B and by the number of middle vectors proves the segment bound. This uses neither independence of actual primes nor prime-pattern asymptotics with a growing number of forms.

## 3. Upper tail and mean

Apply the bound with ε/2 at the integer threshold just above the desired one, allowing O(1) for variation of logs on the shell. This proves the displayed exceptional proportion (it suffices to consider 0<ε<1/8). Higher integer thresholds pay an additional geometric factor λ^(−j), so the mean positive excess above that threshold is exponentially small on the same scale. Sum dyadically for the mean up to X, using eventual increase of the threshold and absorbing bounded initial shells. For arbitrary ε>0 weaken a smaller positive ε as needed.

The [fixed-length asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/100026f67d7f2d27d30a4395dddd54fbe880dea8) is in a different range. No uniform extrapolation of its singular series is used.
