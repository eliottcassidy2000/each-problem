# Why an algebraic factorization attack cannot settle the five Sierpiński holes

Current primary status: [PrimeGrid's Seventeen or Bust project](https://www.primegrid.com/forum_thread.php?id=13913&menu=top), checked 30 December 2026. Five smaller multipliers remain: 21181,22699,24737,55459,67607. The exact exponent prime witnesses are still missing. No assertion of minimality is made.

## Exact positive and negative controls

For k=78557 the divisibility residues (prime, ord_p(2), exponent residue) are:
(3,2,0), (5,4,1), (7,3,1), (13,12,11), (19,18,15), (37,36,27), (73,9,3).
Exhausting the 36 residue positions gives coverage (checked directly by modular multiplication), and every divisor is strictly smaller than k*2^n+1 for positive n. Thus 78557 is Sierpiński, independently of the minimum question.

The five remaining k factor as 59*359, 22699 (prime), 29*853, 31*1789, 67607 (prime). Trial division confirms each displayed factor prime. Also 78557=17*4621 with both factors prime.

## Universal irreducibility on all exponent progressions

For **each of these six multipliers**, every r>=0 and d>=1, the rational polynomial
f_{r,d}(X)=k*2^r X^d+1
is irreducible over Q. Indeed its reciprocal X^d+k*2^r is Eisenstein at *any* odd prime dividing k exactly once. In particular the entire progression n=r+dm has no nontrivial symbolic factorization in X=2^m, even after arbitrary further monomial refinements of the progression. More generally its reciprocal composed with any monic integral h(X) congruent to X^s mod that prime and with h(0) divisible by it remains Eisenstein (constant h(0)^d+C has valuation one for d>=2; for d=1 additionally require h(0)+C not divisible by p²). This separates the algebraic branch mechanism from the actual arithmetic covering problem: **the same universal irreducibility holds for a known Sierpiński number**. It cannot imply that a prime term exists.

There is a useful quantitative distinction from the linked [Fermat–Weber quintet source](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/introduction.tex): its octic has a rigid specialization factor-degree spectrum, whereas here all monomial progression polynomials are irreducible but may specialize to composite integers on an entire dyadic orbit. The existing [period gcd barriers](https://github.com/eliottcassidy2000/each-problem/blob/main/sierpinski-78557/lcm-gcd-period-barriers.md) and [forced signed prime digits](https://github.com/eliottcassidy2000/each-problem/blob/main/sierpinski-78557/forced-signed-prime-crt-digit-lower-bound.md) operate on that actual orbit, not on the polynomial. This is an explicit obstruction to transferring a generic irreducibility result into a Sierpiński primality proof.

Next actual minimum target: five Proth certificates (one per unresolved k); neither absence of finite covers of bounded complexity nor polynomial irreducibility is sufficient. For n>log2(k), a single certified witness a with a^((N-1)/2)=-1 mod N proves N=k*2^n+1 prime by Proth's theorem. For these k, n>=2 and N not divisible by 3, N=5 mod12 so base 3 has Jacobi symbol -1. The hard remaining step is finding a passing exponent; a failed congruence is not progress toward a proof of nonexistence of a prime.
