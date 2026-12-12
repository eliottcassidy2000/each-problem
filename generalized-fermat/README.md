# Generalized Fermat over number fields

## Target

Classify the number fields K in which x^n+y^n=z^n has no nonzero solutions for any n≥3. The small exponents 3 and 4 are distinct from the unbounded prime-exponent problem; low-degree Fermat points on X+Y=Z are a subproblem, not a complete field classification. [Linked problem statement](https://github.com/KStarGamer/prompts-for-problems-i-like/blob/2aea2780679007b2e8c006c459d6f8839903fb2d/generalised-flt.md).

## Current boundary

[Exact fixed-support theorem](https://github.com/eliottcassidy2000/math/commit/1911225e5c53d47186521c0fab8d0e86756cce31) computes all exponent divisibilities in one S-unit lattice, separates the sixth-root torsion branch, and proves the one-prime exclusion for imaginary quadratic fields. [Ţurcaş](https://arxiv.org/abs/1710.10163) gives a conditional route to Q(i), not an unconditional full resolution.

## Next proof test

Find a restriction on the moving support that is uniform across exponents, or verify a residual modularity and level-lowering route on the actual Frey family. Keep the same projective mark when using valuations and torsion.

## Exact branches proved

[Fixed-support and imaginary quadratic classification](https://github.com/eliottcassidy2000/math/commit/17539d552ef514ce6a914fa7692d9bed83adb9a7). Effective S-unit enumeration and an integral power-lattice test determine every exponent at fixed support. Over an imaginary quadratic field, if one coordinate attains the minimum at every finite prime, only the torsion branch and the known quartic over Q(√−7) occur. This covers arbitrary two-prime support and forces three different nonempty colored defect sets in any new non-torsion solution. The unrestricted problem remains open.
