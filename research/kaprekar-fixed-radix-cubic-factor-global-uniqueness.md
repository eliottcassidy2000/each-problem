# Decimal is globally unique for the cubic Kaprekar factor

This closes the cubic-factor question in the [fixed-radix transfer](https://github.com/eliottcassidy2000/each-problem/commit/396b9edb262a4e6c0423db9559abae9705d02067), using a published complete integral-point computation, not a longer radix search.

For any integer B set Q(B)=3B²+4B+3. The identity

    (9B+6)²+45 = 27 Q(B)

gives a bijection between integer solutions of Q(B)=y³ and integer points (X,Y) on Y²=X³−45 with 3|X and Y≡6 mod9, by X=3y, Y=9B+6.

Bennett and Ghadermarzi's [Mordell’s equation: a classical approach](https://doi.org/10.1112/S1461157015000182) solves the integral equations for all 0<|k|≤10^7. The author-hosted [negative-k output](https://personal.math.ubc.ca/~bennett/0-10%5E6.pdf#page=1), first page, row −45, lists exactly (21,96) and (21,−96). I checked the literal table row and both substitutions: 21³−45=9216=96². Only Y=96 meets Y≡6 mod9. This gives exactly (B,y)=(10,7) over all integers, so in particular only B=10 in the B=5m fixed-digit chart. The proof invokes the completeness of the cited integral-point computation; no independent reproduction of the whole Bennett–Ghadermarzi algorithm is claimed.

Separately, Q(B) is never a square: for odd B it is 2 mod8, and for even B it is 3 or 7 mod8. Thus no even exponent works, and among all perfect powers with exponents divisible by three only 7³ works. The argument gives no restriction here on exponents coprime to six beyond the existing local tests.

Three structural lenses: [the Pythagorean branch chart](https://github.com/eliottcassidy2000/math/commit/a64a29a233980143ca5df41acf65363abf03d3f0) suggests retaining congruence restrictions when changing parameters; [the Pollock singleton-3 rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) is a useful contrast between a rationally parametric conic and this integral-only cubic problem; [coupled denominator rays](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3) illustrate why retaining the same named coordinate through inverse charts determines whether a formal point lifts.
