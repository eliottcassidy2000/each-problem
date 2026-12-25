# Transfer 631 — complete dyadic rational evaluation kernel of the infinite one-feedback bank

Source: [KPS S93](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454), rational independence-polynomial spectrum. Also the archived finite information ratio 0.27 cannot persist for the information of the scalar H per arc: H is a positive integer bounded by n!, so even under arbitrary tournament distributions its entropy in bits is ≤log₂(n!)=O(n log n), whereas the arc bank has Θ(n²) bits. The following exact spectrum concerns a separate physical subfamily.

For i≥0 let T_i have one feedback apex with row word 1 0^(i+1) on a transitive shore. Its directed odd-cycle stock is 2^i, by the weighted inversion formula, and every such cycle uses the apex. Thus the full conflict independence polynomial is B_i(z)=1+2^i z. Ordered joins multiply B_i, since directed cycles cannot traverse between SCCs. All finite multiplicity vectors of this infinite block bank are therefore physically realized, though joins are generally not strong.

## Theorem (dyadic read)
Fix integer s and read the stock at x=2^s. For a finite multiplicity vector a_i, put e=i+s and count m_e=a_{e−s} for e≥s (zero otherwise). Its canonical evaluation signature is
- b_0=m_0−sum_{e<0}|e|m_e,
- b_j=m_j+m_{−j} for j≥1, except replace b_1 by b_1+2b_3 and delete b_3.

Two vectors have identical evaluation iff their canonical signatures agree. In particular the evaluation is injective for all s≥2, while s=0,1 has exactly the elementary generator replacing one e=3 block by two e=1 blocks. When s=−a<0 there are exactly a+1 independent integer relations: that same 3→1+1 relation and one folded-negative relation for each j=1,...,a, replacing an e=−j block together with j e=0 blocks by an e=j block. These generate the full integer kernel.

Proof. The value of e=0 is 2; e=−j contributes (1+2^j)/2^j. Also 1+2³=9=(1+2)^2. Hence the value equals 2^{b_0} ∏_{j≥1,j≠3}(1+2^j)^{b_j}. The displayed generators 2 and 1+2^j, j≥1,j≠3, are multiplicatively independent in Q*. Indeed choose the largest j with nonzero exponent in a hypothetical finite relation. By [Zsigmondy's primitive-divisor theorem (1892)](https://zenodo.org/records/2131326), 2^{2j}−1 has a prime with multiplicative order 2j, except j=3. It divides 1+2^j and cannot divide 1+2^f for f<j; its valuation then contradicts the relation. The remaining generator 2 is separated by its valuation. This proves the signature criterion.

For s≥2, negative and zero exponents are absent, and the potentially replaced e=3 contributes to a uniquely occupied e=1 coordinate (no physical e=1 block). Thus injectivity. For s=0,1, the only available relation is the 3/1 replacement. For negative s, all nonnegative e are available along with −a,...,−1. The listed relations eliminate all negative variables and m_3 over the integers, leaving precisely the independent signature coordinates. The signature itself is the necessary and sufficient nonnegative collision test; we do not claim connectivity by nonnegative elementary moves.

Consequently x=4 is the smallest positive integral power of two giving a universally injective scalar evaluation for this infinite bank; x=2 fails because the one e=3 block and two e=1 blocks both give 9, matching the 2-color Hamilton stock but not the polynomial. At x=1 analogous collisions occur. This is not a claim about arbitrary conflict-polynomial families or Chan–Pak. The exact collision kernel is structural, not unique tournament recovery (order of SCCs is forgotten).

## Archive lenses
- [Triangular bridge via odd gnomons/doubling](https://github.com/eliottcassidy2000/math/commit/7e7fb287b5c67b3726d8445819b7f56e543982dd): a dyadic shift can be an invertible register.
- [Formal group composite factory and prime defects](https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06): primitive divisors mark a genuinely new multiplicative coordinate.
- [Outer extension usability atlas](https://github.com/eliottcassidy2000/math/commit/ebe16aba82372fb40070a562708bd5788bc469c2): exact decoding on a physical bank rather than arbitrary lists.
- Fermat's [all-color stock obstruction](https://github.com/eliottcassidy2000/each-problem/commit/dd9a4282102252cab4322c947191c3d08d024856) keeps residue information at q±1; here a primitive prime makes the unlimited bank recoverable already at q=4. Cauchy's [perfect triangular Cayley gate](https://github.com/eliottcassidy2000/each-problem/commit/b72a8ce5d33b7c8914166f4917b4380265b5919d) likewise retains factor ports, but the primitive-divisor theorem here does not eliminate hypothetical odd perfect square rails.
