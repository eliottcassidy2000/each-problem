# Full grade closure for the fixed quadratic carrier

For odd n, let H be the polynomial part of (w²−1)^(n/2), A=H(1), and define I(H) by H F'−(j/n)H'F=c for some polynomial F of degree j>0 and nonzero constant c. For every odd n≥5, I(H)={2}. This is a fixed-carrier result, not an unrestricted planar Jacobian result.

Sources: [quadratic normalization and Laurent criterion](https://github.com/eliottcassidy2000/math/blob/a8d0e027a05a29ef1f4e0743d5fd9923c9de8d20/research/heraclitus-keller-quadratic-period-grade-unique-double-degree-window.md); [unit-A prime-power test](https://github.com/eliottcassidy2000/math/blob/71b4962b4a79cfb2c28b66331f4596a77173546c/research/weil-keller-quadratic-carrier-prime-power-cartier-grade-closure.md); [unit-A single-3 repair](https://github.com/eliottcassidy2000/math/blob/122179325b5628929dc69f689de96d55e6d3a8a3/research/heraclitus-keller-quadratic-carrier-simple-ternary-resonance-closure.md).

## Nonunit-A primes

Write R=H'/n, so (w²−1)R=wH−A. Both H and R are integral at every odd prime; H is monic. The Laurent criterion forces a rational monic F whenever a grade is admissible. Multiples of n cannot occur because H^(j/n) is a polynomial with zero bracket. Grade 2 occurs with F=w²−1, since the bracket is then 2A.

Let p^a exactly divide n with p dividing A. For contradiction take j≠2 admissible, b=v_p(j)<a. Normalize F so that c=jA. Put L_s=(w²−1)∂_w−sw, δ=p^b A, and write the finite, unique H-adic expansion F=Σ f_k H^k, deg f_k<n, padding with zero digits. The bracket equation becomes

    H L_j F+jAF=jA(w²−1).

Modulo H this gives f_0=w²−1. Let rem and quo be ordinary monic polynomial division by H. Apply the product rule and (w²−1)H'=nwH−nA. The contribution of f_i H^i to the left is H^(i+1) L_(j−ni) f_i + (j−ni)A f_i H^i. The quotient of L_(j−ni)f_i by H is constant. Thus g_k=δ^k f_k obeys for k≥1

    [(j−nk)/p^b] g_k
      = −rem L_(j−n(k−1))g_(k−1)
        −δ quo L_(j−n(k−2))g_(k−2),

omitting the second term for k=1. All divisions on the left are by units, so all g_k are p-integral.

Modulo p, H' vanishes as p divides n, so L_s descends modulo H. Since H(1)=0 modulo p and the reduced H is a polynomial in w^p, it vanishes to order at least p at 1. Pass to that p-jet, put u=(w−1)/(w+1), and conjugate by (w+1)^d, where 0≤d<p represents j. Then L_d acts as 2u∂_u−d, with eigenvalues 2r−d on u^r. The delayed quotient term vanishes modulo p because δ is not a unit.

If d≠2, the u coefficient of g_0/(w+1)^d is 2^(2−d) and its eigenvalue is nonzero. It survives forever. If d=2, put v=v_p(j−2)>0. The first digit is g_1=(j−2)w(w²−1)/(j−n). The quotient contribution from g_0 vanishes since deg L_jg_0=3<n. Thus all g_k for k≥1 are divisible by p^v, and their divided sequence obeys the same reduced recurrence starting at g_1/p^v. The latter is a unit multiple of w(w²−1); after conjugation its u² coefficient is twice that unit and has eigenvalue 2. Again it survives forever. Either contradicts finiteness of the H-adic expansion. Hence every extra admissible j is divisible by p^a at a nonunit-A prime as well.

## Conclusion

The unit-A sources give the same necessary divisibility at every other p^a exactly dividing n, including p=3 at a=1 for n>3. Consequently n divides any extra grade j, which is impossible. In the arbitrary moving chart and amplitude classification, only the grade-2 sector can descend; n must divide every amplitude root multiplicity.

[Slack derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1797930727768139).
