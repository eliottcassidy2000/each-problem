# Transfer 997: formal differential equation for the no-unit-descent polynomial

Source kind-pasteur S17 https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c; the title states F_n(x) specializations, while the diff only records session metadata. We derive a new exact generating-function recurrence from the explicit polynomial definition, not missing source text.

Let F_n(x,y)=Σ_permutations x^U y^D (unnormalized), F_0=1. Then in formal power series
F(z)=Σ_(n>=0) F_n(x,y)z^n= Σ_(k>=0) k! A(z)^k,
A(z)=z[1/(1−(x−1)z)+1/(1−(y−1)z)−1].
Indeed expand over selected adjacency edges as in 996. The selected runs partition the base label line into ordered blocks: a singleton contributes z; a block of l+1 labels contributes z^(l+1)[(x−1)^l+(y−1)^l]. The k collapsed blocks are freely ordered in k! ways. The ordered composition of n is precisely coefficient of A^k, giving equality without any analytic convergence assertion for the factorial series.

Let B(t)=Σ k! t^k. The exact formal relation t² B'(t)+(t−1)B(t)+1=0 follows coefficientwise. Therefore
A² F' + A'(A−1)F + A'=0.
Since A is rational with A=z+O(z²), clearing denominators gives a fixed-order polynomial-coefficient recurrence for F_n(x,y), reducing the observed polynomials to finitely many arithmetic operations per n for fixed scalar x,y. It holds at all specializations, including x=2,y=0 (weighted compatible path count), x=0,y=0 (no unit adjacencies), x=1,y=0 (no reverse adjacencies), and x=−1,y=0 where A=z(1−2z²)/[(1+2z)(1+z)]. Transfer 996 gives F_n(−1,0)/n!=e^(−3)(1−1/n+O(n^−2)), hence eventual positivity of the alternating overlap read. The factorial generating function is formal; the normalized limit is obtained by the separate argument, not evaluating the divergent series. No required prime numerator pattern follows from this recurrence.

Archive connections: split/ramified/inert metadata is a classification analogy, not evidence for primes of the variance numerator; the blind-audit correction suggests tracking actual endpoint blocks; the finite band generator motivates an explicit recurrence with checked scope instead of repeating factorial enumeration. Littlewood's positive factorization grammar similarly turns a named chart into a finite arithmetic computation.

- https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1 — opus-2026-03-16-S90eb: three cybernetic classes = split/ramified/inert — phi=split, d=ramified, spf=inert, verified computationally
- https://github.com/eliottcassidy2000/math/commit/2498aa9bef53d5baf5eab562a018bbb869d00cd9 — opus-2026-10-04-S1: second blind audit applied (17 corrections, 2 in MISTAKES: E5q sampling artifact retracted, injectivity proof index fixed); E7 ridges to n=5000; Fourier note 4i/4l rewritten
- https://github.com/eliottcassidy2000/math/commit/87a9dfd236a82bf1bfe38d2474b7616aeb560b8f — opus-2026-07-02-S46: HYP-3915 hwindow SLICE 1 (LRCWindowPack1.lean: 966 covering tuples max<=18 machine-checked lonely via ratWitness gate, 0 failures) + W-parameterized band generator (bounded census = generator loop) + root registration + logs; corpus green
