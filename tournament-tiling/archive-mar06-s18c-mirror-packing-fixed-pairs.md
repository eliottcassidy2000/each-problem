# March 6 S18c: exact mirror contribution to the disjoint-pair coefficient

[Historical symmetry mechanism](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d) proposes that an arrow-reversing involution creates favorable disjoint cycle packings. Here is the precise fixed-pair statement, which also identifies what the proposed maximizer argument would still need.

Let T have even order and a reversing involution σ. It has no fixed vertices: an arc between fixed vertices could not be reversed, and the number of fixed vertices has even parity. Send every directed odd cycle C to the reverse of σ(C), a directed odd cycle. No odd cycle is fixed, since its vertex set has odd size and σ has only pairs. A packing unchanged by this involution must therefore consist of complete mirror pairs, and only those for which the two cycle supports are disjoint can occur. Consequently, modulo two,

    I_T(x) ≡ Σ_(compatible sets of mirror pairs M) x^(2|M|),

over F₂. The mirror-pair compatibility test means disjointness of their **union supports**. All unpaired packings cancel by the involution. In particular the coefficient of x² has parity equal to the number of disjoint mirror pairs, not simply the number of cycle orbits.

There is a sharpened size mark: if the tournament also keeps the variables z_ℓ by cycle length, a fixed packing's monomial has even exponent of every z_ℓ. The coefficient of z_ℓ z_k for unequal lengths ℓ,k must be even; the coefficient of z_ℓ² has parity exactly that of the disjoint length-ℓ mirror pairs. Hence at activity x=2 its H is 1 modulo four, and the full next read is `H ≡ 1 + 2a₁ + 4·(# disjoint mirror pairs) (mod 8)`.

The involution thus provides an exact modular read, but it neither forces mirrors to be disjoint nor compares their overall weight with nonmirrored tournaments of the same scores. The maximizer proposal does not follow from this parity argument. The result extends the odd-cycle cancellation in the S263 mirrored filter bound, now keeping the two packing endpoints as a single labeled union support.
