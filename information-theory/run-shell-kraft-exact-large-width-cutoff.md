# Exact large-width alphabet cutoff for any fixed bank of run promises

A q-ary prefix-code problem with externally known length n. Promise at most r+1 digits to each word with r≤s+1 runs, and at most n+1 digits to all other words. Here s≥2. This extends the three-run triangular cutoff and the [two-run critical fallback debt](https://github.com/eliottcassidy2000/each-problem/commit/4e2def8bec8da76eebf89b0fd731a8d5b5d6bca3).

Write x=n−1, c_j=binom(x,j), T=Σ_(j=0)^s c_j. If x≥4s², the exact threshold is

    q≥q₁=T+2−s.

At q₀=q₁−1, one more digit on some fallback words suffices and is necessary. At q<q₀ the structured promises alone are impossible. For fixed s, the fraction of fallback words that must gain the extra digit at q₀ is s/x+O_s(x⁻²). For four promised runs this gives q≥n+binom(n,3)−1 once n−1≥36. These are prefix payload guarantees, with no assumption about observed word frequencies.

## Proof

There are q c_j(q−1)^j words with j+1 runs, so q times the Kraft sum is

    Φ(q)=S(q)+1−B(q),
    S(q)=Σ_(j=0)^s c_j(1−1/q)^j,
    B(q)=Pr[Bin(x,1−1/q)≤s].

Put A=Σ j c_j and K₂=Σ binom(j,2)c_j. Bernoulli and the quadratic Taylor bound on (1−1/q)^j give T−A/q≤S≤T−A/q+K₂/q². With r=s/(x−s+1)≤1/3, c_(s−l)≤r^l c_s, T≤2c_s, and q₀,q₁≥c_s. In fact c_(s−1)≥x>s² and c_s≥binom(x,2). We have

    s q₀−A=Σ_(j≤s−1)(s−j)c_j−s(s−1)>1,
    A−(s−1)q₁≥ c_s(1−r²/(1−r)²)≥3c_s/4.

The first relation and B(q₀)≤c_s/q₀^(x−s)≤1/q₀ (union bound for at least x−s failures) give Φ(q₀)>q₀. The second relation and K₂/q₀≤s² give Φ(q₁)<q₁, and even S(q₀)+1/q₀<q₀, which pays for all fallback words with one extra digit. At q=q₀−1=T−s, we have sq−A≥c_(s−1)−s²>0, so S(q)>q without any fallback.

For q≥c_s/2 the derivative of Φ(q) is at most (sT+x)/q²<1; the same holds for S. For the tail derivative, varying the success parameter of each Bernoulli trial separately changes the expectation of its indicator by at most one, and the parameter derivative is q⁻². Thus the stated boundaries propagate in q in this range. For 2s≤q<c_s/2, the top term c_s(1−1/q)^s≥c_s/2 already overflows. For 2≤q<2s it is ≥2^(-s)(x/s)^s>2s, also an overflow. This proves the exact classifications.

At q₀ let N_f be the number of fallback words, K=Φ(q₀)/q₀, and E_min the minimum number that need length n+2 rather than n+1. Kraft gives the exact debt

    E_min = ceil((K−1) q₀^(n+1)/(1−1/q₀)).

A canonical prefix construction attains it. For fixed s, the expression Φ(q₀)−q₀ is c_(s−1)/q₀+O_s(x⁻²)=s/x+O_s(x⁻²), since the remaining binomial coefficients have at most degree s−2 and the rare tail B tends to zero faster. Also N_f/q₀^n→1 with the same negligible tail. Hence E_min/N_f has the claimed asymptotic.

Exact arithmetic checks: 380 parameter/boundary cases through s=6, testing q₀−1, q₀, q₁ and q₁+1, including the extra fallback digit.

Archive viewpoints: [saturation delineates the genuinely difficult case](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24919-L24926), [exact pinch witness versus a broad sample](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57507-L57514), and [signed position weights versus raw counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68810-L68817).
