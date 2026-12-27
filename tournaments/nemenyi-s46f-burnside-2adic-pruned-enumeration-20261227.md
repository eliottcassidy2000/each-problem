# Exact fixed-bit compiler for the odd-partition Burnside sum

[Opus S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5) compared DP and CRT for A000568. Instead of computing all digits, prune symbolically for fixed low-bit depth k. For odd partition lambda=(a_1,...,a_r) of n let z_lambda=prod a_i * prod_j m_j!, t=(n-r)/2+sum_{i<j}gcd(a_i,a_j). The Burnside sum is A000568(n)=sum_lambda 2^t/z_lambda: even permutation cycles cannot preserve a tournament (antipodal pairs are reversed), odd cycles have t pair orbits, each permitting two orientations.

For n>=3 each term divided by 2^floor(n/2) is 2-adically integral. Its exact valuation is
v=sum_{i<j}gcd(a_i,a_j)-floor(r/2)-sum_j v2(m_j!).
Since prod m_j! divides r!, a uniform lower bound is
v>=binom(r,2)-floor(r/2)-r+s2(r),
where s2 counts binary ones. For r=1 value is 0. For r=2 distinct parts gcd>=1 gives v>=0; when equal a_1=a_2>=3, v=a_1-2>=1. For r>=3 the bound is nonnegative (r3>=1, r4>=1, then grows quadratically). Thus for every k only O(sqrt(k)+1) part counts are relevant, independent of n. Discard any partition with lower bound >=k; in the remaining fixed number of parts compute exact v and discard if v>=k. For kept terms strip the powers of two from z_lambda and invert the odd denominator mod 2^k. Sum 2^v/z_odd mod 2^k. This exactly gives A000568(n)/2^floor(n/2) mod 2^k, no large CRT or huge intermediate factorials; enumerating fixed length r has O(n^(r-1)) candidates. Additional gcd excess may prune before finishing a partition. This is a fixed-bit algorithm polynomial in n, not a subexponential full-digit algorithm.

For k=1 and even n>=4 only distinct two-part coprime odd partitions contribute, giving normalized parity phi(n)/2 mod 2. For odd n only one part contributes, giving odd normalized value. The general k algorithm extends these lower-bit observations independently of the existing sixth-bit specific work.

Replay: n=3..50, k=1..8 (384 exact checks). Enumerate odd partitions, sum integer Burnside numerators n!/z * 2^t and compare truncated sums modulo 2^(k+floor(n/2)+v2(n!)); all pass. Normalized residues mod256 at n=10,20,30,40,50: 30,188,228,64,238. The nonnegative valuations explain pruning after dividing by the common power, without treating an even denominator as invertible.

Parallel: [the fixed-order cumulant jet](https://github.com/eliottcassidy2000/each-problem/commit/6c4ba75374e25df2dd7fd4ae16b2581acf6aad45) uses degree truncation in a different register; here low-bit precision induces its own bounded rank of partition lengths. See companion S46g for the opposite end of the Burnside sum (real-size asymptotics).
