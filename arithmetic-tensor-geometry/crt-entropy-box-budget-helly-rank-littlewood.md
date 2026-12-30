# CRT entropy is a bit budget, not an obstruction-rank exponent

Source [claude S601, HYP-2151](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68915-L68920). The proposed principle equating an iterated-log exponent to the rank of a minimal obstruction is a heuristic, not a theorem. The exact entropy ledger does support a useful finite-box result and a sharp distinction between point constraints and set constraints.

## 1. Named point-congruence certificates

For compatible point congruences x=a_i mod m_i, the simultaneous set is one residue modulo M=lcm(m_i), by generalized CRT. Against uniform residues modulo M its mass is exactly1/M and its information cost is log₂ M. If prime p has maximal exponent e_p across the m_i, this cost is sum_p e_p log₂p, not merely the number of distinct primes. Pairwise compatibility a_i=a_j mod gcd(m_i,m_j) is necessary and sufficient (choose the maximal exponent constraint per prime and apply CRT), so the Helly number for these point congruence sets is at most2.

For every fixed prime p and integer depth e>=1, x=0 mod p^e and x=p^(e−1) mod p^e form a minimal infeasibility witness involving just one prime and two constraints, but the common modulus cost e log₂p is unbounded. In fact their restrictions agree at all depths<e. Thus even the same obstruction rank and size need not fix its information depth.

For general modular *sets* the difference is even greater. Over a single prime p, the p allowed sets (Z/p)\{i} have empty intersection, and deleting any one restores its unique excluded residue. They form a minimal obstruction of size p in one prime channel. With p^e residue space the same construction gives unbounded size while the channel count remains one. If each modular allowed set is explicitly a product across prime slots, any global failure reduces to at least one slot failure, because choices across slots can be combined independently. Non-product sets can couple slots; the component hypergraph rather than a scalar rank records that dependence.

## 2. Exact weighted finite-box transfer

Let pairwise coprime positive moduli m_1,...,m_r have nonnegative functions f_i on their residue classes. Set F(x)=product_i f_i(x mod m_i) and M=product_i m_i. Its exact periodic mean is product of the separate means \bar f_i by CRT. For every box I of X consecutive integers,
\[
\left|\frac1X\sum_{x\in I}F(x)-\prod_i\bar f_i\right|
\le \frac MX\prod_i\bar f_i.
\]
Indeed write X=qM+r_0, 0<=r_0<M. Every full period contributes exactly M\bar F. The remainder has nonnegative total at most M\bar F, so its discrepancy from r_0\bar F has absolute value at most M\bar F. This relative error uses weights, not independent actual paths. The entropy budget is thus log₂ M compared with log₂ X. If M>=X, a delta function on one residue can yield a missing event or a large excess depending on the anchor; up to constants the information boundary is necessary in general.

The number of coordinate slots does not determine the relative-error scale. For one prime p, choose M=p^e with e depending on X (or any other parameter); the rank remains one while the ratio M/X changes arbitrarily. For example point mass 1/p^e can scale as any prescribed reciprocal power of loglog X by taking e near the logarithm in base p of that power. This synthetic observation does not dispute Tao's actual analytic bound; it rules out deducing a universal iterated-log exponent from channel count alone.

## 3. Concrete physical application: the joint 7/4 clock budget

In our [independently audited last-record/forward-survivor sieve](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08), a finite forward parity word with cumulative halvings K has physical odd cylinder modulo 2^(K+1); a specified reverse record word of depth d has a target mark modulo 3^d. They are coprime, so CRT gives one joint named cylinder with cost K+1+d log₂3. The support and proof of legality remain separate. In a seed box of length X it is the combined modulus 2^(K+1)3^d that controls finite-box error. With K<=7m/4 on a surviving 7/4 word and d up to almost log₃ X, the exact joint finite-depth estimate gives the previously proved harmonic charge bound. Above this depth the two-prime rank is unchanged, but the available information budget is exhausted and the tail must use new semantic information. This is a genuine arithmetic resource constraint, closer to the user's Tate/communication viewpoint, rather than an unexplained (loglog)^2 law.

The full point-vs-set distinction and weighted finite-box relative error are exact; the proposed identification of rank with Tao's iterated-log exponent remains unproved for the actual Lonely Runner obstruction. The synthetic one-prime statements concern modular constraint families and are not counterexamples to a specific analytic LRC estimate.
