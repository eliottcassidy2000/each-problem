# Minimum failed comparisons in the 64-row additive binary seam

**Solved: the unrestricted minimum is 224.** The three-bit quotient attains it. Littlewood established the minimum using the absence of 50, 52 and 54 errors on 32 rows and the cross-cost of an optimal affine half. [Exact minimum proof](https://github.com/eliottcassidy2000/math/blob/3898b6f47885986a2c1e98fbb0c2fdb3612c9b90/research/littlewood_additive_seam_exact_64_by_anchored_groups_20261213.md).

**Alternate exact lower bound:** [Affine-code proof](https://github.com/eliottcassidy2000/math/blob/205657bb2085ade8b1a9c272f71db2e87059e680/research/heraclitus_additive_seam_exact_224_affine_divisible_code_20261213.md). Separating the affine halves excludes 220 by degree integrality and 222 by the variance of the only possible short direction codes. This argument needs the absence of 52 on 32 rows but not the absence of 54.

**Equality:** every minimum mask consists of the eight error cliques formed by cosets of one three-dimensional binary subspace. There are 1,395 masks on named rows and 2,925,527,040 covector assignments. [Equality proof and replay](https://github.com/eliottcassidy2000/math/blob/881903fd3bc00ac8b387f112e6ceff4394d41359/research/a203069_wheel_density_and_exact_dyadic_resets_20261213/EQUALITY64.md).

**Next question:** whether the three-bit quotient is optimal at 128 rows or in arbitrary higher rank, and how large the stability neighborhood is. This is a local repair problem, not existence of a full mixed cover or a prime bound.
