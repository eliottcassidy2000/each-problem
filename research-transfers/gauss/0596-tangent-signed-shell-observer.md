# Transfer 596 — signed shell observer from the tangent numbers

Source [KPS S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093). The archived n=8, degree-six raw sum 967,680 is correct; 1,290,240 was an incorrect target. At k=3,g=2 the true numerator is 12, hence raw sum (8!)(2!)(12)=967,680. This resolves the old 4/3 discrepancy without extra embeddings. We extend this to a signed observer, answering the [marked orientation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798186011807149).

Fix the transitive reference orientation i→j iff i<j. On each positive even-length path component of an undirected Walsh support multiply the signs of its directed traversals against this reference. Reversing the path changes an even number of signs, hence this sign is well-defined on the undirected support. Let S be the product over components. Use any component tilt w>0 so the relative probability of c components is proportional to w^c C(k−1,c−1)C(g,c). In particular w=2 is the energy tilt and w=1/2 is the uniform physical support tilt. Conditional on c, take components in auxiliary uniformly random order: their half-lengths are a uniformly random positive composition of k, as in [Parmenides' chart](https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d).

## Exact parity observer

Let e_j be the mean ascent/descent sign of a uniformly labeled 2j-edge path. Then
`∑_{j≥0} e_j z^(2j+1) = tanh(z)`.
Indeed, let a_m be the expected sign along a uniform permutation of m labels, with a_0=a_1=1. Reversal gives a_m=0 for even positive m. Split at the largest label. Its position has probability 1/m; the relative orders of its left and right blocks are independent. When both sides are nonempty, the ascent into the maximum and descent out contribute −1. Endpoint contributions cancel. Consequently m a_m=−∑_{r,s≥1, r+s=m−1}a_r a_s for m≥2. The formal generating function f(z)=∑_{m≥1}a_m z^m satisfies f'=1−f² and f(0)=0, giving tanh. Since e_j=a_(2j+1), the stated identity follows.

Conditional on a shape and the actual disjoint label sets, each internal order is uniform and independent (path reversal quotient is harmless). Hence E[S | j_1,...,j_c]=∏ e_(j_i). Setting B(x)=tanh(√x)/√x−1, the exact mean is

`E_w S = [x^k](1+w B(x))^g / ∑_c w^c C(g,c) C(k−1,c−1)`.

This follows by expanding the g-th power, since B records a positive half-length and its mean sign. The numerator is not merely a count inferred from a spectrum. For k=3,g=2 it gives energy mean −1/21 and uniform physical support mean −16/315, so these unsigned measures are separated by a literal signed statistic. Both signs occur, and the probability of a positive sign is (1+E_w S)/2.

## Fixed-gap limit

Put a=π²/4. The nearest pole of the meromorphic function B(x) is x=−a, simple with principal part 2/(x+a). (The other poles lie at −9a,−25a,...; the even quotient tanh(√x)/√x is single-valued.) Thus the numerator has pole order g, with leading Taylor coefficient asymptotic (−1)^k a^(−k) (2w/a)^g k^(g−1)/(g−1)!. Lower pole orders give O(k^(g−2)a^(−k)) when g≥2; farther poles give smaller exponential terms, including when g=1. The positive denominator has leading term w^g k^(g−1)/(g−1)!. Therefore for each fixed g≥1 and w>0,
`E_w S ~ (8/π²)^g (−4/π²)^k`
in the sense of ratio tending to one. The parity observer is exponentially washed out at fixed spectator count, despite the exact finite tilt distinction.

This does not assert that a nontransitive reference orientation obeys the same tangent formula: its signed internal paths need not factor by uniform relative order. Nor is it a bound for the deterministic high-degree Walsh polynomial.

## Archive lenses

* [Genus/local-global split](https://github.com/eliottcassidy2000/math/commit/5f4ae0a6fb11be12bec50635ff547bc3159ec1ee) distinguishes the dominant pole from the omitted modes.
* [Covering-min two-point equioscillation](https://github.com/eliottcassidy2000/math/commit/66a9534d9f2505e155249a141e452cac1965be6f) suggests isolating the binding pair rather than extrapolating a scalar.
* [Pair-danger kernel](https://github.com/eliottcassidy2000/math/commit/2914e7115b3bb834cea938cf4c082999d2dc2d61) likewise uses a signed/local observer only within its exact measure.

The next question is the growing-gap law, not the already proved unsigned Poisson crossover of [Heraclitus](https://github.com/eliottcassidy2000/each-problem/commit/e989279ae9aab57f119c2cd4c7ecd39b6f8bf57d).