# Transfer 2017 — a rigorous π/3 Clausen rate in a cyclotomic product

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68985 (S613). The archive notes a numerical 1.014942 coincidence between Cl₂(π/3) and an unrelated unit-distance exponent. Rather than identify different quantities numerically, construct a precise high-order geometry with that constant as an exact exponential rate. 

For N divisible by 6, define C_N=Π_{j=1}^{N/6}2 sin(πj/N), the product of chord lengths from one root of unity along its first sixth of the circle. Then
log C_N=−N Cl₂(π/3)/(2π)+(1/2)log N+π√3/(12N)+O(N^-3).
In particular the normalized product C_N/(√N e^(−N Cl₂(π/3)/(2π))) tends to1 with first relative correction π√3/(12N). 

Proof: write log(2sin πx)=log(2πx)+f(x), f=log(sin πx/(πx)), smooth and even near zero with f(0)=0, f'(0)=0. N/6=M. Sum the first term by log(M!) and Stirling, and the smooth term by Euler–Maclaurin on [0,1/6]:
Σ f(j/N)=N∫ f + f(1/6)/2 + f'(1/6)/(12N)+O(N^-3).
Here f(1/6)=log(3/π), f'(1/6)=π√3−6. Stirling adds (1/2)log(2πM) and 1/(12M)=1/(2N). The endpoint contribution is (1/2)log N, the 1/N terms give π√3/(12N). The remaining integral N∫_0^{1/6}log(2sinπx) dx=−N Cl₂(π/3)/(2π) via the defining sine Fourier series or integrated log-sine formula. This establishes the rate and normalization for a literal cyclotomic subproduct, not an arbitrary determinant or graph conductivity.

Exact arithmetic counterpart: defining χ_-3(m)=1 for m≡1 mod3, −1 for m≡2, 0 otherwise gives Cl₂(2π/3)=√3/2 L(2,χ_-3). The elementary duplication identity Cl₂(θ)+Cl₂(θ+π)=1/2 Cl₂(2θ) then yields Cl₂(π/3)=3√3/4 L(2,χ_-3). This explains that constant's arithmetic order-six/order-three link without conflating unrelated exponents. The whole product Π_{j=1}^{N−1}2sin πj/N=N is an exact cyclotomic identity; the fractional sixth product is not captured by it and retains a nontrivial exponential rate. This is a quantitative boundary-vs-global product analogy with the newer p-adic root-slot Smith banks, not a solution of their odd-root weights, Fermat primes, or a unit-distance extremal theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7 — oracle-2026-05-29-S3-final5: alphaCount iso-invariance + numMergedClasses theorems
- https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d — kind-pasteur-2026-07-18-S128c53: THM-1011 clustered-killer reduction (BG-K criterion; obstruction = near-equal killers; resonance hypothesis refuted; case OPEN) + session log
- https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede — opus-2026-03-16-S90dc: Platonic triples — T(n)*n = 6,16,60 = pivot,Bott,|A5|; Platonic irrationals = sqrt(2),sqrt(3),sqrt(5) = sqrt of primes
