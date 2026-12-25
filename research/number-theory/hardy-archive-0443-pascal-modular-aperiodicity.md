# Pascal–Fibonacci alignment: aperiodic modular marks

Source [S88](https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052). Let m=k+1; the three strands are A_m=binom(2m,m)/2, B_m=binom(2m,m−1), C_m=binom(2m,m). The archive's period-24 statement for residues mod 2 and 3 is false globally.

## Exact dyadic marks

Kummer's carry count gives v2(C_m)=s2(m), the number of binary ones. Therefore A_m is odd iff m is a power of two. Since B_m=(m/(m+1))C_m, its valuation is s2(m)+v2(m)−v2(m+1). For even m this is positive. For odd m it is the number of ones above the terminal run of ones, hence zero iff m=2^j−1. C_m is always even for m>=1.

The entire interleaving has ones on just these two marked strands. They occur infinitely often but with zero density (O(log N) occurrences through N) and unbounded gaps. No eventual period is possible. In particular Pisano period 24 for Fibonacci mod 6 cannot be a common period of the two sequences.

## Exact ternary sparsity

Lucas's digitwise formula gives C_m nonzero mod 3 iff the base-3 digits of m are all 0 or 1, since adding m+m must have no carries. The same applies to A_m, as division by 2 is invertible mod 3. On 0<=m<3^r there are exactly 2^r such addresses. This strand has infinitely many nonzero terms but density zero. Consequently the full interleaving modulo 3 cannot be eventually periodic either: the corresponding arithmetic-progression subsequence of an eventually periodic sequence would itself be eventually periodic. More generally for any odd prime p, nonzero C_m mod p occurs exactly at digit words in {0,...,(p−1)/2}, giving ((p+1)/2)^r addresses below p^r and dimension log_p((p+1)/2).

## Alignment after normalization

With phi=(1+sqrt(5))/2, central binomial asymptotics and Binet give

sqrt(k)(phi³/4)^k a_(3k+j)/F_(3k+j) -> sqrt(5/pi) times (2,4/phi,4/phi²)_j.

The leading amplitude has three phases, not six. Fibonacci's negative conjugate contributes an exponentially small alternating correction. The raw ratio tends to zero. This is an actual asymptotic distinction between the growth clocks.

For comparison cycle independence at fugacity 2 is exactly I(C_m,2)=2^m+(-1)^m for m>=3, by the roots 2 and -1 of the two-state transfer; [the full conflict fence](https://github.com/eliottcassidy2000/each-problem/commit/98bc90f79d9bcff8a33a3b50f27eadf9399c011b) excludes such a full conflict cycle for m>=3. The actual forbidden H=7 is due to the whole cycle bank, not the impossibility of a selected K3.

The digit-carry sparsity is a literal register for comparing [conditional Collatz prefix quotas](https://github.com/eliottcassidy2000/each-problem/commit/d937156a76d5b5397fc4a4f029084e6c3065e822) with modular observations. It does not transfer their arithmetic winner condition or prove descent.
