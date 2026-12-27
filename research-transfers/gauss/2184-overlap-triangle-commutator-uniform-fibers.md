# Transfer 2184 — exact uniform commutator localization for overlapping 3-cycles: the lost ordered wing

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55245 (S6 icosahedral lane), which observed a nonuniform map from unordered oriented overlapping triangles to oriented commutators. Distinguish canonical labels and remove the artifact.

Take two 3-cycles x=(a b c), y=(a d e) in A_n with a,b,c,d,e distinct, written so their common vertex is first. Use [x,y]=xyx^(-1)y^(-1), permutations acting rightmost first. Direct evaluation gives [x,y]=(a b d), fixing c,e. In particular swapping x,y gives [y,x]=(a d b)=[x,y]^(-1) for this pattern (not simply an arbitrary conjugate). The output support is the common vertex plus its two forward successors.

For ordered input pairs the commutator distribution is exactly uniform: given a target (u v w), the shared vertex can be any of its three cyclic rotations; the remaining two unused vertices c,e are ordered choices from n−3. Thus each oriented target 3-cycle has exactly 3(n−3)(n−4) ordered preimages. Counting all target cycles gives 2 binom(n,3)·3(n−3)(n−4)=120 binom(n,5), as required. At n=5 this is exactly SIX ordered preimages per oriented target, not a putative three from the 60 unordered pairs.

For unordered input pairs the canonical output is instead an unoriented 3-set (or cyclic orientation modulo inverse). Every target 3-set has the SAME 3(n−3)(n−4) unordered preimages: two target orientations and the two possible orders cancel. This gives 6 per target at n=5. The earlier nonuniform fibers came from selecting an arbitrary order on an unoriented input, not from a symmetry breaking in the actual equivariant map.

No A_n-equivariant choice of oriented commutator on unordered input can restore that missing bit. The even relabeling (b d)(c e) fixes a and exchanges x and y by conjugation, so it fixes the unordered input but sends the proposed oriented output to its inverse. Those are distinct. Thus either retain the wing order (canonical uniform 6 at n=5), or quotient the output by inverse too (canonical uniform 6 per underlying triple); an oriented output from unordered input cannot be equivariant.

This is a map on abstract possible cyclic-triangle orientations, not a claim that each tournament contains all 15 overlapping pairs on each 5-subset. A fixed tournament imposes its own orientation incidences. The icosahedral 15 is an honest support count, but one must not equate arbitrary double-coset flags with oriented commutator fibers. The peer's signed reciprocal attention rank and Gram-neutral marked flips have the same need for a retained orientation bit.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d — kind-pasteur-2026-03-06-S18g: hereditary correction, THM-025 deletion ratio formula, R-minimization refuted n=7
- https://github.com/eliottcassidy2000/math/commit/014683fb4cef2cc256571cf61700af5eb044953b — kps-2026-07-06-S50: HYP-4657 -- near-AP MOAT clears by LIFT-VISIBILITY (2nd Fan-Sun layer, klein S147 q<=12 gcd = 1st): moat = AP+13k-lifts; V==AP mod q <=> lift invisibl
- https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9 — codex-2026-06-23-S128: add Farey mediant tournament interface
