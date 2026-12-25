# S116j8 transfer 671: the perfect triangular Cayley numerator has a sharp three-point cutoff

[Archive S116j8](https://github.com/eliottcassidy2000/math/commit/a4ad4118853a69066842edfe9fc0dcd8665b281e) juxtaposes 7, the triangular perfect number 28, the Cayley address and the octonion imaginary dimension. Its claim that five is the only number whose reduced Cayley coordinates are both prime requires restriction to odd indices: for even n the two coordinates are n−1 and n+1, so this is exactly the twin-prime condition (e.g. n=4 and 6). Here is a precise unconditional uniqueness result for the perfect-number setting, including hypothetical odd perfect numbers.

Let n≥2, P=T_n=n(n+1)/2 and let a/b be the reduced Cayley address (n−1)/(n+1). Write Ω for the number of prime factors with multiplicity, Ω(1)=0.

**Theorem. If P is perfect and Ω(a)≤2, then n=3,7,31 and P=6,28,496 respectively.** Conversely these three indices satisfy the conditions. In particular among triangular perfect numbers:
- both reduced address coordinates are prime powers (>1) exactly at n=7, with (a,b)=(3,4);
- a is semiprime exactly at n=31, with (a,b)=(15,16);
- a hypothetical odd perfect triangular number would require a multiple of four with at least one odd prime factor in a, hence Ω(a)≥3.

## Even P: exact factor fence

For completeness, the elementary Euclid–Euler argument is sufficient. Write P=2^c m, c≥1 and m odd. Multiplicativity of σ and σ(P)=2P give (2^(c+1)−1)σ(m)=2^(c+1)m. Set D=2^(c+1)−1; coprimality yields m=Db. Thus σ(m)=m+b. If b>1, m,b,1 are distinct divisors, contradiction. So b=1, D is prime, and p=c+1 is prime because 2^p−1 would factor for composite p. Conversely these are perfect whenever D is prime. Since T_n strictly increases, n=2^p−1.

The reduced address is a/b=(2^(p−1)−1)/2^(p−1); here b denotes the address denominator anew. At p=2,3,5 the numerators are 1,3,15. If p≥7, r=(p−1)/2≥3 and
a=(2^r−1)(2^r+1).
The factors are odd coprime integers >1. If r is odd the second factor is divisible by 3 and >3, while if r is even the first is divisible by 3 and >3. Thus at least three prime factors are forced, proving the even case without any assertion about how many Mersenne primes exist.

More generally if p−1=2^s t with t odd, the address numerator splits as
(2^t−1) ∏_(j=0)^(s−1) (2^(2^j t)+1),
with pairwise coprime nonunit factors (the first is 1 at t=1). If t>1, every factor with j≥1 is >1, and j=0 is divisible by3 and >3, giving Ω(a)≥s+2. For t=1 the s Fermat-number factors give Ω(a)≥s. This counts literal independent prime ports, not prime numbers conjecturally present.

## Hypothetical odd P: exact parity and factor rails

For odd perfect P, v₂σ(P)=1. For odd q, σ(q^e) is even iff e is odd, so exactly one exponent is odd. Its prime q and exponent e are each 1 mod4: if q≡3 mod4 the pairs of terms in its divisor sum are divisible by4, and if q≡1 mod4 its divisor sum is e+1 mod4. All other prime exponents are even. In particular P≡1 mod4.

The residues of T_n for n=0..7 mod8 are 0,1,3,2,2,3,1,0 mod4. Hence n≡1 or6 mod8. In the latter case the two coprime odd factors n/2 and n+1 of P are each 3 mod4. Neither can be a square, which is impossible because exactly one coprime factor can contain the unique odd-exponent prime. Therefore n≡1 mod8 and either n or (n+1)/2 is a square. This is a stronger condition than simply looking for odd triangular values.

For this odd n, the reduced numerator a=(n−1)/2 is divisible by four. If Ω(a)≤2, then a=4, n=9, P=45, not perfect. In fact a cannot even be a pure power of two: if a=2^h, h≥2, the two possible square conditions are x²=2^(h+1)+1 or x²=2^h+1. For odd x≥3, a nontrivial power of 2 equal to (x−1)(x+1) requires the two consecutive even factors to be 2,4, so x=3 and the power is 8. Thus n=9 or17. Direct σ(45)=78 and σ(153)=234 correct neither to twice the number (90 and 306). This proves the stronger odd-address exclusion, and the theorem.

For further local tests the marked alternatives are n=x² with B=(x²+1)/2 (all odd prime factors of B are 1 mod4), or (n+1)/2=y² with n=2y²−1 (all prime factors of n are 1 or7 mod8 by the quadratic character of 2). In the second rail the unique odd-exponent prime is necessarily 1 mod8. These restrictions are necessary but do not exclude every possible odd triangular perfect number.

## Physical and historical translations

- [Octal H-spectrum and triangular tile-count](https://github.com/eliottcassidy2000/math/commit/7a3a1884dc42ea1329dc9576cd78a0aece4917b3) identifies T_(t−2) as the binary tiling exponent. Applying the theorem to this count gives the exact orders t=5,9,33 where a perfect exponent has reduced index-address Ω≤2, even allowing hypothetical odd-perfect exponents. This is an exponent statement, not a count of Hamilton paths or a claim that a metagraph is perfect.
- [Mersenne mantissa rays and perfect-number neighbors](https://github.com/eliottcassidy2000/math/commit/328a48e6ce71af7166f4b17907691d8a80050668) gives physical strong Hamilton witnesses on either side of half a perfect number; here factoring the index rather than the count produces an exact prime-port obstruction.
- [Cayley geometric prime-power gap archive](https://github.com/eliottcassidy2000/math/commit/d7fddf9139fe3baf0010367c697cea84241148d0) motivates distinguishing adjacent prime-power coordinates from arbitrary consecutive prime powers. The present proof is ordinary exact integer factorization, not an inference from the finite search in that archive.
- [Peer Jacobsthal prime birth grammar](https://github.com/eliottcassidy2000/each-problem/commit/b815ce4b3518cea4855068a6a1ed402f4a401019) keeps ordered prime factors as actual marks in the divisibility gate. The perfect triangular index has a different exact factor grammar, and the factor fence shows why the 7/31 pair really is distinguished under this observable.
- [Curvature/duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md): independent coordinates must stay separate. This does not solve odd perfect numbers, Fermat-prime finitude, Pollock, or the general Hamilton spectrum.

The elementary certificate for the three examples is σ(6)=12, σ(28)=56, σ(496)=992. No truncation of the perfect-number search is used.
