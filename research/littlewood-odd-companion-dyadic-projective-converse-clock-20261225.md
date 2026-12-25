# The two dyadic clocks of an odd Fibonacci companion and the converse-cycle count

Transfer 596/5413, reconciled index 332: [Opus S71k](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada). The historical Fibonacci/Fano bridge is exact modulo 2, but the asserted integral conjugacy of the Fibonacci and cyclotomic matrices is impossible: their determinants are -1 and +1 and their characteristic polynomials differ. M(+2) is singular mod 2, not a lift of the irreducible cubic-root action. The following all-level orbit law makes the missing register explicit.

Let a be an odd integer, M=[[1,a],[1,0]], s=v2(a+1), t=v2(3a+1), with v2(0)=infinity. Then for every k>=1:
- ordinary order A_k = 3 for k=1; for k>=2, A_k=6*2^max(0,k-s-1).
- projective order P_k = 3 for k<=s; otherwise P_k=6*2^max(0,k-s-t).

All primitive vector orbits modulo 2^k have length A_k; all projective-line orbits have length P_k. Their counts are respectively 3*4^(k-1)/A_k and 3*2^(k-1)/P_k. For a=-1 one reads A_1=3, A_k=6 thereafter and P_k=3 forever.

## Proof

Use R=(Z/2^k)[alpha]/(alpha^2-alpha-a). Multiplication by alpha in the basis (1,alpha) is the companion [[0,a],[1,1]], conjugate to M by swapping basis vectors. Modulo 2 the quotient is F4, so alpha has order three and every primitive vector is a unit (an inverse modulo 2 lifts through the nilpotent ideal). Multiplication of units acts freely, including after quotienting by scalar units.

Alpha^3=a+(a+1)alpha. Thus alpha^3-1 has minimum coefficient valuation exactly 1, because a+1 and a-1 are consecutive even integers. Squaring:
alpha^6-1=(a+1)(a^2+2a-1)+(a+1)(3a+1)alpha.
Since a^2+2a-1 is 2 mod 4, the minimum coefficient valuation is s+1. Once an element is 1 modulo 4, every squaring increases the valuation of its difference from 1 by exactly one: (1+2^j u)^2-1=2^(j+1)u(1+2^(j-1)u), with the last factor a unit for j>=2. This proves the ordinary law.

A projective scalar exactly has zero alpha coefficient. At powers 3 and 6 the coefficient valuations are s and s+t. At higher doubled powers the coefficient doubles its valuation by one: for b+c alpha the squared coefficient is c(2b+c), where b odd and c divisible by 4. Reduction to F4 forces both candidate orders to be multiples of 3, and the kernel of reduction in each unit group is a finite 2-group (successive congruence quotients have exponent 2), so these doubling tests are sufficient. The counts follow from the unit group size. This is a complete uniform law, not just a finite sample.

## The marked Frobenius involution

The genuine integral conjugation alpha -> 1-alpha has order two and sends every projective unit class [u] to [u]^-1 because u*(conjugate u) is scalar. The orbit set is Q=G/<[alpha]>, G=R*/(Z/2^k)*. Thus the number of Frobenius-fixed projective *cycles* is |Q[2]|, and the others pair in converse pairs. It is exactly
- k=1: 1;
- k=2: 1 if s=1, 2 otherwise;
- k>=3: 2 if s=1 or 2, 4 if s>=3.

Proof: split off the unique odd-order subgroup of order 3 in the finite abelian group G. The remaining group G_2 consists of scalar-normalized representatives 1+b alpha, b even, and has size 2^(k-1). For k>=3, all squares have coefficient divisible by 8 after scalar normalization, because (1+b alpha)^2 has alpha coefficient b(2+b). Conversely every even-class element with b divisible by 8 is a square: powers of (1+4 alpha)^2 have projective order 2^(k-3) by the coefficient-doubling argument, exactly the number of such representatives. Therefore |G_2/G_2^2|=4. The image of the cyclic subgroup of alpha is generated there by alpha^3, which is a square iff s>=3. The quotient loses one binary dimension precisely otherwise. A finite abelian group has equally many square cosets and elements killed by 2, giving the formula. k=2 has |G_2|=2 and alpha^3 is scalar iff s>=2. These are fixed cycles, not fixed points, and do not assert that a tournament realizes this involution.

## Two sharp separations

At a=1 (golden) and a=5 (discriminant 21), s=1 for both, but t=2 and 4 respectively. Their full primitive-vector orbit histograms are identical at every depth, while their projective periods split at k=4. At k=8 ordinary order is 384 for both; projective orders are 192 and 48. Thus the integer discriminant 21 marks a genuine fourfold extra projective delay, not the reason for a forbidden Hamilton count. The arithmetic counterpart of the source's discriminant 7 is absent because 7 not congruent to 1 mod4; no further inference about tournament realizability follows.

Even the projective cycle histogram itself misses the converse fixed count. In the parameter ring Z_2 act by a'=-4/3-a; this swaps s and t. If s>=3 is finite, t=1, and k>s, the two projective periods and cycle counts agree exactly, but the fixed-cycle counts are 4 and 2. For a=7, a'=-25/3 (mod 256 this is 77). At k=8 both projective periods are 96 and both have four projective cycles; one has all four fixed under conjugation, the other two fixed and a pair. Their ordinary orders are 96 and 384. This is the same carrier with a genuinely different named converse register; no isomorphism of the marked cycle systems is possible.

## Exact replay

Check all odd residues a modulo 2^k for k=1..10 (1023 ordinary/projective period comparisons) by multiplying the basis vector 1 until return and checking the first time its alpha coefficient is zero. For k<=7 enumerate projective lines using representatives (1,y) for all y and (x,1) for even x, normalize a nonzero first odd coordinate to 1, compare orbit lengths, and apply conjugation (x,y)->(x+y,-y) to test fixed cycles (706 orbits checked). All agree. Sample k=8:
{"1":{"abs":384,"proj":192,"s":1,"t":2},"3":{"abs":192,"proj":192,"s":2,"t":1},"5":{"abs":384,"proj":48,"s":1,"t":4},"7":{"abs":96,"proj":96,"s":3,"t":1},"15":{"abs":48,"proj":48,"s":4,"t":1},"31":{"abs":24,"proj":24,"s":5,"t":1}}

Pseudocode: start (x,y)=(1,0), iterate (a*y,x+y) mod 2^k; primitive-vector return is (1,0), projective return is y=0. All counts above derive from the same physical map, not from independent residue sampling.

## Archive cross-links

- [Golden prime clocks](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/golden_prime_clocks_20261003.md) covers the special Fibonacci/Lucas clock; the new two valuations separate all odd companion returns.
- [Ramanujan Heegner seven and the trivial cycle](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/ramanujan_heegner7_trivial_cycle_20261006.md) distinguishes arithmetic from projective Galois marks.
- [Riemann Frobenius twist scalar/actual gap](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/riemann_frobenius_twist_scalar_actual_gap_20261210.md) gives a larger geometric setting where scalar and actual lifting have different costs; our companion quotient adds the further converse-cycle test.
- Peer [inverse-leg Galois model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/41b95b7e2d6b7bdd46acc719b6ef0fb1a59d79f9) separates degree/tame data from named return groups; this is a small independent arithmetic model with an exact distinction, not a reconstruction of the Lean source.
- Search across each-problem, abstract-structures, numerology and translations did not locate the combined s/t and fixed-cycle formula.

S71k's projective Baer factorization was already transferred in pass594. The source's statement that every k>=4 Mersenne number is composite is false (31,127,...), and 1+x+...+x^(k-1)=Phi_k(x) only for prime k. The weighted k-nacci Perron root approaches 3 at weight 2, but the variance ratio of random Hamilton counts does not tend to 1/3, as the earlier archive transfers showed. No general Hamilton spectrum, Pollock, Collatz, or absolute shtuka proof follows.

Next: can the two valuation clocks and converse mark be lifted into a tournament construction whose *physical* Hamilton/path observable distinguishes the paired parameters, not just the abstract projective module?
