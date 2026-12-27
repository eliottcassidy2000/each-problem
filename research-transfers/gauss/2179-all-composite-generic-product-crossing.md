# Transfer 2179 — every composite size ≥32 crosses 3N within the generic product class

Source https://github.com/eliottcassidy2000/math/commit/24dec2148f50e1c28c0ded428ba0650d5cde0abb (THM-433). This archive independently preceded our 2162 result that the first strict generic Cartesian-product 3N crossing is 32. Credit that prior result. Its further every-composite claim was checked only through 42. Here prove it for all composite orders by a finite seed interval and closure under disjoint translated unions.

Let u(k) be the maximum unit edges. A disjoint translated union of extremizers gives u(k+l)≥u(k)+u(l); put them sufficiently far apart so there are no unintended edges. The external primary data used here are Alexeev–Mixon–Parshall https://arxiv.org/html/2412.11914v2, Theorem 1 and Table 1. They establish all values through 21 and lower bounds through 30.

Three density thresholds propagate to all later k:
- u(k)>2.5k for every k≥16: check 16..30 from the table (16:41,17:43,18:46,19:50,20:54,21:57; the 22..30 lower bounds suffice). For 31 monotonicity gives u(31)≥u(30)≥93>77.5. Every k≥16 is a sum of sizes in [16,31] (write k=16q+r and put r into one block). Add edges.
- u(k)>2k for every k≥11: same argument using 11..21 and blocks of length11.
- u(k)≥7k/5 for k≥5, and u(k)≥12k/7 for k≥7: check [5,9] and [7,13], respectively, and propagate by the same block partition. All required inequalities hold even if the known optimum is not attained by one lattice.

For composite N≥32 choose a nontrivial factorization N=ab, a≤b. The generic Cartesian construction has density u(a)/a+u(b)/b. If a=2, b≥16, density>0.5+2.5=3. If a=3, b≥11, >1+2=3. If a=4, b≥8: b=8 means N=32 use 2×16 instead; b=9,10 has u(b)/b≥2, b≥11 even larger. If a≥5, b≥7 except a=b=6, the two density bounds give ≥7/5+12/7=109/35>3. The exception N=36 use 3×12. Thus every composite N≥32 admits a generic Cartesian-product construction with >3N edges. Together with THM-433 the sharp class spectrum is: no strict crossing below32; ties27,30; strict crossing at every composite size≥32. Prime sizes have no nontrivial full product.

This is stronger than monotonicity of unrestricted u(N), and is achieved by finite known seed families. It also demonstrates why the product threshold is distinct from the earlier unrestricted crossing (somewhere below32): adding special-angle contacts or changing the physical carrier can outperform generic factorization. No claim of exact u(N) for larger sizes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6a063168a670fd64d7d3cb7f6690de52e0f25474 — codex-2026-06-01-S517: stratify observer source predicates
- https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c — opus-2026-03-12-S62c: session close — 25+ connections, dihedral symmetry-breaking, p=13 global max
- https://github.com/eliottcassidy2000/math/commit/650f57668c7186b145bf24399c02f6b7ae111951 — opus-2026-03-23-S238: enumeration taxonomy — 10 new sequences, H odd, avg_deg/m→1, dH mod 4 balanced
