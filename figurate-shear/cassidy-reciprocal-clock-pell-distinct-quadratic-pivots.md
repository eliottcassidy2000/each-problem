# Every second reciprocal clock supplies a new quadratic pivot

Take the [actual strong-tournament reciprocal-root ladder](https://github.com/eliottcassidy2000/proven-conjectures/commit/8cc68319b04b14be7d3015ef4a52f64bbdcc32), m_k=2+9·2^k, k≥0, with λ_k=(m_k+sqrt(m_k²−4))/2 and ε_k=log(m_k/λ_k). For every even k≥2 the real quadratic fields of λ_k are pairwise different. Consequently the entire even-index rail of ε_k is linearly independent over the algebraic numbers. The ratio of consecutive m along this rail is <4, tending to 4, and ε_(k+2)/ε_k→1/16. This is a bounded-ratio schedule of **quadratic-character pivots**, not a proof of a new rational prime divisor at every such step.

Indeed,
~~~
m_k²−4 = 36·2^k (1+9·2^(k−2)).
~~~
On the even rail write x_k=3·2^((k−2)/2). Since 36·2^k is a square and x_k²+1 is strictly between consecutive squares, the field discriminant square class is that of x_k²+1=d y_k² with d>1 squarefree. If two even rungs share d, both give positive solutions of x²−d y²=−1.

For a fixed d that admits a negative Pell solution, choose a generator u=x₀+y₀√d>1 of the positive unit group in the order Z[√d]. It has norm −1, since that norm occurs; all positive negative-Pell units >1 are its positive odd powers. For odd j the corresponding x_j satisfies
~~~
x_j/x₀ = (u^j−u^(−j))/(u−u^(−1))
       = u^(j−1)+u^(j−3)+…+u^−(j−1).
~~~
The exponents are even and symmetric. The central term is 1 and every paired trace is an even integer, so the ratio is an odd integer. Therefore **all negative-Pell x-coordinates in the fixed order have the same dyadic valuation**. The x_k on our rail have distinct dyadic valuations, proving field separation.

To see the independence directly, a rational relation among these logs becomes a multiplicative identity after clearing denominators. Apply every Galois automorphism of the real multiquadratic compositum and take log absolute values. The rational log(m_k) terms are constant, whereas log λ_k is multiplied by the nontrivial character of its own quadratic field (conjugation inverts the root). The fields are different, so orthogonality of the characters makes every relation coefficient zero. [Baker's logarithm theorem](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-iii/C3A7D8C6F454E237D6A3FBAD8DBD006D) then gives independence over algebraic coefficients. Finally λ_k/m_k=1−m_k^(−2)+O(m_k^(−4)), so ε_k=m_k^(−2)+O(m_k^(−4)) and the ratio follows.

One may rescale each ε_k by a positive integer to approximate a specified micro-unit with error <ε_k while retaining linear independence. This does not determine the arithmetic nature of the literal tournament angle, imply that the reference ladders meet each other, or prove a Hardy discrepancy bound.
