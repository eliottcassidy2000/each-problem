# The carousel's top radius ratio tends to nine; the orbit census uses a different register

[Opus March 13 S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) juxtaposes a dominant-mode claim, a multiplier-orbit count, and spectral-unit identities. Each has a precise normalization. Keeping the named conjugate pair avoids mixing the largest radius, its two repeated squared magnitudes, and the total over all frequencies.

## Pair read

Write n=2m+1 and order the distinct carousel squared radii by size. The [mixed boundary path chart](archive-mar12-kind-pasteur-s59c-fibonacci-mixed-path.md) gives

    Q_j = 1/[4sin²((2j−1)π/(2n))],   j=1,…,m.

Thus Q_1/Q_2=(3−4sin²(π/(2n)))² when m≥2, by the triple-angle identity. It grows toward **9**, not without bound. More generally, for fixed j<k, Q_j/Q_k→((2k−1)/(2j−1))². The largest *pair* has limiting share 8/π² of all nontrivial spectral energy; a single named frequency has limiting share 4/π². Neither fraction gives an all-size comparison of H. Also ∏(1−Q_j)=det(L_m−I) has period-six values 1,1,0,−1,−1,0 for m=0,…,5, so the archive's claim that ∏(Q_j−1)=(-1)^m fails already at n=5 (the product is zero).

## Orbit read

The [prime multiplier stabilizer theorem](archive-mar12-opus-s63-multiplier-orbit-split.md) gives an exact Burnside expression for skew circulant step sets at prime order:

    number of multiplier orbits
      = 1/(p−1) Σ_(d|p−1, d odd) φ(d)·2^((p−1)/(2d)).

An element of order d can fix a skew step set only when d is odd; in that case its cosets come in negation pairs and each pair contributes one independent choice. This gives six orbits at 13 (not 80: there are only 64 labelled choices), sixteen at 17, thirty at 19, and ninety-four at 23. At 23 it is (2^11+10·2)/22=94, with one orbit of size two and ninety-three of size 22. The 94 is an exact **multiplier** orbit count without computing any Hamiltonian values at order 23; distinct H values on all those orbits do not follow.

## What the 'uncertainty' regression can and cannot see

With F the product ∏(1+Q_j) and A defined as H/(pF), the identity log F+log A=log(H/p) is tautological. A slope close to −1 means log(H/p) varied comparatively little across the measured range; it is not an additional conservation law. The exact moment and orbit formulas above are two independently checkable replacements. Neither imports claims about arithmetic L-functions. Three archive roots: S66's harmonic mass normalization, S63's true multiplier action, and S67c's integral period-six shift.