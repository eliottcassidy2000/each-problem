# The sharp next term for circular pure-erasure feedback

Write c_h(m)=lim_(D→∞) T_h(m,D)/D for the exact circular guard on 2m alternating runs, h fixed batches, and D−1 marked erasures. The [all-feedback recurrence](https://github.com/eliottcassidy2000/each-problem/blob/08ca9a7f52a353cb09542f7c707f4a9706fd8b1a/gilbreath/circular-pure-erasure-all-orders-and-feedback-depths.md) gives the nested leading law. Its next term is also universal:
`c_h(m) = (m/2^(h−1))^(1/h) + 1/(2h) + O_h(m^(−1/h))   (h≥2).`
Thus three batches give the cube-root term **plus 1/6**, not a generic bounded remainder. The order of limits is unchanged: first large erasure distance at fixed m,h, then large m.

## Base: two batches

The [closed two-batch optimizer](https://github.com/eliottcassidy2000/math/blob/5b5f71fe4a268cea2d819b407dd9fe7a3f7c7810/research/circular-two-batch-erasure-envelope-closed-form.md) gives the base √(m/2)+1/4+O(m^(−1/2)). Directly, the optimal opening weight x is of order √m by the leading-law argument, so the all-erased term vanishes. Odd internal arc counts j give the expression `(j+1)(1−jx/m)/2`; the quadratic's real maximizer is j=m/(2x)−1/2 and its value is m/(8x)+1/4+x/(8m). An odd integer is within one of the maximizer and loses O(x/m), while even j cannot exceed the odd-form real maximum. Minimize x+m/(8x) to get the base. The parity correction is essential here.

## Induction

Suppose for h−1≥2,
`c_(h−1)(m)=C m^β+a+O(m^(−β)),    β=1/(h−1).`
For fixed h the first-round optimum x lies in a compact positive range after scaling by m^(1/h), as established by the leading-law trial and lower bounds. Put z=jx/m. The maximizing j can be restricted to z in a fixed compact subset of (0,1): the leading profile z^β(1−z) has a unique positive interior peak, and small z contribute at most a constant times z^β on the leading scale. On that compact set the induction hypothesis and integer rounding of ceil(j/2) give, uniformly,
`c_(h−1)(ceil(j/2))(1−z)
= C (m/(2x))^β z^β(1−z) + a(1−z) + O(m^(−1/h)).`
Indeed j has order m^((h−1)/h), so j^(−β)=O(m^(−1/h)); the ceiling changes the power term by O(j^(β−1)), at most the same error for h≥3.

The leading profile peaks at z*=1/h with strictly negative curvature. In a fixed neighborhood, departing from z* loses at least c m^(1/h)(z−z*)² in the power term; the affine correction can win at most |a|·|z−z*|. The possible improvement over evaluating at z* is therefore O(m^(−1/h)). Evaluating at the closest grid point z=jx/m gives the matching lower up to that error because the grid spacing is O(m^(-(h−1)/h)) and the leading derivative is zero at z*. Thus the inner maximization adds precisely a(1−1/h)+O(m^(−1/h)) to the leading profile, uniformly for relevant x. The correction is independent of x, so it survives the outer minimization unchanged. The new constant term is a(h−1)/h, starting at a=1/4 for h=2; hence it is 1/(2h).

Neither this expansion nor the clean parity model supplies an asymptotic for a mixed lie-and-erasure budget or a prime-gap law.
