# Archive transfer 5059–5061, with a sharper hourglass parity law

- [S59: torifying support versus retaining descent](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session59_f1_geometry_and_information_20261025/README.md). The shared AP-root packets distinguish a split toric chart, its nonsplit counts and Frobenius action. Matching point-count models or monomial supports does not imply descent of the relative branched map.
- [S60: six-root deletions of a seven-root hourglass](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session60_six_seven_geometry_20261025/README.md). The seven canonical forms correspond to actual root-deletion K3 correspondences, splitting the rational transcendental Hodge structure with its stated pairing scale. This is not an integral lattice splitting. The exact outer Picard rank 19 and hourglass rank 58 are archived results, not recomputed here.
- [S61: seven vertices from the Eisenstein lattice](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session61_hadwiger_six_seven_20261025/README.md). Retaining triangular faces in the index-seven torus quotient yields two Fano face systems. The two conjugate ideals and two classes give four labelled free kernels of one complex surface type. Source lattice coloring does not transfer blindly to the complete quotient or to a six-versus-seven plane result.

## Exact strengthening: projective root count modulo 128

Write M for the nine-root surface in [the preceding checkpoint](https://github.com/eliottcassidy2000/each-problem/commit/ccb2e5d08a6af6e17c629f0e146c641c50cf5853). For every odd q, let a and b be the indicators that −1 and 2, respectively, are squares in F_q. Then

    #M(F_q) ≡ 64 a(1−b) (mod 128).

Equivalently the count is 64 mod 128 exactly for q≡5 mod 8. This also proves that 64 is the best uniform power of two.

Proof. Over each admissible projective value point of the 3×3 affine grid, m nonzero labels give 2^(m−1) root lifts. Terms with m≥8 vanish modulo 128. Points with m=7, i.e. exactly two zero sites, come in pairs under central reflection: a nonconstant line fixed under this reflection passes through the center, and its grid zero set then has odd size (center plus opposite pairs). The nonzero constant form has no zeros. Thus the m=7 terms also vanish mod 128.

If the characteristic is not 3, a three-zero line is a middle axis (two choices; nonzero values proportional to {±1}), an outer axis (four choices; {1,2} up to scaling), or one of the two long diagonals ({±1,±2}). A line meeting all three columns has its row coordinates in an AP of this alphabet, so there are no other directions or intercepts except the horizontal cases. The three-zero admissible count is consequently 2a+4b+2ab. Multiplying by 32 gives the result. In characteristic 3 the grid is the full affine plane over its prime field, and the twelve three-zero lines all have nonzero values proportional to {±1}; hence their contribution is 32·12a≡0. This agrees with the same formula since 2=−1. This argument is an exact sign-orbit computation, not an estimate from a finite census.

The fixed-pattern reflection argument complements [Euclid’s physical wall obstruction](https://github.com/eliottcassidy2000/each-problem/commit/10c2f91a89bab4bec4a32ce05dbe56674e848aca): removing irrelevant degrees of freedom is valid only after identifying the actual fixed records, here the centered zero lines. No integer-square existence follows.
