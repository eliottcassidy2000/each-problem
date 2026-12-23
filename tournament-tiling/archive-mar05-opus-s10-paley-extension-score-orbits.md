# March 5 opus S10: exact orbit inventory for Paley one-vertex extensions

[Historical Paley extension checkpoint](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9) compares the best order-eight count with an extension of Paley(7). Before looking at Hamilton counts, here is the exact affine-orbit census of the extension choices at each new-root score. It is an orbit count for named-root extensions under the affine square group; no theorem about the full Paley automorphism group is needed.

For p≡3 mod 4 prime let h=(p−1)/2. The new vertex is specified by the subset it beats. The affine group x↦ax+b with a a nonzero square has order ph. Its score enumerator on subset orbits is

    ( (1+z)^p + (p−1)(1+z^p)
        + p Σ_(d|h,d>1) φ(d)(1+z)(1+z^d)^((p−1)/d) ) / (ph).

The identity gives binomial coefficients, each nontrivial translation is one p-cycle, and every map with a≠1 has one fixed point and is conjugate by a translation to multiplication by a. A multiplier of order d cycles all p−1 other vertices in orbits of length d. Applying Burnside with the size mark proves the formula. It is invariant under subset complement, exchanging the root scores k and p−k without requiring a fixed-root isomorphism between the two extensions.

At p=7 the numerator becomes (1+z)^7+6(1+z^7)+14(1+z)(1+z³)^2; the coefficients after division by 21 are (1,1,1,3,3,1,1,1). In particular the central score classes already consist of three different affine neighborhood geometries on each side. A single response depending only on score, as in the recent arc-transitive one-insertion result, cannot separate these marked geometries. The enumeration bridges the original Paley extension case, the March S11 rooted extension polynomial, and the peer's named two-insertion register. It does not determine an unmarked optimal tournament or assume that a Paley card, once present, remains distinguished.
