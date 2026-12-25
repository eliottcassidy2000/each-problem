# Rapidity phase is not equidistributed under counting: exact rotating density and prime-Cayley normalization

Chronological transfer 603, [KPS S116c](https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9). The source claims that fractional parts of ln(n)/2 are equidistributed because ln(2)/2 is irrational. That is a false inference: an irrational *linear rotation* is not the same as logarithmically spaced successive integers. The correction gives an exact phase law, including for prime and Cayley-weighted sampling.

## Counted phase rotates, rather than mixes

Fix a real base b>1, set θ_X={log_b X}. For integers n≤X the empirical distribution of {log_b n}, along any sequence θ_X→θ, converges weakly to density
```
g_θ(u) = ln(b) b^(u−θ) [1/(b−1) + 1{u<θ}],    0≤u<1.
```
Proof: each complete geometric shell [b^j,b^(j+1)) contributes interval [u,v] with count b^j(b^v−b^u)+O(1). Sum those shells through j<floor(log_b X), divide by X, then add the terminal partial shell. The floor errors cost O_b(log X/X) uniformly in the CDF. The limiting density integrates to one. It is the rotation by θ of g_0(u)=ln(b)b^u/(b−1).

A direct Fourier witness avoids any shell ambiguity. For k a fixed nonzero integer and ω=2πk/ln(b), partial summation or integration gives
```
(1/X)Σ_{n≤X} exp(2πik log_b n)
 = X^(iω)/(1+iω) + O_ω(log X/X).
```
The first harmonic never decays, so there is no global uniform distribution. At b=e² (the actual rapidity ln n/2) its limiting amplitude is 1/sqrt(1+π²). All phase subsequential limits have the same positive total variation distance from the uniform continuous circle law, namely
```
TV(g_θ,1) = log_b((b−1)/ln b) −1/ln b +1/(b−1).
```
This follows by splitting the monotone g_0 at its unique crossing of density one. At b=e² the distance is approximately 0.2372373235. This is TV between the *continuous limiting laws*, not between a finite atomic empirical measure and a continuous law (that TV is always one).

The error is visible even without transcendental floors: at b=4, X=4^k, the number of integers with phase in [0,1/2) is (4^k+2)/3. At X=2·4^k it is (4^(k+1)−1)/3. The corresponding proportions tend to 1/3 and 2/3, not 1/2.

## Primes and the correct weighting

The counted prime law has the same rotating weak limits. By the prime number theorem, for 0<a<b'≤1 fixed, π(b'X)−π(aX) divided by π(X) tends to b'−a. Thus p/X for uniformly sampled primes p≤X converges to uniform on [0,1]; cut off a small neighborhood of zero before applying the log-phase map, and let θ_X→θ. The same density follows. This does not model independence of primes, consecutive prime gaps, or any particular prime orbit.

The log-weighted samples behave differently.

- Weight each integer n by 1/n and normalize by the harmonic sum. Each complete geometric shell contributes phase-length (v−u)ln b+O(b^−j) to an interval [u,v), so total discrepancy is O_b(1/ln X).
- Weight primes by 1/p, normalize by their total reciprocal sum. For full shells the prime number theorem and partial summation give
```
Σ_{b^(j+u)≤p<b^(j+v)} 1/p = (v−u)/j + o(1/j)
```
as j→∞, for fixed u,v. In detail the integral ∫dt/(t ln t) is log((j+v)/(j+u)), and the PNT boundary/partial-summation errors are o(1/j). Summing shells gives (v−u)ln(log_b X)+o(ln log X); the final partial shell costs O(1/j). Thus this weighted prime phase *does* tend to uniform. The proof requires neither independent primes nor a prime-tuple conjecture.
- The Cayley increment weight at a prime is atanh(1/p)=1/p+O(p^−3). The total difference in weights is bounded while both normalizers diverge. The Cayley-increment sampled prime phase therefore also tends to uniform.

The latter is an actual role for the archive's rapidity weight, distinct from the unweighted metric. The exact logarithmic normalization of the prime telescope is
```
P(X)=∏_{p≤X}(p+1)/(p−1)
    = ∏_{p≤X}(1−1/p²) [∏_{p≤X}(1−1/p)]^(-2)
    ~ (6 e^(2γ)/π²)(ln X)² .
```
This is Mertens' product theorem and Euler's absolutely convergent ζ(2) product. Hence its total rapidity (1/2)ln P(X) equals ln ln X+γ+(1/2)ln(6/π²)+o(1), not the source's 2 ln ln X. The exact 601 denominator fences are independent of this asymptotic real size. In particular slow growth of the product does not prove that 21 is its last integer prefix.

## Further corrections to the source

The partition-number rapidity (1/2)ln p(n) has leading coefficient π sqrt(n/6), not π sqrt(n/6)/2, by the Hardy–Ramanujan asymptotic. Also H(T^op)=H(T) for *every* tournament, by reversing each path, not just self-converse tournaments. These corrections remove spurious numerical premises without claiming a proof of any forbidden value, ordinary Collatz or Gilbreath.

## Archive connections
- [Mantissa law under critical moment weighting](https://github.com/eliottcassidy2000/math/commit/4abf27d270133b99766ab12587988435a58cbc7f): changing measure changes the phase profile. Here natural-counting and harmonic weighting give entirely different limits.
- [Radix-sensitive Benford prime-phase walk](https://github.com/eliottcassidy2000/math/commit/6c437dc8463fc754b3a53cd5b08ed2aeb344e13a): mixing a random product's phase is a different operation from counting all consecutive integers. Irrationality is used there on an actual rotation, not to justify the false source assertion here.
- [Ferrers log-density crossing law](https://github.com/eliottcassidy2000/math/commit/8d45d0ef03e8c00cc0ecd294935299330bef23fb): preserve the measure's density through a log-coordinate map; an absolutely continuous phase need not be uniform.
- [Peer sparse geometric sampling coupling](https://github.com/eliottcassidy2000/each-problem/commit/bdebd158c68ee5329e866b0b8748fc106a38d7c1): sparse random-scale sample coupling needs its own assumptions. The present rotation family is for deterministic counted prefixes, not an orbit mixing or independent-label theorem.

No audio is requested or needed; the result concerns arithmetic sampling of real logarithms. No external publication made.
