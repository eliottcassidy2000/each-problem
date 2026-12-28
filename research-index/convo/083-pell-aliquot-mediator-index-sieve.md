# Corpus passage 83: the Pell mediator is not automatically an aliquot mediator

The square-sum construction in this passage has a genuine geometric infinite family, but removing the dyadic restriction changes the aliquot condition. We distinguish these two conditions and obtain a new necessary index sieve for the literal arithmetic family, and an unconditional uniqueness theorem for the prime-power square-sigma intersection.

Let u≥1, a=u+1, b=u², z=u(u+1). Then a+z=(u+1)², while b+z=u(2u+1). Since gcd(u,2u+1)=1, both contacts are squares precisely when u=w² and v²−2w²=1. Positive solutions are v_j+w_j√2=(3+2√2)^j, j≥1. The first mediator is (5,20,16); the next geometric one is (145,20880,20736).

However the requirement z=a+s(b), where s is the proper divisor sum, holds precisely when s(b)=b−1, equivalently σ(w_j⁴)=2w_j⁴−1. For j=2, b=2⁸3⁴ and σ(b)=511·121=61831, giving a+s(b)=41240, NOT 20880. Thus the Pell construction is geometric, not an automatically literal aliquot family.

## Exact necessary index sieve

If a geometric mediator on this family is also a literal aliquot mediator, then either j=1 or all the following hold:

    j ≡ ±1 (mod 30), gcd(j,77)=1,
    w_j=2m, every prime divisor of m is ≥37,
    m has at least two distinct prime divisors.

In particular the first possible further j is 29, and b≥w_29⁴>9·10^82. This is a necessary bound, not existence at j=29 or a global exclusion.

Proof. Write w_j=2^a m with m odd, a≥1 (all w_j even). The aliquot condition is

    (2^(4a+1)−1) σ(m⁴)=2^(4a+1)m⁴−1.

If m>1 and p|m, then σ(m⁴)/m⁴>1+1/p. The right-hand ratio is strictly below 1+1/(2^(4a+1)−1). Therefore p>2^(4a+1)−1. Also if m has only one prime divisor p, the ratio is less than p/(p−1). Together with the equation, a direct exact contradiction follows: σ(m⁴)/m⁴=(2^(4a+1)−m^(−4))/(2^(4a+1)−1) must exceed p/(p−1) when p≥2^(4a+1)+1. Indeed cross multiply, reducing to (p−2^(4a+1))m⁴>p−1, true since m≥p. Thus m>1 requires at least two primes.

The identity w_(2j)=2v_j w_j and v_j odd yields v₂(w_j)=1+v₂(j) because for odd j, w_j≡2 mod4 (iterate the Pell matrix modulo four). Also w_2=12 divides w_j whenever 2|j, since multiplying powers of 3+2√2 shows w_d|w_(ed). If j is even, its odd part m has prime 3, contradicting p>2^(4a+1)−1. Hence j odd, a=1. If m=1 then w_j=2, so j=1 by monotonicity; otherwise p≥37.

Modulo 31 the aliquot equation now requires m⁴=1, equivalent to m=±1, because the multiplicative group has order 30. Thus w_j=±2 mod31. Put √2=8 mod31, so the Pell unit becomes 19, whose order is 15 (direct modular powers). With y=19^j, w_j=(y−y⁻¹)/16. The equation w_j=±2 becomes y−y⁻¹=±32. Its roots are 19,−19⁻¹ or 19⁻¹,−19, since 19−19⁻¹=1 mod31. Only the positive powers 19,19⁻¹ belong to the odd-order subgroup; the negatives do not. Hence j=±1 mod15, and oddness upgrades this to ±1 mod30.

Further, w_7=80782 is divisible by 13 and w_11=93222358 is divisible by 23, so 7 and 11 cannot divide j by Pell divisibility. This proves the stated gcd condition. The next integer after 1 satisfying all the index congruences is 29. w_29=5616228332641321147898, so the bound on b follows by direct integer arithmetic. The small-prime ranks of apparition for p=3,5,7,11,13,17,19,23,29,31 are respectively 2,3,3,6,7,4,10,11,5,15; the 31 congruence and gcd condition therefore incorporate the entire ≤31 prime-divisor sieve.

## An unconditional intersection theorem at the 343→400→20 marker

For a prime p and exponent e≥2, the only square values of σ(p^e) are σ(3⁴)=121 and σ(7³)=400. This is the classical Nagell–Ljunggren square case, recorded as Theorem NL (i) in [Bugeaud and Mihăilescu, Math. Scand. 101 (2007), 177–183](https://journals.msp.org/mscand/article/download/659/658), not a new proof of their cited theorem. Its hypotheses apply to x=p,n=e+1≥3. Intersect the square-sigma roots with the geometric square-sum mediator z=u(u+1). Of 11 and 20 only 20 is even, so only 20 is possible; then u=4 uniquely. Hence the pair of independent conditions

    σ(p^e)=z², e≥2, p prime,
    (u+1)+z and u²+z squares, z=u(u+1)

forces (p,e,u,z)=(7,3,4,20), giving the exact chain σ(343)=400=20², s(343)=57, σ(20)/2=21. This is a structural uniqueness at the common intersection, not evidence that Fermat primes stop or that Chan–Pak atoms are realized by tournaments. The general geometric Pell family with literal aliquot condition but no square-sigma hypothesis remains unresolved by the present argument.

## Archive lenses

- [Odd center 27 and Nagell–Ljunggren](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_odd_center27_20261118/README.md) uses the distinct cubic solution 18²+18+1=343. Here the square-sigma solution selects the same 343 as base power; there is no identification of geometric fields with Hamilton counts.
- [24/25 atlas](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/twentyfour_twentyfive_weighted_rh_atlas_20261209.md) gives a different Pell square-sum edge 24+25=49; retaining literal endpoints prevents conflating it with our mediator.
- [Two Pell rails for prime kernels](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos935-complete-single-odd-prime-twist-classification.md) illustrates how a published square theorem closes a restricted intersection while leaving general squarefree cores open.
- [Peer aliquot excess grammar](https://github.com/eliottcassidy2000/each-problem/commit/7cfd06da1eb66f6f62b105676b0a200363d09c3b) uses nonnegative excess; our excess −1 is a genuinely different case. A bounded prime-support search for a literal Pell-aliquot candidate would exploit both the deficient-prefix bound and the index sieve.

No global Fermat, Chan–Pak, or four exponentials proof is asserted.
