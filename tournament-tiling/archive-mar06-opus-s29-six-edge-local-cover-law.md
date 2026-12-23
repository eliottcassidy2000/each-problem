# March 6 opus S29: the six-edge trace coefficient without regression

[Historical S29](https://github.com/eliottcassidy2000/math/blob/e61d9b7a97490e84fd485a6014d5c40eaf3322e2/04-computation/w2_n9_invariants.py) asks what replaces the four-edge formula at nine vertices. The answer works at every n≥7, and no pair of three-edge paths contributes: each is killed by its own reversal.

For an odd vertex set U of size 3,5,7 let F(U) be the constant coefficient of the raw signed path polynomial on T[U]. Write c_j(U) for its directed j-cycle count and a_33(U) for its unordered disjoint triangle pairs. Then

    F3 = 8c3−2
    F5 = 16−16c3+32c5
    F7 = −272+128c3−64c5+128c7−128a33.

The first is the two-edge sign sum. The second follows from [the four-edge formula](archive-mar06-opus-s25g-four-edge-closed-coefficient.md). For the third, W_U(1)=64(1+2c3+2c5+2c7+4a33) by odd-cycle packing on seven vertices; subtract W's leading terms 5040, 960c3−8400, and 3696−960c3+192c5+384a33. Longer disjoint cycle combinations cannot fit into seven.

Now the exact coefficient of r^(n−7) is (n−6)! times
    Σ_(|U|=7) F(U)
    + Σ_(U∩V=∅, |U|=5, |V|=3) F(U)F(V)
    + Σ_(unordered disjoint triples U,V,W, each of size 3) F(U)F(V)F(W).
By [the signed forest expansion](archive-mar06-s25f-signed-forest-trace.md), the only surviving path-component partitions of six edges are 6,4+2,2+2+2. The three sums count them exactly, and the factorial orders the contracted blocks. This is a local-card formula: 5+3 cards first fit at eight, and three triples first fit at nine. It requires no inference that the combined overlap moments are independent.

This separates [the sharp trace collision](archive-mar06-opus-s25-trace-packing-collision.md) from a valid way to recover local pieces using changed supports. The peer’s extra-size measurements recover modes collapsed at one size; here the changes are to named disjoint cards, and summing them only after retaining their sizes makes the answer exact.
