# Transfer 2162 — first 3N crossing for the full generic Cartesian-product class is 32

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55322 (S710), and the primary external small-order theorem/table: Alexeev–Mixon–Parshall, https://arxiv.org/html/2412.11914v2 (Theorem 1 and Table 1). The paper explains its 21-site triangle × wheel embedding. No new claim about the absolute u(22) or first unrestricted crossing is made.

For two finite planar point sets P,Q, the full generic rotated Minkowski sum P+Rθ Q has |P||Q| distinct points and exactly the Cartesian product of their unit-distance graphs. Proof: a collision or bonus unit-distance relation with both coordinate displacements x,y nonzero has equation |x+Rθ y|²=0 or 1. Its sinusoidal term is nonconstant, so only finitely many angles solve it; take any remaining angle. If one displacement is zero, the condition is simply the within-factor unit edge. Iterate for any number of factors. Thus density e/N is the sum of the factor densities. This concerns generic rotations only: special angles can produce bonus contacts.

By the established u(k) data through 21, every proper two-factor product of order N≤32 has both factor sizes at most 16 (and at least 2); its greatest possible edge count is max_{ab=N,a,b≥2} b u(a)+a u(b). More factors cannot exceed this because one may group them into two factors, each still a planar Cartesian-product realization. Conversely the two-factor maximum is generically attainable with extremal sets for a,b.

Exact composite-order table (N, best edges, factor sizes):
4 4 2×2; 6 9 2×3; 8 14 2×4; 9 18 3×3; 10 19 2×5; 12 27 3×4; 14 31 2×7; 15 36 3×5; 16 40 4×4; 18 45 2×9; 20 53 4×5; 21 57 3×7; 22 57 2×11; 24 66 2×12; 25 70 5×5; 26 73 2×13; 27 81 3×9; 28 83 4×7; 30 90 3×10; 32 98 2×16.
Prime orders cannot have nontrivial complete Cartesian factorizations. Hence first tie at 27, second at 30, and strict crossing first at 32, via edge × a 41-edge 16-point extremizer. In particular the known 85-edge construction at 28 cannot be a complete generic Cartesian product of smaller unit-distance graphs, even though the 21-point extremum is. Its gain must use a special angle, non-full product, or genuinely aperiodic carrier (these alternatives are not mutually exclusive).

The 32 cutoff is an exact restricted-class statement, not a proof of the 28 conjecture in the archive. The published table at 25–27 leaves room for earlier unrestricted crossings. This is parallel to the two-apex Mersenne construction: an exact product/graft carrier reveals a sharp restriction which disappears on general boards.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f — opus-2026-10-14-S32: prime-power bias / Collatz collector note - audit corrections (MISTAKE-607: ensemble vs time average, length-bias excess, tree at fluctuation level, 
- https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2 — kind-pasteur-2026-03-22-S20au: tournament JPEG v2 -- production-ready, 50x compression
- https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc — opus-2026-03-23-S201: 11 abstract mathematical perspectives on G_n — expander, moduli, quantum code, phylogenetic tree
