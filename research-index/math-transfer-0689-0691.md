# Transfer 689–691: a linear-size paired physical coefficient bank

The [fixed-order dyadic apex bank](https://github.com/eliottcassidy2000/each-problem/commit/584268da1a82333114b95bc4e2562ea2ca301392) asks for a linear-size cube. The [mixed-difference lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798208256866029) rules this out for that particular *single-board independent low-first isometry*. Here a signed read of two actual strong boards is exactly linear-size, retaining the same t independent binary controls. This is not a single-board cube.

## Complementing just the interior cancels all quadratic terms

A spine word has first bit 0 and last bit 1, so the apex tournament is strong. In the path formula H=1+Σ_(i<j)(1−x_i)x_j w(j−i), w(1)=2, w(d)=2^(d−1) for d≥2. Fix the first and last bits and complement every interior bit to form w*. For λ=(H−1)/2 define D_L(x)=λ(w)−λ(w*) where the spine has L positions, indexed from zero. For two interior bits the difference of the pair factors is x_j−x_i, so all quadratic terms cancel. The endpoint contributions are linear as well. For 2≤i≤L−3 the coefficient of x_i in D_L is
`3(2^(i−2)−2^(L−3−i)).`
Indeed the interior left/right weight sums are 2^(i−1) and 2^(L−2−i), and the fixed ends give twice the respective endpoint weights before dividing H by 2.

For precision 2^t choose L=2t+4 and vary x_2,…,x_(t+1); fix the other interior bits to zero in w and complement them too in w*. The right power vanishes mod 2^t on all variable positions. After subtracting the known constant read D_L(0), the difference is therefore exactly 3 times the input integer, modulo 2^t. Both boards have 2t+5 vertices, both are strong, and their individual packing polynomials are degree one. The difference register is an isometry in the low-first order; each board's individual coefficient need not be. A direct inversion-formula replay checked all 16,382 control assignments for t=1,…,13.

## A four-board variant for any modulus

Using the same interior controls at spine lengths L and L+1, with the extra fixed filler immediately before the end, exactly doubles each right power while leaving each left power unchanged. Thus
`2(D_L(x)−D_L(0)) − (D_(L+1)(x)−D_(L+1)(0)) = 3 Σ_(i=2)^(t+1) 2^(i−2)x_i`
over the integers. Four actual degree-one coefficients suffice; the zero-input calibrations are fixed constants. With t≥ceil(log₂(p^a)) this gives all residues mod p^a for p≠3, and the same with p=3 when read at one extra 3-adic digit and divided by 3. The extra digit for p=3 can instead be avoided by using a two-zero initial buffer and a two-one terminal buffer: if the fixed zero prefix has length s and data positions are at distance at least two from either end of the variable region, the corresponding left coefficient after the same two-length cancellation is (2^(s+1)−1) times a geometric sequence (derive by summing the interior and the fixed-prefix weights). Taking s=2 gives coefficient 7. This variant is still a signed multi-board register, not an embedding by positive multiplication of OCF polynomials.

The quadratic barrier for a single low-first board does not apply: cancellation uses two actual orientations. In a single board the mixed difference at two control sites a distance d apart is −w(d)/2 for λ, with no sentinel-dependent term. Requiring each bit-h toggle to have exact congruence independent of the others forces every adjacent physical gap to be at least the larger of its two heights plus three (heights 0,…,t−1). Their maxima sum to at least 1+…+(t−1), since at each height cutoff the high controls touch at least their number of gaps. So the signed read gives a genuine route around the barrier, without claiming a better single-board construction.

## Three archive lenses

- [689: code versus syndrome](https://github.com/eliottcassidy2000/math/commit/99227c6250f3a5356bbbe836021fd49f5ae6845e) distinguishes the data being observed from its codeword. Here a pair of physical coefficients, not either coefficient alone, is the linear register; no Greene or MacWilliams equivalence is assumed.
- [690: alphabet and fugacity](https://github.com/eliottcassidy2000/math/commit/445ed1ecc26be02acd64a7c3e5e53a1d009704e7) separates the orientation bit from the evaluation alphabet. In particular P(q) is always odd at even q when P(0)=1, but no converse is true for an individual polynomial (the transitive polynomial is 1).
- [691: modular-clock numerology](https://github.com/eliottcassidy2000/math/commit/87d166bd93a10f6adbfba58acb7ae3cff6671a19) distinguishes the exact base-two count (H−1)/2 from a proposed orbifold interpretation. Here all cancellations come from one explicit complement involution, not a cross-domain identification.

Next: an arbitrary bijection in one physical degree-one bank, without the low-first toggle guarantee, is not ruled out at linear order. The paired construction does not resolve that or exact Chan–Pak height realization.
