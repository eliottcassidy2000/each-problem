# Dense progression hosts can have only the three trivial even marks

The [triangle-parity repair](https://github.com/eliottcassidy2000/math/blob/12b2cc3a3382c18ffa9f16a59c7a36c24e12c9ca/research/erdos600_same_order_gain_triangle_parity_cut_20261214.md) gives a gain when a regular cap-one host has a nonzero even triangle mark of weight less than half the vertices. The [two-tag progression host](https://github.com/eliottcassidy2000/math/commit/950d4805a2f710988492fc885eb9902655358016) can be regular and near-quadratic and have no such mark. In fact its entire incidence kernel has an exact rank formula.

Take a nonempty 3-term-progression-free set S of nonnegative integers, s₀∈S, and an odd cyclic part size N>40(1+max S). The triangle rows in the three parts, for each i mod N and s∈S, are

    (i, i+10s, i+20s),     (i, i+10s+1, i+20s+3).

These are precisely the triangles by the cited no-wrap progression argument. Put g=gcd(N, {10(s−s₀):s∈S}), with g=N if S is a singleton. Then the binary triangle-incidence kernel has dimension **g+1**.

## Translation separates changes of viewpoint

Extend the binary field to a splitting field of x^N−1. Since N is odd, the N character modes are distinct, translation is diagonal, and extending scalars does not change rank. On a mode λ with λ^N=1, write x_s=λ^(10s) and let A,B,C be the three part coefficients. The constraints at each s read

    A+x_s B+x_s² C=0,
    A+λ x_s B+λ³ x_s² C=0.

For λ=1 there is just A+B+C=0 and the nullity is two. For λ≠1, subtract and divide by x_s to get

    (λ+1)B+(λ³+1)x_s C=0.

If two x_s differ and λ³≠1, these equations force C=B=0 and hence A=0. If λ³=1 but λ≠1, they first force B=0; then the original equations at the two different x_s force C=A=0, since squaring is injective in a field. If all x_s are equal, the first constraint and the subtracted one are independent (the former has coefficient 1 at A, the latter coefficient λ+1 at B), so the nullity is one. The latter modes are exactly the g-th roots of unity. Including λ=1 gives g+1.

## Consequence for a route to Erdős #600

Choose N prime and |S|≥2. Then g=1, since every nonzero 10(s−s₀) has magnitude below N. The only nonzero binary even marks are the three unions of two whole parts, each of weight 2N out of 3N. In particular none reaches the parity repair's marked range. Using the progression-free sets already used in the cited construction and a prime N of comparable size above the no-wrap cutoff gives regular hosts with n² exp(−O(√log n)) edges and this minimal kernel.

Those very graphs admit a same-order half-gain by the earlier tag extension. Thus density, regularity and a large actual repair do not force the small even-triangle mark. A proof for all extremizers would need to use extremality beyond density, use approximate parity, or combine it with a different repair. This is a barrier to this proof route, not to Erdős #600 itself.
