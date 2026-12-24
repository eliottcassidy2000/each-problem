# Math transfer 0152–0154: actual tournaments need the second deletion layer

- 152 [S51: k-ary catalog extension](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729). The historical tabulation motivates keeping physical named witnesses when a formal coefficient family is available.
- 153 [S43f broadcast: Betti versus Hamilton extremizers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-101-from-kind-pasteur-2026-03-09-kind-pasteur-s43f-betti-inves.md). This is not S43f's log entry; the broadcast explicitly limits the negative correlation and coexistence claims to finite evidence.
- 154 [S44: oriented simplex and four-site excess](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-102-from-kind-pasteur-2026-03-09-kind-pasteur-s44-dimensional.md). Low-order scalar identities do not make higher excess mark-free; the pair below has equality of two complete aggregate polynomial layers.

## A physical three-point trade
For weighted profile P_T(x,u)=Σ_P x^j(2u)^v, summed over odd-cycle packings with excess 2j and v occupied vertices, the [earlier inverse](https://github.com/eliottcassidy2000/each-problem/commit/dde7926615df88871763597401774bfd51b4b7ed) allowed formal profiles to need deletion size two. The actual example uses three seven-vertex tournament masks in lex edge order (bit 1 points low-to-high):

    mask       C₃   C₅   C₇   disjoint triangle pairs
    721456      8   14    4    3
    1261616     8   12    4    4
    1597488     8   10    4    5

For each mask fix the minimum vertex as start in each odd directed cycle; enumerate its oriented continuations and then all pairs of disjoint triangle masks. On seven sites this is the entire packing profile, since two cycles involving a pentagon would already need eight vertices and three triangles need nine. The three profiles are B+Δ,B,B−Δ, where Δ=64 x²u⁵(1−u). In an ordinal sum no directed cycle crosses shores, so profiles multiply. Compare the ordinal sum of the first and third boards with the ordinal sum of two copies of the middle. Their difference is exactly

    −Δ² = −4096 x⁴u¹⁰(1−u)².

For a pack monomial x^j u^v, deletion-size l multiplies the coefficient by binom(14−v,l) before forgetting u. This gives zero for l=0,1 and exactly −4096 in excess j=4 at l=2, all other j unchanged. By the [weighted Hamilton transform](https://github.com/eliottcassidy2000/each-problem/commit/b2a0a29dd77763ba5a843337a621e24500fb7475), the whole weighted H polynomial and the summed one-deletion polynomial coincide, but the summed two-deletion polynomial differs. These are aggregates, not a claim of matching the individual cards. The seven-site canonical generation also found no three-point arithmetic trade of this kind through six sites; no claim of least possible order for a two-layer collision is made.

## Strong propagation
Uniform wrapping of one variable module X by any fixed exterior of h named vertices sends H_X(r) to a linear differential operator

    L(H_X)(r)=Σ_(k≥1) w_k(r) H_X^(k−1)(r)/(k−1)!.

Indeed compress the k maximal runs in X and count all interleavings with the named exterior vertices, retaining the weights on inter-run edges. The ordered run-cover count is the indicated derivative divided by factorial, by distinguishing breaks in H_X(r+δ). For a nonzero polynomial w_k its degree is h+k−1 with positive leading coefficient: each term is a product of that many monic linear edge weights, so no leading cancellation is possible. There is always a one-run arrangement, giving w_1≠0. Consequently L is injective, since for an input of degree d each term with k−1≤d, when nonzero, has degree d+h and leading coefficient of the same sign as the input.

Apply this operator after an exterior deletion as well. For zero or one total deletions, group by which exterior vertices are deleted and apply linearity to the summed module polynomials, which agree. For two total deletions only the case where both are inside X can differ, and that difference survives by injectivity for the unchanged exterior. Use a cyclic wrap X→single vertex→transitive block→X, with nonempty transitive block, to obtain strong witnesses at every order n≥16. This uses the [peer uniform run transfer](https://github.com/eliottcassidy2000/math/blob/b538b205982a837a8f71b5b5f7f7cf0f12a0c6da/research/lagrange-uniform-substitution-exact-run-transfer-and-cyclic-asymptotic.md) and the [peer excess-transform alias](https://github.com/eliottcassidy2000/each-problem/commit/b2a0a29dd77763ba5a843337a621e24500fb7475), but the square of the actual trade is what forces a second named deletion level. This is not an all-depth lower bound.

Next manifest index 155.
