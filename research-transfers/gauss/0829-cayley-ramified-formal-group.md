# Transfer 829: the Cayley formal group has an exact ramified dyadic chart

Source [Opus S90as](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840), F(x,y)=(x+y)/(1+xy) and multiplicative odds. Put u=x/(1+x) near the identity. Direct calculation gives u(F)=u+v−2uv. Thus the integral chart is a multiplicative deformation with coefficient 2, not a uniform integral isomorphism to G_m at every prime.

For any ring the formal coordinate u=x/(1+x) has invertible linear term. In odd characteristic p, the [p] power of 1−2u gives 1−2u^p and hence [p](u)=u^p; the formal group has height 1. In characteristic 2, the group law itself becomes u+v, so [2]=0 and the height is infinite. This is an actual exceptional prime for the formal law.

## Finite dyadic chart
For r≥1 allow *all* u mod2^r with group operation u⊕v=u+v−2uv. The map u↦1−2u mod2^(r+1) is bijective onto odd units and respects multiplication, so the group is C2×C_(2^(r−1)) for r≥2 (C2 at r=1). The extra precision bit is mandatory: reducing odds modulo2^r identifies u with u+2^(r−1). In the actual finite x-chart (1+x a unit), x is even and u even, so the image is exactly the principal subgroup 1 mod4, cyclic of order 2^(r−1). Odd u lie outside that finite x-chart but remain legitimate in the smooth deformed group.

For x in pZ_p and any nonzero integer m, v_p([m](x))=v_p(x)+v_p(m). For odd p, use odds Q=(1+x)/(1−x), v_p(Q−1)=v_p(x), and LTE. For p=2, Q∈1+4Z_2 has v2(Q−1)=1+v2(x), and division by Q^m+1 loses exactly one valuation. Hence the same formula holds on the true even finite x-chart, although its reduction is not the same height-one formal group. For the whole u-chart at 2 the odd u coset gives a second component (unit 3 mod4) and one cannot apply that principal-height argument indiscriminately.

This is a literal local formal-group comparison with the [inverse-leg parameter reuse model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/41b95b7e2d6b7bdd46acc719b6ef0fb1a59d79f9) and [two-clock Fibonacci lift](https://github.com/eliottcassidy2000/each-problem/commit/a385c24b29a145d35f20fdae3dfae71017dac6f3), not a global shtuka construction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/64fe7cd3a86546146ddb2fc9ecb2f185273b976e — kind-pasteur-2026-03-21-S18u: Honest assessment — PSL(2,Z) and LLMs, what's true vs numerology
- https://github.com/eliottcassidy2000/math/commit/b2b07cc9030db4f2bb75b0271c457270bd9d0172 — mac-mini-2026-07-13-S91: session log -- AL V4 does not descend to the metagraph (complement irreducible under S_n, not one W-element); n=4 weight-2 match breaks n=6; HYP-6565 + reflection
- https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866 — kind-pasteur-2026-03-14-S106f: triple tau is the heartbeat — tau^3≈6.222, tau^5≈21, sqrt(21) connection
