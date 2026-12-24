# The signed path sum has an all-order dyadic budget
Archive pass opus:2026-03-07:S35c10. [Signed path skeleton source](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1).

For odd n≥3, let S(T) be the sum of products of the n−1 skew arc signs over all n! vertex orders. Then every S(T) is divisible by 2^b, where
`b = min(n − v₂(n+1), n+1 − floor(log₂(n−1)))`.
This is sharp at n=5,7,9 and throughout the odd orders where the first term is smaller or equal. It is also sharp at n=2^k+1 (k≥2). No sharpness is claimed at other orders. Even n gives S(T)=0 by reversal.

Proof. In the earlier signed-trace block expansion, an odd-cycle packing with h cycles and deficit d (the sum of its cycle lengths minus h) leaves m=n−d atoms. Its contribution to the centered path polynomial W(0) is 2^h G_m(−1/2), where the exponential generating function of G_m(−1/2) is 2 tanh(x/2). Thus its contribution to S=2^(n−1)W(0) is ±2^(d+h) times the ordinary tangent number T_m. Here m is odd since d is even. The Bernoulli expansion of tan(x), together with the denominator theorem v₂(B_(m+1))=−1, gives v₂(T_m)=m−v₂(m+1). Each packing therefore pays exactly n+h−v₂(m+1) dyadic digits, before summation. The empty packing gives the first term. For a nonempty packing m+1≤n−1, giving the second term.

A transitive tournament has only the empty packing, so attains the first term whenever it is optimal. For n=2^k+1, reverse just the arc from first to last of the transitive order. Every cycle uses that exceptional arc, so h≤1; equality in the second bound requires m+1=2^k, hence d=2. There are exactly n−2 odd cycles with d=2, all triangles through the two named endpoints. Their number is odd, and the empty packing has strictly higher valuation. Thus the lower bound is attained by that marked family.

Connection: as in the S35c8 disconnected-wedge read, a local contribution can have an exactly computable budget even though the total may cancel; here the marked endpoint pair gives an odd census in the lowest layer, certifying that the budget is actually read. Compare also the primitive-pair congruence construction: divisibility of a signed statistic is a restriction on a shadow, not a certificate for the unsigned Hamiltonian path count.
