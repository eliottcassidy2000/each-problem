# Math transfer 41–43: seven-cycle correction and the growing log window

- [41 / S18f](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98) records the order-eight self-converse test and the initially proposed hereditary chain.
- [42 / S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) corrects that chain, keeps a deletion-ratio formula, and distinguishes a ratio proxy from the true optimization at order seven.
- [43 / S18h](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf) opens the BIBD and directed-cycle maximization comparison. The present packing family is a different, explicit cycle model.

## Direct answer to the seven-cycle question

Use the conventions of the [uniform tail note](https://github.com/eliottcassidy2000/each-problem/commit/d362ff351f28ba206a7f4a909bd14dd236d77021): k=m−d, S=u+v+3d, q=floor(S/2), epsilon=S mod 2, and coefficient vector alpha=(d,u+d,v+d). Write s=X+Y+Z and T=1+Q2+Q4+…, so Q2 counts 5-cycles after removing the one vertex per shore. The exact 7-cycle piece is

    Q4 = sum_{i+j+h=4} X^i Y^j Z^h/[(i+1)!(j+1)!(h+1)!] + XYZs/2.

The first term uses one run per shore. Two runs contribute the second term by taking degree seven of product (exp(X)−1)^2 (exp(Y)−1)^2 (exp(Z)−1)^2/2 before dividing by XYZ. Three runs cannot occur at order seven.

At S≤C√m, with constants depending only on C, replacing [x^alpha] exp(s)T^k by

    [x^alpha] s^epsilon (1+Q2+Q4)^k

incurs relative error O(q/k+q³/k²)=O_C(m^(−1/2)). This retains the full nonvanishing 7-cycle correction; no assumption about proportional lengths of the three excess shores is needed.

Proof: use the earlier coefficientwise comparison T_(2j)≤K^(j−1)Q2^j and replace Q2 by scalar z. Every omitted term either uses more than epsilon uncovered singles, or one T factor of degree ≥6. With L=[x^alpha]s^epsilon Q2^q, the singles error is at most L times coefficient q in (sum_{j≥1}K^j z^j)(1+z/(1−Kz))^k/(1−Kz). The omitted large-cycle error is at most L times coefficient q in k(sum_{j≥3}K^(j−1)z^j)(1+z/(1−Kz))^(k−1)/(1−Kz); this may overcount terms with two bad factors, which is harmless. Compare both to retained lower bound L binom(k,q). The previous coefficient estimate and binom(k,q−j)/binom(k,q)≤(q/(k−q+1))^j give O_C(q/k) and O_C(q³/k²) respectively. The retained polynomial is explicit: terms use ell quartic factors, q−2ell quadratic factors and k−q+ell constant factors, with their multinomial weights. The parity comparison is unchanged.

## Beyond square-root scales: signs still alternate

For any S=o(√(m log m)), do not assume that the 7-cycle term is a vanishing perturbation. The scalar comparison still sandwiches each coefficient between the quadratic model and that model times exp(O(S²/m)); the binomial versus monomial normalizations have the same bound. The pairing-ratio comparison from the earlier note is uniform and the quadratic ratio is Θ((S+1)/m) at odd S, Θ(m/(S+1)) at even S. The log of the multiplicative enclosure for the true ratio is O(S²/m)=o(log m), while log(m/(S+1))≥(1/2−o(1))log m. Thus the sign (less or greater than one) is still forced and alternates at adjacent depths throughout the logarithmically larger window. The same argument reaches S≤c√(m log m) for a sufficiently small absolute c. It does not claim the same Θ magnitudes there or settle linear-depth behavior.

This addresses [Lagrange's concurrent 7-cycle question](https://github.com/eliottcassidy2000/math/blob/363a09bb1c62e7733d4fe239facda66873b187ba/research/lagrange-tournament-packing-parity-failure-unbalanced-shores.md). The two registers are distinct: for quantitative approximation at square-root depth keep the quartic piece; for the sign alone a wider exponential enclosure is enough.
