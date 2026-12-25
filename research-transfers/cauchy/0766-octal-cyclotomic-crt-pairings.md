# Transfer 766 — Octal prime slots read cyclotomic pairings, not a global common sign

Source [Opus S90bh](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be) frames odd primes by their four residues modulo eight. The actual quadratic-character table for (−1,2,−2) is (1,1,1) at 1; (−1,−1,1) at 3; (1,−1,−1) at 5; (−1,1,−1) at 7. In particular the archive's prose for the 3-slot was incorrect. Equal relative prime densities require the prime number theorem in arithmetic progressions, not merely Dirichlet infinitude. Here is a finite local/global theorem that needs neither asymptotic prime result.

Let N>1 be any odd integer. Let omega(N) count distinct prime divisors, and j count those congruent to 1 mod8. Then the number of ordered factorizations of X^4+1 into two monic quadratics in (Z/N)[X] is exactly
2^omega(N) 3^j,
and the number of unordered factorizations is 2^(omega(N)−1)3^j. No repeated-factor exceptions occur.

## Local and CRT proof

For odd p the four roots of X^4+1 are the primitive eighth roots of unity in an algebraic closure. Frobenius multiplies their exponents by p modulo 8. At p=1 mod8 all roots are individually rational, and the ordered partitions into two sets of size two number binom(4,2)=6. At the other three odd residues Frobenius has two distinct orbits of size two, so there are exactly two ordered factorizations. Because the polynomial is squarefree (derivative 4X³ has no common root), each such monic factorization lifts uniquely modulo all powers p^e: at each lift solve the factor correction using the coprime factors and a linear polynomial remainder equation. Every prime-power factorization reduces to one on this list. The Chinese remainder theorem makes the ordered choices independent over distinct primes, proving the product. Swapping the two factors acts freely, since equality would imply a repeated factor already modulo p. This proves the unordered count.

At a prime p≠1 mod8 the unique pairing reflects which square root exists:
* p≡3: a²=−2, factors (X²+aX−1)(X²−aX−1).
* p≡5: a²=−1, factors (X²−a)(X²+a).
* p≡7: a²=2, factors (X²+aX+1)(X²−aX+1).

These identities hold over any odd modulus whenever that same square-root equation is solvable. At p≡1 all three pairing forms exist. Over composite N a *single shared form* in this list exists iff every prime divisor lies among {1,3}, {1,5}, or {1,7} respectively. This follows from Hensel for the unit square roots and CRT, with the table above. Thus square-root sign choices may be incompatible across distinct odd-prime slots even though an actual quadratic factorization is always available. The prime-wise choices are data not seen by one scalar aggregate Jacobi symbol.

For example N=21 has neither global sqrt(−1), sqrt(2), nor sqrt(−2), yet
X^4+1=(X²+10X+8)(X²−10X+8) mod21.
The constant 8 is −1 mod3 and +1 mod7, and 10 simultaneously picks the square roots of −2 mod3 and 2 mod7. This is a literal mixed CRT pairing: the sign wall at 21 excludes the three uniform forms, not all local-to-global quadratic factorizations. It illustrates which extra data must survive in an odd-table wedge observer.

Replay: exhaustive coefficient enumeration for every odd N=3,5,...,151. Write the factors X²+aX+b, X²−aX+d; test bd=1, b+d−a²=0, a(d−b)=0 modN. All 75 modulus factorization counts agree exactly. No estimate about random primes enters this proof.

Three archive lenses: [skew residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [quadratic-character audit](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3), [Carmichael hidden Frobenius sheets](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/carmichael_frobenius_20261019/CARMICHAEL_POWER_RETRACTIONS.md). Compare Nemenyi's [absolute-shtuka specialization precision lemma](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5dfbb6f2fe54361a601fce5a7c0d27298f1d71bb), where lifting precision depends on discriminant. Here it is a unit and the coprime factors uniquely lift. The global mismatch is in the pairing type, not lifting failure. This is a finite CRT model only, with no inference of a global absolute shtuka or ordinary Collatz convergence.
