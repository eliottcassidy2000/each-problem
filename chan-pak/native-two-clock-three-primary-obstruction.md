# The fixed-length two-clock aperture has a genuine mod-3 seam

Use the [one-apex word formulas of S327](https://github.com/eliottcassidy2000/each-problem/commit/5d96eed917ac3ca9782c962e81cfce525a25b14c), with fixed chain length n, endpoints x_1=1,x_n=0, and M_d=Σ_(i=1)^(n−d) x_i(1−x_(i+d)). The endpoint coefficient C_k in that note is exactly M_(n−1−k). Consequently set
`w_d=2^(d−1)+[d=1], v_d=2^(n−d)(3^(d−1)+1)`.
Then H=1+Σ w_d M_d and Q₂=2^(n+1)+Σ v_d M_d.

Modulo 3 each v_d equals 2^(n−1)w_d. For d=1 both sides are 2^n; for d≥2 use 3^(d−1)=0 and the fact that the exponents of 2 differ by an even integer. The constants agree too, since 2^(n+1)−2^(n−1)=3·2^(n−1). Thus Q₂≡2^(n−1)H mod3 on every board of the fixed length. At variable length one may change the sign, but still Q₂≡0 iff H≡0 mod3. In particular a completely unconstrained joint CRT aperture for H,Q₂ cannot be obtained from this family.

The linear span of **physical marked mixed contrasts** has no larger odd defect. Fix two interior positions at distance d, and evaluate the four boards obtained by freely setting those two bits, with all other bits and both endpoints fixed. The signed contrast 11−10−01+00 is (−w_d,−v_d), since the only joint contribution is the product across that marked gap. Use d=1 and d=3 (both available when n≥6): the determinant of these two contrast directions is
`2·(10·2^(n−3))−4·2^n = −12·2^(n−3)`.
Its odd part is exactly 3. Hence these directions generate the whole two-dimensional lattice over Z localized at every odd prime other than 3; at 3 the index is exactly three, the forced congruence above. Equivalently with `B=(Q₂−2^(n−1)H)/3` the two marked contrasts span all odd-primary outputs in (H,B). This is a difference-of-four-boards statement: it does not implement an independently selectable gadget, because linear background terms must still be kept when combining physical boards.

The same calculation explains the irrelevance of gap two for this contrast basis: w_2=w_1 and v_2=v_1. Gap three is the first one that reveals the second coordinate. The [seventh-trace intersection-bank simplification](https://github.com/eliottcassidy2000/each-problem/commit/636f94f194aa790b8b113cbf02329a48f5b6670b) likewise cancels only after actual descriptions are compared; it is not a license to combine arbitrary local boards.
