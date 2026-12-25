# Transfer 472 — exact arithmetic of the hidden cycle lifts from the repaired carousel

Source [Opus S51f](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a) correctly rejects the C1/B1 quotient: the hidden child cycles are boundaries in an H1-zero parent. We use the [complete equality classification](https://github.com/eliottcassidy2000/each-problem/commit/730b95b357689253953721c0edc3ad5f61c7bfbb) to identify their exact integer coefficients and pair products.

For an H1-positive carousel substitution P, let ℒ be the external (live) cyclic triangles, ℓ=|ℒ|, and Z=∑_{C∈ℒ} ∂C, viewed as an edge-cycle vector with nonnegative directed coefficients m_e. For any vertex r, gauge the primitive cocycle to zero on the star at r. On edge e the resulting value is 1 if e and r form a live triangle with its cyclic orientation, and 0 otherwise. Sum these n normalized cocycles: the sum is exactly m_e edge by edge. Hence Z/n evaluates 1 on a primitive directed live triangle, and is harmonic because Z is a sum of cycles. In particular ||Z||²=nℓ. This reproves the harmonic formula via the concrete canonical quotient.

If the canonical block sizes are s_i, then for an edge e between blocks i→j of forward displacement d≤m, m_e is precisely the sum of sizes of the d blocks opposite that arc in the carousel. All internal coefficients vanish. For each individual block there exists a consecutive-block arc with that block alone opposite it. Consequently

gcd_e m_e = gcd_i s_i = g.

Thus Z/g is the primitive *edge-lattice* multiple of the harmonic cycle; its homology coordinate is ℓ/g. Primitive edge coordinates need not mean primitive homology coordinate. This gives an all-order integer normalization avoiding floating vectors and identifies the scaling explicitly.

## Three-bad parent
Let T be zero-H1 with three bad vertices S={x,y,z}, and P its unique repaired positive carousel substitution. For v∈S let J_v=∑_{C∈ℒ,v∈C}∂C, c_v=#those triangles. In the positive deletion card T−v the live triangles are exactly the external live triangles of P avoiding v. Indeed deletion does not introduce any cone killing an originally live triangle; internal triangles remain cone-killed by a surviving outside block, since the quotient before deletion has at least five blocks. At v=z the reversal only changes the internal arc of the merged module, so exterior cyclic triangles remain unchanged. The reversed edge is in exactly one live triangle xyz of P, removed by every bad deletion. It therefore has coefficient zero in each of the child cycle vectors. In common parent edge coordinates,

D_v = Z−J_v,     ℓ_v=ℓ−c_v,     ||D_v||²=(n−1)ℓ_v.

Every D_v is a genuine parent boundary because H1(T)=0. Let τ be its bad transitive triple oriented so that the patched cochain w evaluates +1. For *every* expression D_v=∑_TT a_σ ∂σ by transitive-face boundaries, the coefficient a_τ equals ℓ_v: w evaluates 1 on each live child triangle and zero on every other TT boundary. This proves the archive's mandatory-face observation for arbitrary fillings, with exact integer coefficient rather than numerical nonzero. For an individual live child triangle generator the coefficient is exactly 1. For primitive harmonic edge normalization D_v/g_v, where g_v is gcd of the child canonical block sizes (after deleting and merging emptied fibers), the coefficient is exactly ℓ_v/g_v. This is an integer because w is integral and the cycle vector divided by g_v has integral entries.

## Pair Gram formula
For v≠w in S, use the usual dot product in the repaired parent arc coordinates (all D's vanish at the flipped coordinate, so same as in T). Since Z/n evaluates 1 on every live triangle,

<D_v,D_w> = n(ℓ−c_v−c_w)+<J_v,J_w>.

The last term is completely local:
- edge vw contributes m_vw² (zero if not live);
- each edge incident to exactly one of v,w contributes its full live multiplicity m_e iff that edge with the other mark forms a live triangle;
- an edge avoiding both contributes 1 exactly when adjoining v and adjoining w both produce live triangles.

Thus arbitrary block sizes suffice to calculate the entire three-root Gram matrix and each primitive scale without enumeration of Ω2 or any real orthogonalization. This does not assert that every pairing lattice has unit Smith invariant factors; the coordinate primitive condition and cycle pairing remain different.

Three archive lenses: [split/inert/ramified three-filtration](https://github.com/eliottcassidy2000/math/commit/40a0bc9f93cf8e050d069744433507c40bb1459d) separates individual slots rather than their sum; [max-gap residue law](https://github.com/eliottcassidy2000/math/commit/04b83867a2217832387c4bc2c3a1b9e44595e2dd) keeps actual gcd, not the ambient size; [exact-near tail route](https://github.com/eliottcassidy2000/math/commit/7a4539487543e358b49db62fe0bbfe2c070b12f6) suggests subtracting the actual missing incidence. Hardy's [harmonic live-triangle formula](https://github.com/eliottcassidy2000/each-problem/commit/60e6fa559c82a6a97990b074f46dd3ba2c3282fd) and [bad-face coefficient correction](https://github.com/eliottcassidy2000/each-problem/commit/a658459d16a3f3fe9cfe8cc0f10d4964297b0b86) now have explicit integer expressions from the equality structure. The parent-boundary situation is exactly why C1/B1 is the wrong detector.
