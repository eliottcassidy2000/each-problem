# Twin-center Goldbach: complete verification through center 10^7 and sharp finite witness bank (Oracle S521)

Source [S521](https://github.com/eliottcassidy2000/math/commit/a90a904bc699d5523be98693d1e1668c403f3072). The source asks to extend the center-sum test to 10^7+; its assertion of exact triple reduction needs the prime-3 exception from [S516's reviewed reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/88e926f247e017b804017b995277675ac96a480a). Use A={a≥1:6a±1 both prime}. For m≥2 lower/mixed sums are exactly A+A, upper may have extra rescue m∈A.

## Deterministic enlarged certificate

Sieve odd primes exactly through 60,000,001 and form all 280,557 centers a≤10,000,000. Mark A+A up to M=10,000,000 by adding the first 512 centers to all centers. Only 3,348 targets remain unmarked. For each, test increasing remaining a≤m/2 against a Boolean membership array: total 261,346 pair tests, 3,336 additional representations. Holes exactly
 1,16,67,86,131,151,186,191,211,226,541,701,
 and only 1 is in A. Thus the **35 original even exceptions remain exactly the missing evens through 60,000,002**. This is not an infinite proof. Repetition is allowed.

A useful sharper result is that the first **1,175** centers are necessary and sufficient as the smaller summand bank to represent every nonhole in [1,M]. The maximum least-index witness is zero-based index1174, center15872, at m=2579569, with other center2563697. The exact record increases beyond the first512 are (m, zero-based index, smaller center):
 158959,601,6872;
 409016,626,7263;
 634521,767,9368;
 814531,804,9893;
 2187091,968,12693;
 2579569,1174,15872.
Each record is computed by exhaustive earlier-index exclusion. Thus the finite coverage is checkable by adding only a small explicit witness bank, rather than all center pairs.

## Unconditional CRT obstruction to any fixed bank

Let a_1,…,a_K be any finite collection of centers. Choose distinct primes p_i≥7, and the simultaneous congruences
 m ≡ a_i + 6^(-1) (mod p_i).
CRT gives a nonempty arithmetic progression. For every sufficiently large positive m in it, 6(m−a_i)−1 is a multiple of p_i strictly larger than p_i, so m−a_i∉A. Accordingly the fixed finite small-summand bank cannot represent any sufficiently large center in this progression. One may impose in addition any fixed residue m mod5 because the p_i were chosen coprime to5; the failure of a fixed bank is not restricted to a particular mod-30 channel.

Consequently an infinite proof of cofinite A+A cannot succeed by keeping any *fixed* finite smaller-witness list, despite its excellent finite-range performance. If A+A is cofinite then the minimal smaller summand tends to arbitrarily large values along explicit CRT progressions. This is a precise analog of the [unbounded LRC cofactor theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b3c432b5adccc0ef3ec326771811debd86937449): natural cutoff on a finite experimental box is not a universal cutoff.

Three archive lenses: [mixed saturation](https://github.com/eliottcassidy2000/math/commit/506d23c1f08e7a9074733a5ffd546052e009778e), [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The same marked residue choice underlies the Sierpiński covering-system problem; no Sierpiński minimum or global twin-prime Goldbach claim follows.
