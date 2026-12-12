# Exact rational Frobenius recovery for prime-degree reads

**Theorem.** For a bank consisting of distinct primes q₁,…,qₜ, put L=∏qᵢ. Two multisets of r nonzero algebraic numbers, each the roots of a polynomial over Q, are determined by their qᵢth-power multisets whenever **r < φ(L)**. At r=φ(L) ambiguities exist, with both polynomials irreducible over Q, and if t≥2 they can have equal determinants. In particular the three reads 3,5,7 recover every rational polynomial through rank 47, and rank 48 is sharp. This is a polynomial-level statement, not a claim that the ambiguous spectra are globally realized by companion sheaves.

This goes beyond [the sharp complex-rank classification](https://github.com/eliottcassidy2000/math/blob/800509fb2657d034607ffdb80716f4a0b459723d/05-knowledge/results/hardy_frobenius_sharp_cube_rigidity_real_coefficients_20261212.md) and the analysis of coefficient fields at that first complex rank. It concerns the first failing rank over Q itself.

## Lower bound: follow one Galois orbit of torsion packets

Subtract the multisets as signed integer multiplicities, and partition the nonzero support into cosets modulo μ_L. Power qᵢ can merge roots only within one such packet, so every packet has zero pushforward for every read. In its CRT coordinates Z/qᵢ, this says every line sum along every coordinate axis is zero. In particular, positive and negative masses are equal, and any nonzero entry can be moved to another nonzero entry with only one chosen coordinate changed (otherwise the corresponding line sum would not vanish).

Take a Galois orbit of b nonzero packets and fix one packet P=α μ_L. Its stabilizer is G_E for a number field E of degree b. The stabilizer acts on the coordinates of P by affine maps: the multiplier in coordinate i is its action on μ_(qᵢ), and the translation records σ(α)/α. Write H for the full image of G_E in Gal(Q(μ_L)/Q). Since [E:Q]=b, we have b|H|≥φ(L).

In the finite affine action, the kernel of the projection to H is a subgroup of the translation group. The coordinate prime orders are distinct, so that kernel is the product of the full translation groups on some subset T of axes. On any remaining axis whose multiplier is nontrivial in H, the action factors through H. This affine image is abelian and contains a nontrivial dilation. Commuting with that dilation forces every map to fix its unique center. Thus on this axis the action is scalar multiplication after recentering.

Choose a nonzero entry outside the center on every such remaining axis. This is possible: if an axis is at its center, its zero line sum supplies another nonzero entry on that line, leaving all earlier coordinates unchanged. In the orbit of the resulting entry, distinct projected multipliers H_out on the axes outside T give distinct points there (axes with trivial multiplier need not be used). The independent translations then give an orbit of size at least
```
|H_out| · ∏_(i∈T) qᵢ ≥ |H|,
```
since the kernel of H→H_out has size at most ∏_(i∈T)(qᵢ−1). Its entries all have the same nonzero signed multiplicity. The packet therefore has at least |H| positive mass, using equality of total positive and negative masses if the chosen entry was negative. All b conjugate packets have the same bound, so total positive mass is at least b|H|≥φ(L).

## Sharpness: induce disjoint parity cubes

Let F=Q(μ_L). In its Galois group use the subgroup J of sign choices (identity/inversion on each prime axis) with even parity if no axis has order 2. If an axis has order 2, take all sign choices on the odd axes, compensating their parity by translation on that axis. In either case |J|=2^(t−1). Let E=F^J. Choose primitive roots g_i of order qᵢ. For each σ∈J the even flip vector e(σ) gives the multiplicative cocycle β_σ=∏g_i^(e_i(σ)): composing inversions cancels the two corresponding exponents. By Hilbert 90 choose α∈F* with σ(α)/α=β_σ. The two parity halves of {α∏g_i^e_i} are spectra over E, of size 2^(t−1). Each read kills one coordinate and pairs the halves. For t≥2 both halves have the same product.

Multiply both spectra by u∈E* and take the union of all their Q-conjugates. Pick u so these conjugates lie in disjoint μ_L-cosets. This can be done with u=c+a for a primitive element c of E and an integer a outside a finite set: for two distinct embeddings of E, the ratio of their scaled packet bases is a nonconstant fractional-linear function of a, so it hits μ_L at only finitely many a. Both resulting polynomials are rational, their powered multisets agree, and disjoint packets prevent cancellation. Each side has degree [E:Q]·2^(t−1)=φ(L). Equal products survive induction when t≥2. Finally, J acts transitively on each parity half by all even flip vectors, including in the order-two case, and the absolute Galois group acts transitively on the packets. Thus each rational polynomial constructed here is irreducible.

The condition that the reads themselves are distinct primes is used in the exact CRT line sums and independent translation subgroups. Composite degree banks are a separate problem.
