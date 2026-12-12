# Endpoint multiplicative blocks for cap multiples

**Status: proved on arbitrarily large blocks; #600 remains open.** For every fixed k≥1, integer r≥2 and ε>0, some arbitrarily large intervals [N,rN] have the relative gap between caps k and rk at least 1/[log(n)(log log(n))^(1+ε)] at every integer n in the interval. This includes ratio two at the endpoint for caps one and two. It does not prove an all-orders gain or settle the ratio-one question.

**Mechanism.** Exact-size lifting retains the joint probability of doubling both edge ends. A maximal bad successor gives geometric progress every two steps and makes the small padding and normalization losses summable.

**Next test.** An all-orders result would need to bridge arbitrarily sparse bad orders or derive a new same-order repair from unrestricted extremality. The block argument alone cannot do that.

[Full proof on math main](https://github.com/eliottcassidy2000/math/commit/72a3e1a1659a81d5c50f9cbc3a0b2fc70a08ccd9) · [Abstract mechanism](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/maximal-successor-repair-chains)
