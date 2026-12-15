# Quantitative freezing after an arbitrary genuine prime prefix

The [cooling construction](https://github.com/eliottcassidy2000/each-problem/blob/716f5b1cb57a656a7d80127c988206bf68db252b/gilbreath/anchored-moment-alias-keeps-genuine-prime-prefix.md) and [synthetic twin bridge](https://github.com/eliottcassidy2000/each-problem/blob/e7d1b38f8c8e197b9b2ebab1b7318bbc47e22d08/gilbreath/moment-alias-preserves-arbitrary-consecutive-prime-prefix.md) leave two quantitative questions: how late must the edit wait, and how large must the ramp scale be? Both admit explicit bounds.

Fix the genuine prime prefix and a finite wheel. Enlarge the wheel by the odd primes through 2m+3, where m is the moment cutoff. Let P be the product of all the resulting primes including 2. Append R−1,R+1 with R a multiple of P and R−1 larger than the last genuine prime. Both new labels are units for the wheel, their gap is 2, and the distance to the first can be taken at most P+1. Let s be the number of gaps through this synthetic pair. Append full gaps C,2C,… for C even, divisible by the required congruence modulus and all wheel primes, larger than the bridge and prefix gaps.

## Explicit cooling time

At row 2 all entries lie in [0,C] and the rightmost supported entry is 2 at index s−1. All entries to the right are zero. The strip persists, and the last entry stays 2. At distance r>0 to the left of that entry, suppose the right neighbor has already cooled to [0,2]. It has even parity, since only the first column has odd parity. That neighbor cannot be zero for r successive rows: by iterating the recurrence, a run of r zeros would force a zero at the persistent rightmost entry. Consequently, if the cell is above 2 it decreases by 2 at least once per r steps. Once it cools to [0,2], it stays there. Induction gives a sufficient common cooling time
```
T = 2 + s(s−1)/2 · ceil((C−2)/2).
```
At all rows at least T the leftmost entry is exactly 1. The actual cooling time may be much smaller.

## Late-edit amplification is a truncated Pascal sum

At dyadic depth n put the signed moment edit C z^(n−m)(z−1)^m at the end of the gap tape. Take n−m−s≥T and n sufficiently large for positivity. Following the public cooling construction, at time n−m−s compare the actual edited row with C times the quotient row whose first s entries have been reset to zero. The quotient apex is odd by the dyadic endpoint read, and is nonnegative. The two rows have error magnitudes at most (1,2,…,2,0,0,…) since the cooled left entry is 1. For each later step the error vector is bounded by applying I+shift, by the triangle inequality for absolute differences. There are m+s steps left and only the first s starting sites carry error, so the true edited apex is at least
```
C − 2 sum_(j=0)^(s−1) binom(m+s,j) + 1.
```
Thus C>2 sum_(j=0)^(s−1) binom(m+s,j) suffices, a polynomial bound in the moment order for fixed prefix length. The edit preserves moments of degrees <m and pointwise gap congruences; the labels after the bridge retain wheel units, and the common omitted-class proof for the quadratic suffix is unchanged. No actual consecutive-prime suffix is produced.

Exact fixture: the genuine prefix 2,3,5,7,11,13,17 ends at a non-twin gap, the synthetic bridge is 209,211, and with wheel through 7, modulus 64, m=3, C=6720 and n=8192, the strip cools by row 3268 and the apices are 1 and 6709. The next size question is the first *ramp gap*, not the two-label bridge: controlling C under wheel and moment requirements remains significant.

## Atlas and older tests
The [Pascal-wheel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-pascal-wheel-symmetric-monodromy.md) keeps address information. The same named-address discipline lets the final error budget count only the support of the cooled prefix.
- [Lonely-runner periodic sawtooth](https://github.com/eliottcassidy2000/math/blob/dbf9073f189293db2e02070a3ae83661bea7bd35/05-knowledge/results/lrc_q6_ratio_periodicity_macmini_0622s23.out): separate a periodic boundary term from a main ratio, rather than replacing it with an unbounded error.
- [Fibonacci-box K4 matchings](https://github.com/eliottcassidy2000/math/blob/c348170fd7158ae032f137b281c82f9bdb1277ac/07-reflections/fibonacci-boxes-farey-and-the-k4-matching-triple-opus-20260728.md): the two different realizations of the hypotenuse preserve their pairings; here the late pulse must preserve the specific width of its overlap with the cooled strip.
- [Sevenfold Paley coupling](https://github.com/eliottcassidy2000/math/blob/3792a3cf19088dd2b5b2d8c31c0f267f6df6f6cc/05-knowledge/results/chanpak_terminal_seven_nonuniform_contacts_20261114/SEVEN_ORBIT.md): homogeneous modules force a cofactor while named nonuniform contacts escape it. The analogous test is whether a fixed synthetic bridge can be replaced by actual intervening primes, a much stronger constraint.
