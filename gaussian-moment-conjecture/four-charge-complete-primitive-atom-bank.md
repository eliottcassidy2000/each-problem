# Complete primitive atom bank for the four-charge gluing obstruction

For coprime integers 2<=a<b, the nonnegative integral relations on the named charges (+1,+ab,−a,−b) form the monoid

    α+ab β = a x + b y,   (α,β,x,y)>=0.

The [four-charge obstruction](https://github.com/eliottcassidy2000/each-problem/commit/79934b2aedeaeae6ad07700a6b0eeff7fbb6ecef) exhibits an atom with α=1. The complete Hilbert basis consists of the four pair atoms, plus exactly a−1 mixed atoms. For each α=1,...,a−1 they are

    (α,1,x_α,y_α), x_α the representative of α a^(−1) mod b in [1,b−1],
    y_α=(ab+α−a x_α)/b.

The four pair atoms in the same coordinate order are (a,0,1,0), (b,0,0,1), (0,1,b,0), and (0,1,0,a).

Proof: a nonpair atom must use both positive and both negative labels, because all three-charge subbanks are pair-only by the cited coprime star criterion. If α>=a, x>=b, or y>=a, subtract respectively the first, third or fourth pair atom. Thus 1<=α<a, 1<=x<b, 1<=y<a. Then ax+by<2ab forces β=1. The modular equation determines x uniquely and the formula for y yields 0<y<a: the numerator lies between a+α and ab+α−a, and is divisible by b. Conversely each listed mixed atom is primitive. A nonempty subrelation using β=0 would require at least a copies of +1, which are unavailable. A proper subrelation using β=1 must omit at least one negative charge (otherwise the positive counts are forced to match the full relation). The remaining negative sum is at most ab+α−a<ab, impossible.

Induction on the coordinate sum decomposes every balanced vector into these atoms; this does not assert unique decomposition. A direct check of mixed candidates gave a−1 at each of 143 coprime pairs in 2<=a<=15, a<b<=25. This counts the exact structural support bank missed by all three-charge tests, not the number of nonzero scalar moments after specializing coefficients.
