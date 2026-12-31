# The complete Jelonek divisor from a single generic coordinate

This strengthens [the all-coordinate test](https://github.com/eliottcassidy2000/each-problem/commit/31a27894ccc63c9662105023ecfb2f6265963dba). It applies to all generically finite polynomial maps over C; the constant-Jacobian hypothesis adds a distinct differential identity.

Let K be the target function field, L the source function field, d=[L:K], and B the normalization of the target in L. For each irreducible target divisor D, write E for the prime divisors of B above D, e_E for the ramification index, f_E for the residue degree, and v_E for the integer-normalized valuation. Let

    m_E = max(0, −v_E(x_1), …, −v_E(x_n)).

Only finitely many E have m_E>0: the poles of finitely many rational functions on the finite normalization are a finite divisor bank. For a primitive linear form l, let A_l be the leading coefficient of its primitive polynomial over the target polynomial ring (unique up to constant). Then

    ord_D A_l = Σ_(E|D) f_E max(0,−v_E(l)).

Indeed the monic minimal polynomial equals the product over the d K-embeddings. Over the completion at D, there are e_E f_E embeddings associated to E, each giving a valuation v_E(l)/e_E on the root when the target valuation is normalized to 1. The Gauss valuation (minimum valuation of the coefficients) is multiplicative, and for T−r it is min(0,v(r)). Primitivity after clearing denominators means that the minimum coefficient valuation is zero. These three facts give the formula. For a nonprimitive l its characteristic polynomial gives the same formula before taking the appropriate minimal-polynomial root.

For each E with m_E>0, let π be a uniformizer. The vector of residues of π^(m_E)x_i is not zero. Therefore the linear cancellation condition on l to make its pole strictly smaller is a proper complex linear subspace. Exclude these finitely many subspaces, and also exclude equalities between two conjugate values of l to make l primitive. Every remaining l has

    div(A_l) = Σ_D (Σ_(E|D) f_E m_E) D.

In particular its reduced support is the whole nonproper locus by the all-coordinate test, and the multiplicity is independent of generic l. This is not the lcm of individual coordinate leading coefficients in general: one maximizes the pole order on each sheet before summing across sheets.

A finite search needs no genericity oracle if a bound on the number M of poles is known. Use l_s=x_1+s x_2+⋯+s^(n−1)x_n. Each bad valuation and each unordered pair of embeddings forbids at most n−1 values of s, by evaluating a nonzero polynomial of degree ≤n−1 in the residue field or normal closure. Thus a bank of (n−1)(M+binom(d,2))+n distinct integers contains n good s. Their Vandermonde rows form a basis; scale one row to obtain determinant 1 without changing any valuation. Even without M, one can enumerate until n primitive rows with all reduced supports equal to the coordinate union occur. To certify multiplicities algorithmically, one can instead compare with the finite normalized pole bank above.

For a Keller map, a separate identity controls the volume form. On a smooth birational model carrying E and mapping to source projective space, the pulled-back source form dx_1∧⋯∧dx_n has order e_E−1 at E. This follows from equality up to a nonzero constant with the pulled-back target form. Locally along E, the target uniformizer pulls back to a unit times π^(e_E), and the remaining target residue coordinates are generically separable along E, so the order is exactly e_E−1. Equivalently, if a(E) denotes the coefficient of the relative canonical divisor over source projective space, then a(E)−(n+1)m_E=e_E−1 (the pullback multiplicity of the infinity hyperplane is m_E). For an actual affine sheet the Keller map is étale, so e_E=1 there. The identity is not an equality of pole orders for the original, fixed source coordinates, and the leading coefficient formula is not a discriminant parity formula. No unrestricted Keller conclusion follows.
