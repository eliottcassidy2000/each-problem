# The tournament-field F=U+S balance occurs only at orders 3 and 7

**Proved (using Bang–Zsigmondy), with an exact 3→5 multiplier heptagon contrast.** Let n≥3, m=binom(n,2) and N_n=2^m−1, the order of the multiplicative group of the field encoding the entire labelled binary tournament cube. Use the archive's [F=U+S convention](https://github.com/eliottcassidy2000/math/commit/db2050da6143cc3b73acea3112169e0425a1d015): F proper nontrivial divisors, U prime proper divisors, S squarefree proper nontrivial divisors. Then F=U+S iff n∈{3,7}.

## Divisor-lattice classification
For prime N the three counts vanish. For squarefree composite N, F=S and U>0, so balance fails. For a non-squarefree N with r prime factors of exponents e_i, the equality is
    product(e_i+1)=2^r+r+1.
For r=1 this forces e=3, for r=2 the product would be the prime 7, and for r=3 the only possibility is (2,1,1). For r≥4, the product is at least 3·2^(r−1)>2^r+r+1. Thus exactly prime, prime cube, and p²qr shapes balance. This uses the literal proper-divisor convention, not a sum-of-divisors identity.

## Why triangular exponents have no later balance
Write m=ab with a=floor(n/2), b=n for odd n and b=n−1 for even n. Then gcd(a,b)=1 and b=2a±1. Directly n=3 has N=7; n=4 has 63=3²·7; n=5 has 1023=3·11·31; n=7 has 2097151=7²·127·337. All primes named here are readily checked by trial division. For n≥6, except n=7, a≥3 and b≥5.

If either a or b is composite, tau(m)=tau(a)tau(b)≥6. By the classical [Bang–Zsigmondy theorem in base 2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/770F320F7419E0E8494A7D109AC2D9C9/S1446788715000269a.pdf/primitive_prime_divisors_and_the_mathbfnth_cyclotomic_polynomial.pdf), each divisor t>1 of m contributes a distinct prime of exact order t for 2, apart from the sole exception t=6. Thus N has at least tau(m)−2≥4 distinct prime divisors, excluding all balance shapes.

If a and b are both primes, both odd, the three divisors a,b,ab yield three distinct primitive primes. Suppose N had balance. It would have to be p²qr, so 2^a−1 and 2^b−1 must each have exactly one prime factor, since these two Mersenne numbers are coprime and there is a third primitive divisor at ab. A Mersenne number 2^h−1 with h≥3 cannot be a proper prime power: an even exponent contradicts 2^h−1≡7 mod8, and an odd exponent k>1 gives p^k+1=(p+1)(p^(k−1)−p^(k−2)+...−p+1), with the second factor odd and >1. Hence P=2^a−1 and Q=2^b−1 are distinct primes.

Neither can acquire extra valuation in N, except possibly P if P=b. Indeed (2^(ab)−1)/(2^a−1)=sum_(i=0)^(b−1) 2^(ai)≡b mod P, and the analogous quotient is congruent to a mod Q. Since Q>a and P>b for a≥5, neither is possible then; for a=3 we have b=5 or 7, and the latter is exactly n=7 already checked. Thus outside n=7 the third prime must be squared. But the remaining integer
    R=(2^(ab)−1)/[(2^a−1)(2^b−1)]
is 7 mod8, since a,b≥3 and the denominator is 1 mod8. It cannot be a square. Contradiction. This proves the all-order classification, without primality assumptions on the remaining Mersenne numbers.

## The actual seven-vertex norm lattice
At n=7, the field is F_(128³), its norm target F_128, and its multiplicative group has order
    128³−1=127·(128²+128+1)=127·7²·337.
The Zsigmondy prime orders for 2 are 3,7,21 on primes 7,127,337 respectively; 7 occurs twice because (2^21−1)/(2³−1) is divisible by 7 but not by 7² (or by the displayed factorization). The ten proper nontrivial subgroup orders of this cyclic group really are the p²qr archive's ten divisors. The seven squarefree and three squareful marks split exactly 7+3. Further, the norm kernel has order 7²·337, the base multiplicative group order 127, and they are coprime. Every subgroup order without 127 is in the kernel, every one with 127 maps surjectively. Among the ten proper directions these form two shores of five, joined by complementary divisors; the squareful marks 49 and 49·337 lie in the kernel, 49·127 in the other shore. This realizes the divisor split on the very tournament field, not on an unrelated numeral.

## Why 128−125=3 is literally a cycle seam
For odd multiplier A define the shortcut map T_A(x)=x/2 for even integers and (Ax+1)/2 for odd integers. A length-seven parity word with exactly three odd letters gives affine fixed point B/(128−A³), where B=sum_(odd positions j, zero-based) A^(number of later odd letters)·2^j. Up to cyclic shift there are exactly five words (35/7, since 7 prime). Their fixed numerators are:
| word | B at A=3 | B at A=5 |
|---|---:|---:|
| 0000111 |304|624|
| 0001011 |232|424|
| 0001101 |184|344|
| 0010011 |196|324|
| 0010101 |148|244|

For A=3 the denominator is 101: none is integral, as in the [archived rational cycle bank](https://github.com/eliottcassidy2000/math/commit/8bc3d1c905825978fd34774080e67aea75c12241). For A=5 the denominator is 3. Modulo 3 the three numerator terms are ±1 each; their sum vanishes iff all three signs agree. Since both 5 and 2 are −1 mod3, this happens iff the three cyclic gaps between odd letters are all odd. The only cyclic compositions of 7 into three positive odd parts are (1,1,5) and (1,3,3). They give genuine integer cycles
    13→33→83→208→104→52→26→13,
    17→43→108→54→27→68→34→17.
All arrows and stated parity are checked exactly. So at the *same seven-letter/three-odd pane*, changing the multiplier from 3 to 5 makes a proper counterexample to the analogous convergence assertion, by the near-cube denominator 128−125=3. The remaining three rational fixed points have denominator 3. This is not a counterexample to ordinary Collatz, nor does it prove ordinary convergence.

At n=5 the tournament cube has 1024 boards, only 24 more than 10³. Unlike 5, multiplier 10 is even and is not a parity-compatible shortcut of this kind. The proximity to a cube alone cannot manufacture a Collatz cycle. The archive [p²qr marked Kneser seam](https://github.com/eliottcassidy2000/math/commit/bba50001d219763be0aba5ec456f519e8781f1a6) retains which three of ten directions are squareful, and the [floor-factor seam](https://github.com/eliottcassidy2000/math/commit/db2050da6143cc3b73acea3112169e0425a1d015) retains the named complementary pairing. The actual seven-vertex multiplicative field group now instantiates those directions precisely. No Hamilton count, Fermat prime, or global Collatz proof follows from this balance.
