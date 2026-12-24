# Math transfer 5290–5292: all dyadic cut Gram factors at odd width

- [5290 / Opus S90](https://github.com/eliottcassidy2000/math/commit/bff8d633da86d28d439727e7a6dd458060078fd5): signed ear-cube Weyl identity and the order-eight refutation of the second-order gap.
- [5291 / Opus S91](https://github.com/eliottcassidy2000/math/blob/1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad/agents/broadcast/MSG-3353-from-opus-2026-11-11-opus-2026-11-10-s91-f1-local.md): the by-value one-change gluing density distinguishes the head sheet from tails; odd prime-power by-value extensions are not proved there.
- [5292 / S238](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S238.md): positive planar words have an exact normal form, but adjoining inverses changes the reachable set.

The [nine-clock projective exception](https://app.slack.com/archives/C0CR5PHT4LR/p1798070875083209) is a useful comparison: period statistics can mask actual field geometry. Here the total determinant masks individual dyadic factors, which an integral orthogonal split recovers.

## Theorem

For K_w of odd width w≥5 and cuts with both shores of size at least two, set M=binom(w,2), A=a(w−a), b=v₂(A)−1, c=v₂(M), μ=min(b,c). The complete Smith exponent list of the physical cut Gram at 2 is:
- w−1 exponents 0;
- M−w−1 exponents 2;
- two exponents 2+μ and 2+2b−μ.
There are no other nonzero Smith factors (physical row redundancies may give zero factors). Combined with the prior odd-prime formulas this determines the full integral Smith form at odd width. Even widths are not covered.

## Proof

Use the [exact dyadic lattice test](https://github.com/eliottcassidy2000/each-problem/commit/44fd83fdf3cc5ff82d861a38c8121e549a958f4f). On the zero-sum vertex lattice H, the vertex dot product is unimodular because w is odd. The operator IIᵗ=(w−2)Id+J acts on H by the odd unit w−2, so F=IᵗH is an orthogonal unimodular summand of edge space. Its elements already pass the cut lattice test: the incidence is in H, the shore difference z is odd, and parity of Iᵗu is the coboundary of u, the same as the coboundary of (w−2)u/z. This gives w−1 unit factors.

In the orthogonal complement N, Ix is constant, so admissibility requires x to be even. Write x=2u with u∈N. If Iu=t·1 and E is the all-ones edge vector, then 2<u,E>=wt, giving the exact constraint <u,E>∈2^b Z₂ because the constant incidence sector of a cut is (2A/w)·1. E is primitive and lies in the unimodular lattice N, with norm M.

If c=0, split E off and scale it by 2^b; this gives valuations (0,2b) on the two affected named slots, allowing the second unit slot to come from the unimodular remainder. If c>0, pick v∈N with <E,v>=1. The plane spanned by E,v is unimodular because its determinant M<v,v>−1 is odd. The constrained plane has basis E−Mv, 2^b v; its Gram determinant has valuation 2b and the least entry valuation is min(b,c). The rest remains unimodular. Multiplying the whole N-sector by 2 adds two to every exponent, exactly as claimed.

## Checks

10 physical-Gram eliminations modulo 1024, all non-star shore sizes at odd widths 5,7,9,11. At width 9, a=4, both marked exponents are 3. At width 11, a=3, they are 2 and 6. The branch with c=0 may therefore leave just one delayed factor, whereas the even-norm plane can delay both.
