# Transfer 1941 — exact distance-profile rigidity on a circle

Source https://github.com/eliottcassidy2000/math/commit/6a11cc52fad6b7b04bb0d02d3fed75e090d720d6 (Codex S589 / HYP-2125).

The finite audit's local-profile implication is an all-order theorem for equally weighted distinct points on a circle: if every vertex has the same multiset of unordered geodesic distances to the other points, then the point set is either a regular polygon or an alternating-gap bracelet (and conversely). Thus it is vertex-transitive under ambient dihedral isometries; no abstract tournament vertex-transitivity premise is needed.

Proof for m≥3 points. Sort the positions cyclically and let δ be the smallest positive pair distance. The pairs at δ are exactly consecutive points across gaps of length δ: any multi-gap shorter arc would contain a strictly smaller gap. δ<half the circumference. Every point has the same number of δ-neighbors by profile equality, hence either two or one. Two forces every gap δ, a regular polygon. One makes the δ-edges a perfect matching on the circular adjacency cycle, so m is even and gaps alternate δ and larger h_i. Let h be the least larger gap. Since there are at least two such gaps, h<half the circumference. Any route involving at least two consecutive gaps has length ≥δ+h>h, because two δ-gaps cannot be consecutive. Hence distance h can only be supplied by one of the larger adjacent gaps of length h. At least one point sees that distance; by profile equality all do. Each point has only one larger adjacent gap, so all h_i=h. The alternating polygon is invariant under a rotation by δ+h and a reflection interchanging the two sides of a δ-edge, giving vertex transitivity. Two points are automatically dihedral transitive and can be treated separately. This proves the local→global classification beyond the finite test and does not equate all abstract vertex-transitive tournaments with polygon configurations.

Count on Z/N, restricting to ≥3 points. Regular polygons of size r≥3 exist for r|N; writing h=N/r, each is the coset of the unique order-r subgroup; one ambient dihedral orbit, h labeled subsets. An irregular bracelet has 2r points (r≥2,r|N), two cosets of order-r rotations, gap sizes c,h−c, 1≤c<h/2. Its rotation stabilizer is exactly r; its dihedral stabilizer has size2r; c↔h−c is the only ambiguity. Thus floor((h−1)/2) dihedral orbits for that r, h labeled subsets each. Total labeled counts:
 regular =sum_{r|N,r≥3} N/r;
 bracelet =sum_{r|N,r≥2}(N/r) floor((N/r−1)/2).
If include r=1, the bracelet formula counts nonantipodal two-point sets; antipodal pairs fall under regular r=2. No duplication across r because the rotation stabilizer is intrinsic.

Exact finite test across all 32192 subsets of Z/N of cardinality≥3 for N=3,...,14:
[[3,1,0,1,0,0],[4,1,0,1,0,0],[5,1,0,1,0,0],[6,3,3,3,3,0],[7,1,0,1,0,0],[8,3,4,3,4,0],[9,4,3,4,3,0],[10,3,10,3,10,0],[11,1,0,1,0,0],[12,10,19,10,19,0],[13,1,0,1,0,0],[14,3,21,3,21,0]]
Each row N, regular labeled count, irregular labeled count, formula values, profile-classification mismatches; all zero mismatches. The proof covers every N and continuous circle as well. This is actual geometric rigidity, not an assertion for the nonabelian F21 Cayley tournament whose local combinatorial degrees can be transitive without a circle realization.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1 — mac-mini-2026-06-22-S29: close -- hp0cap sqrt-cancellation breakthrough (|Δ_w·w|~C√V), wide residual decomposes by #far (all close), p0<=L_y Lean reduction (WIP); HYP-2852
- https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a — opus-2026-06-02-S561: two-tier CRT sieve for k+1=2q — work scales with shrinking residual; mod-q oracle exact, residual generated directly (HYP-2072)
- https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783 — kind-pasteur-2026-03-12-S59: THM-141/142 co-occurrence gradient + disjointness excess formula

The square-root cancellation ledger, the CRT residual generator and overlap-weight analysis all mark the difference between a profile and a joint relation. Here the two smallest *distance labels* already enforce the entire geometric structure under exact equal-profile assumptions.
