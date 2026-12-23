# S260 follow-on: a connected two-run chain product and its exact spill

Source: [S260 pinned synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/SYNTHESIS.md).

Use the binary-word chain graph (edges from each A to later B), and S260's apex tournament with a transitive deletion. Its Hamilton path count equals the chain graph's domination count. In the prefix register (h,x), initially (1,0), A sends x to 2x+1, B adds x+(x mod 2) to h and doubles x. Consider the word A^r B^t A^s B^b for r,t,s≥1, b≥0. Put D=1+2^t(2^r−1).

The first B run adds 2^r+(2^t−2)(2^r−1), and its terminal x is D−1. Appending the second A run gives x=2^sD−1, so the first final B adds 2^sD. Later final Bs double x, so this calculation by itself does not give the claimed linear coefficient; the correct terminal contribution for a run of b≥1 is
`2^sD+(2^b−2)(2^sD−1)`.
Thus the exact two-run formula for b≥1 is
`H = D+2−2^r+(2^b−1)2^sD−(2^b−2)`.
At b=0 the count is D+2−2^r.

The physical family at r=1, b=1 gives H=(1+2^s)(1+2^t) for every s,t≥1, with the chain graph connected (first A touches all Bs; final B touches all As). This retains the arithmetic product in a single connected graph, without taking the disjoint union of two stars. For b≥2 the exact spill is −(2^b−2); at r=1 the count is congruent to 2−2^b modulo 2^t+1, so it is divisible by 2^t+1 exactly when b≡1 mod 2t: 2 has exact order 2t there, since for e<t 2^e−1 is too small, and for t≤e<2t reduction gives −2^(e−t)−1, again nonzero. This uses actual prefix carries, not a linear approximation and not an exact-spectrum result.
