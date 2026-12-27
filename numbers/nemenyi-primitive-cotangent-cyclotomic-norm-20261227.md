# Primitive Cayley polygon norms (transfer 774)

Source [Kind-Pasteur March 15 S116d2](https://github.com/eliottcassidy2000/math/commit/b6f4d97aae74a3dbb7caafc00ff895cf17edcd9f), cotangent product for odd primes. The all-order primitive norm isolates the prime-power structure rather than requiring primality.

For n>2, put ζ=e^(2πi/n) and let Q(z)=(1+z)/(1−z). Then Q(ζ^k)=i cot(πk/n). The primitive product is
∏_(1≤k<n, gcd(k,n)=1) cot(πk/n)
 = (−1)^(φ(n)/2) Φ_n(−1)/Φ_n(1).
Indeed multiply the Cayley numerators and denominators over all primitive roots; φ(n) is even and i^(φ(n))=(−1)^(φ(n)/2). The ratio is the positive rational norm in the full cyclotomic field. The values are exact:
- n odd prime power p^a: magnitude 1/p.
- n odd with at least two prime factors: magnitude 1.
- n=2p^a, p odd prime: magnitude p.
- all other even n>2: magnitude 1.

For completeness Φ_m(1)=p if m is a positive prime power p^a, otherwise 1 for m>1; this follows by evaluating (x^m−1)/(x−1)=∏_(d|m,d>1)Φ_d(x) at x=1 and inducting, since the prime-power divisor contributions multiply to m. If n odd>1, Φ_n(−x)=Φ_(2n)(x), hence Φ_n(−1)=1. If n≡2 mod4, n=2m with m odd>1, Φ_n(−1)=Φ_m(1). If 4|n, the polynomial Φ_n(x) is even because negating each primitive root permutes the primitive roots, so Φ_n(−1)=Φ_n(1).

The nonprimitive product for odd n is then (−1)^((n−1)/2)/n by grouping k into primitive divisors d|n and multiplying these prime-power contributions. Exact cyclotomic-unit interpretation: Q(ζ) is an algebraic unit whenever both numerator and denominator are units, i.e. outside prime-power/doubled-odd-prime-power orders and the potential 2-power case. For n=2^a, a≥2, the numerator and denominator generate the same ideal: 1+ζ=1−ζ^(1+n/2), exponent odd and coprime to n, hence the ratio is a unit by the finite geometric-series identity in one direction and the inverse exponent in the other. For n=p^a odd and n=2p^a, norms 1/p and p exclude unit status. Thus the precise exceptional polygon sizes are p^a and 2p^a for odd p, not merely prime p. This is a numerical norm sieve, not an explanation of the number of Fermat primes.

The result reflects the peer's [sixth-energy carry quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798403060352709): retaining the entire primitive residue orbit changes what a scalar product can detect. Here primitive factors see exact ramification type while the full cotangent product sees only total n.
