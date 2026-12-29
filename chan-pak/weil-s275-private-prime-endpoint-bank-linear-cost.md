# S275 / transfer 645 — private-prime endpoint banks have linear maximum order

Chronological index 5292, Session241 (00-navigation/S241.md), frozen math 7aa86d85a019c1b5744e217af7c38e608234b470. [THM-5103](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5103-faithful-fermat-path-count-arithmetic-and-sharp-coprime-bank-cost.md) proves that a multiplicative encoding reflects divisibility iff each weight has a private prime factor, and that preserving numerical gcd/lcm requires pairwise coprime weights; it gives the sharp exponential Fermat-bank cost within endpoint reversals when numerical gcd/lcm are required. New: sharp maximum order of *divisibility-only* endpoint-reversal banks, and a quadratic total-order bank. This is a structural alternative to demanding Fermat-prime or pairwise-coprime behavior.

Let E_(a+2) be the endpoint-arc reversal of a transitive tournament, whose inherited count is w_a=2^a+1, a>=1. A finite set A of distinct positive exponents is called private if every w_a has a prime divisor absent from every other w_b for b in A. This is exactly the condition for a faithful product-divisibility embedding by THM-5103.

## Characterization

A is private iff:

1. no distinct a,b in A satisfy b/a an odd positive integer; and
2. if 3 belongs to A, it is the only odd exponent in A.

Necessity: a proper odd multiple gives divisibility of 2^a+1 into 2^b+1; and w_3=9 has only the prime 3, which divides every w_b with odd b. For sufficiency use the classical Bang–Zsigmondy theorem for the pair (2,1): for every n>=2 other than n=6, 2^n-1 has a primitive prime factor of multiplicative order n modulo that prime. For a!=3 apply it to n=2a; the primitive prime satisfies 2^a=-1 mod p, and divides 2^b+1 iff b/a is an odd integer. Thus it is private under (1). For a=3, condition (2) gives its private 3. This is an application of the classical primitive-divisor theorem, not a new proof or a claim that any w_a is prime. In particular it uses no hypothesis about the number of Fermat primes.

## Sharp maximum exponent

Let K(N)=maximum size of a private A contained in {1,...,N}. Then

    K(1..8) = (1,2,2,3,3,3,4,5),
    K(N)=N-floor(N/3) for all N>=9.

Proof: partition 1..N into chains {j,3j,9j,...} with j not divisible by3. Condition (1) permits at most one chosen exponent in each chain, hence the upper bound N-floor(N/3). For N>=9 the whole interval floor(N/3)+1 .. N has no odd-multiple pair and excludes 3, so attains it. At N<=8, for N>=5 no bank that chooses a member of the chain of 1 can also choose the singleton odd chain of 5: its member is 1 or3; the first violates (1), the second (2). This lowers the bound by one at N=5..8. Attainments: {1}, {1,2}, {1,2,4}, {2,4,5,7}, {2,4,5,7,8}, respecting their respective ceilings (K6=3). Thus the minimum maximum exponent of a k-gadget bank is 1,2,4,7,8,9 at k=1..6; for k>=7 it is floor((3k-1)/2). The minimum maximum *tournament order* adds 2.

At k>=7 the interval at the sharp ceiling has exactly k members. Its total order is sum(a+2)=k(2N-k+5)/2=k²+O(k); at k=6 the interval4..9 works. Any private bank has at most one member in each 3-chain, so writing the selected exponents in increasing order, the i-th is at least the i-th positive integer not divisible by3. The resulting total order is >=3k²/4+O(k), proving quadratic rather than exponential optimal scaling. The exact total-order minimizing bank is not classified here; the sharp statement is the minimum maximum order.

Contrast with the source's pairwise-coprime bank, whose maximum order is 2^(k-1)+2 and total order at least 2^k-1+2k. The exponential cost is therefore a cost for preserving numerical gcd/lcm, not for faithful multiplicative order/divisibility itself.

## Factorization-free decoding — physical counts

For a fixed private A and exponent vector e, take the ordinal sum of the endpoint reversals E_(a+2), each repeated e_a times. The Hamilton count is X=prod w_a^{e_a}. The exponent e_a is exactly the largest t with w_a^t dividing X: a private prime of w_a has valuation in X exactly e_a times its own valuation, which precludes t>e_a. Neither a primitive divisor nor a factorization of X needs to be found to run this decoder on the promised image. The same formula on an arbitrary positive integer tests whether its decoded vector multiplies back to it. Internal meet/join/divisibility thus transport faithfully even though numerical gcd and lcm generally do not. Example A={4,5,6,7,8,9}, all private by the theorem; it is a six-prime-name bank on at most 11 vertices per generator (total51). It does not require six Fermat primes; two generators need not be coprime. The ordinal sum is not a strongly connected tournament in general.

## Exact finite checks

For each N=1,...,16, factor the small integers 2^a+1 by trial division, enumerate every nonempty subset of a<=N, and test whether each selected weight has a prime absent from all others. Exact maximum sizes: 1,2,2,3,3,3,4,5,6,7,8,8,9,10,10,11. These support the small ceiling table; the all-size characterization is the above classical primitive-divisor deduction. Selected maximum-size minimum sums can be substantially below the upper interval construction, e.g. at N=9 a six-generator bank has total order47. No exact global sum-min claim.

## Connections

- [Faithful Fermat arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5103-faithful-fermat-path-count-arithmetic-and-sharp-coprime-bank-cost.md) distinguishes private factors from pairwise disjoint support.
- [Strong fan divisor lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5104-strong-fan-divisor-lattice-chart-and-totient-predicate.md) transports an internal lattice while losing numerical lcm.
- [Shifted-product inverse and thin arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5105-two-burst-shifted-product-inverse-and-exact-dyadic-coverage.md) retains a factorization-free decoder in a different physical language.
- [Peer prime-order penalty clock](https://github.com/eliottcassidy2000/each-problem/commit/39f34ebc52ea8ab7b1853ecb7eba9236cd98b65c) has an exact Mersenne/Fermat recognizer via multiplicative order; here the primitive order permits a much denser weight bank without requiring the weights themselves prime.

This sharpens a particular Chan–Pak arithmetic grammar. It does not prove pointwise target realization, unrestricted Chan–Pak, or the conjecture of exactly five Fermat primes.
