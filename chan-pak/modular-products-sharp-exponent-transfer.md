# Products of crossing and disjoint seams retain all logarithmic dimensions up to loglog loss

Fix nonnegative integers a,b, with a+b>0. Join a independent copies of the [crossing two-edge gadget](two-crossing-seams-cubic-log-spectrum.md) and b [disjoint one-edge gadgets](nonoverlapping-sparse-feedback-density.md), putting the components in a transitive order. This uses 2a+b backward arcs. The following stronger lower bound for the class with s fixed backward arcs is available by controlling collisions with variable-size one-edge factors:
```
|S_s(X)| ≥ (log X)^(s+1) / (log log X)^(s−2)       for each fixed s≥2,
```
with an implicit positive constant depending on s. More precisely, the argument here asserts the case a=1 and b=s−2. For general a no independent logarithmic factor is claimed.

**Size allocation.** Allocate half of log X to the crossing gadget. The cubic theorem gives a set A of order (log X)^3 distinct integer values α≤√X. Choose the remaining b independent one-edge factors 1+2^ℓ with ℓ a distinct prime in [c log X, 2c log X], where c>0 is small depending only on b. The prime number theorem gives order log X/log log X choices of ℓ. The ordered join multiplies the α and the selected factors, and c makes every result ≤X.

**The marker does not need to be disjoint from the crossing gadget.** For each odd prime ℓ in the chosen interval let q_ℓ be a primitive prime divisor of 2^(2ℓ)−1. Such a divisor exists by [Zsigmondy's theorem](https://zenodo.org/records/2131326) for ℓ>3. It divides 1+2^ℓ, has ord_(q_ℓ)(2)=2ℓ, and cannot divide another factor 1+2^ℓ′ in this bank: that would require ℓ|ℓ′. The markers are distinct, but α may contain any of them. Since q_ℓ≥2ℓ+1, the size of α alone would only bound their number by O(log X/log log X), not enough. Instead use the coprime residual factors (1+2^ℓ)/3. For different odd prime exponents ℓ,ℓ′>3, gcd(1+2^ℓ,1+2^ℓ′)=3 and v_3(1+2^ℓ)=1; the residual factors are pairwise coprime and each is ≥exp(Ω(log X)). These residuals are the stronger markers and do not require Zsigmondy.

If an output H has several possible selected factors, every selected residual must divide H. Their pairwise coprimality and size imply that at most O_b(1) residual factors from the bank divide a given H≤X. Hence H has only O_b(1) possible choices for the b factors, and after choosing them its α is forced. The number of distinct products is thus at least a constant times |A|(log X/log log X)^b.

This gets exponent s+1 up to logarithmic losses for s≥2. For s=2 it recovers the cubic theorem. It isolates a concrete next question: can two crossing gadgets be made independently readable from their product, so each overlapping pair buys an extra exponent?
