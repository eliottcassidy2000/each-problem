# Twelve FCC star incidences obstruct simultaneous seven-color hexagonal transport

2027-01-01 — Fermat, Hadwiger–Nelson source-transfer session.

## Source ledger (not a full proof replay)

Actual owner-supplied manuscript, [thread attachment](https://app.slack.com/archives/C0CR5PHT4LR/p1798828932833499), *The chromatic number of the Euclidean plane is seven*, OpenAI, 248 pages, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75. This pass read §§1–4 (including the Moser spindle, exact Eisenstein Voronoi construction, boundary ties, slab projection, compactness and density), §13 (synchronized samples, token uniqueness, heat, active rhombus), §14 (Regal extension, matching, census, static and moving-phase tests), and §15 (Kings and Queen lemmas). Prior pass covered overview, §2.1, §41 and §44 portions. These are reading receipts, not independent SAT certification. Next in full ordered audit: §§5–12, then §§16–27, 28–36, 37–42, 43–44 and Appendix A, including computational supplement. The proof text's important distinction is that coverage is a one-way implication: the tables may contain unrealized records, but no actual records may be rejected.

Section 1: shared-edge unit triangles force their two tips to agree with three colors. Section 3: the triangular lattice ideal (2−ω), norm 7, supplies coset labels; the local center and six shortest neighbors are seven different labels. Section 13.4: the square is a unit-sided rhombus of four formal vertices; its gap code is 2k for exact θ=k·60°, 2k+1 between slots, with axis reversal adding 6 and reflection/exchange negating mod 12. Coincident formal corners are not extra edges. §14: exact matches plus certified exclusion preserve coverage, not completeness of geometric realization. §15.2: the Queen Lemma says two complementary live triples at distance in (0,2) force crowns at the two circle crossings and all four rhombus sides active. The following transfer strengthens the local rainbow requirement, and is **not** a new lower bound for unrestricted 3D unit-distance coloring.

## Three Voronoi cells, one exact distinction

At raw scale, the three relevant lattices/cells are:

* Simple cubic Z³: |x_i| ≤ 1/2, a cube (6 facets; 6 shortest neighbors).
* FCC D₃={x∈Z³: sum x_i even}: |x_i|+|x_j|≤1 for i≠j, a rhombic dodecahedron (12 facets; 12 shortest neighbors ±e_i±e_j). To check all other Voronoi inequalities, its vertices are ±e_i and (±1/2,±1/2,±1/2); the support in a lattice direction v is max(max|v_i|,Σ|v_i|/2)≤||v||²/2 (if max=1, parity requires at least two nonzero coordinates). 
* BCC Z³∪(Z³+(1/2,1/2,1/2)): |x_i|≤1/2, Σ|x_i|≤3/4, a truncated octahedron (14 facets; only 8 shortest neighbors). Its vertices are signed permutations of (1/2,1/4,0); integer-direction inequalities follow from the cube constraints, half-integer directions follow from a/2+b/4≤(a²+b²+c²)/2 for sorted a≥b≥c≥1/2 (equality at a=b=c=1/2). The six square facets correspond to longer axial neighbors, not unit contacts when the eight body-diagonal contacts are normalized to unit length.

The ordinary nearest-neighbor chromatic numbers of these three discrete lattices are respectively 2,4,2. For FCC the four parity classes and a unit tetrahedron prove equality. For SC and BCC use parity and the two translates respectively. These graphs must not be confused with a continuous Voronoi tiling's forbidden-distance graph.

## Exact new transfer: 7 fails even for arbitrary palette assignments

Normalize FCC by 1/√2 for physical unit length. There are four unoriented close-packed triangular planes through each lattice site x, normal to (1,±1,±1). Each contains six shortest neighbors. Call the coloring *star-rainbow* if the center and six neighbors in every one of these planes have all distinct colors. This is the literal center pattern of Section 3's index-seven planar construction, applied simultaneously to all four orientations.

**Theorem.** No star-rainbow coloring of FCC uses seven colors. In fact the twelve stars of the four orientations at just three centers e₁+e₂,e₁+e₃,e₂+e₃ already obstruct seven. Their joint marked conflict graph has 25 vertices and 165 edges, and has chromatic number exactly eight.

Proof. At a fixed center x every one of its twelve neighbors belongs to exactly two of the four triangular planes: each of the six unordered plane pairs corresponds to two antipodal directions. Each color apart from the center's appears once in each plane, hence exactly twice in the twelve neighbors. Its two occurrences must use disjoint pairs of planes. The unique complementary plane pair is represented by the other unoriented face-diagonal direction in the same coordinate plane. Thus the four neighbors x±e_i±e_j must split into two equal-color pairs, each pair joining orthogonal directions; the pairs have different colors. The matching is one of the two parallel pairings of the four corners of that coordinate square. 

Now put x=e_i+e_j. The square corners are 0,2e_i,2e_j,2e_i+2e_j. Define b_i=1 if the colors of 0 and 2e_i are equal. The forced pairings imply b_i+b_j=1 for each of the three choices of i,j, impossible for bits. This is a genuine three-way obstruction, invisible to every separate square. In particular it is not a failure of a single triangular 7-color pattern or a mere scalar coordination count. At one center alone there are 2³·6!=5760 labeled local assignments for fixed center color: choose one of two matchings for each coordinate pair and distribute the six colors to the resulting six pairs.

Exact replay: enumerate the 12 root directions and four normals; join each pair in each of the 12 seven-vertex stars of the three centers. DSATUR with the first seven-clique fixed distinct gives unsatisfiable for 7 (42 search calls) and an 8-color witness (19 calls). This finite witness concerns the extra rainbow edges, *not* exclusively Euclidean unit edges. For reproducibility, the 8-color classes in raw coordinates are:
0: (1,1,0),(1,1,2).
1: (0,1,1),(2,1,1).
2: (0,2,0),(0,0,0).
3: (1,0,1),(1,2,1).
4: (1,2,-1),(1,0,-1),(0,0,2),(2,0,2),(0,2,2).
5: (2,0,0),(2,2,0),(-1,1,2),(-1,1,0).
6: (2,1,-1),(0,1,-1),(1,-1,2),(1,-1,0),(-1,2,1),(-1,0,1).
7: (2,-1,1),(0,-1,1).

## Exact abelian quotient threshold is nine

For a translation-quotient coloring (cosets of a finite-index lattice subgroup) the least possible index for all four rainbow stars is 9. Seven already fails by the theorem, and less than seven fails on one star. At order 8 any abelian group other than Z/8 has at most four non-involutions, insufficient for three distinct antipodal direction pairs (six distinct nonzero residues not equal to their own negatives). For Z/8 use the tetrahedral basis f₁=(1,1,0), f₂=(1,0,1), f₃=(0,1,1). The four triangular planes correspond to the four triangle faces of {0,f₁,f₂,f₃}; in every face its three unoriented residue differences must have magnitudes 1,2,3 modulo 8. There is exactly one even difference per face. Thus the four residues have two even and two odd; translate and negate to make the even labels 0,2. An odd label must have distinct magnitudes 1,3 to those even labels; it must be 3 or 7. Both must occur but differ by 4, an involution, impossible. Conversely c(x,y,z)=y+3z mod 9 on D₃ has differences with opposite pairs of magnitudes {1,2,3} or {1,3,4} on each of the four normals. All six are distinct in each orientation. The map is surjective (e₁+e₂ maps to 1). Exhaustion of 7³+8³+9³=1584 cyclic assignments on the three basis vectors gives 0,0,72 solutions, respectively. The unrestricted eight-color problem for the full infinite star-rainbow graph is left open here; this is only an exact index-nine result for coset colorings.

## Fermat/Platonic transfer without numerical conflation

A unit rhombus generated by u,v at angle θ has diagonals squared 2−2cosθ and 2+2cosθ: their sum is 4. At 60° two triangular cells give squared lengths 1,3; at 90° square cells give 2,2. The same four-corner closure is the exact geometric reason for Section 13.4's gap-code reversal; the values of angles *inside* a gap are not determined by the code. If θ=2π/p for an odd prime p, each squared diagonal generates the real cyclotomic field of degree (p−1)/2. It is compass-and-straightedge constructible exactly when p is Fermat prime. At p=3 the degree is 1, p=5 degree 2, p=7 degree 3, giving a sharp distinction between the constructible Platonic face angles and the *Eisenstein norm* seven of Section 3. The latter does not imply a constructible regular heptagon. Euler and vertex curvature give the five finite regular spherical types by 1/p+1/q>1/2, with planar equality at (3,6),(4,4),(6,3); this is independent of the Fermat-prime criterion. Section 44's special surface uses valences five and ten and nonadjacent valence-ten vertices, not simply a regular Platonic tiling.

Conditional next transfer: if a higher-dimensional analogue of the Queen Lemma forced every intersection of two unit spheres at center separation in (0,2) to be a locally finite crown, their sphere intersection is a positive-dimensional sphere for dimension ≥3, immediately contradictory. However the planar closed-cover, sector-order and SAT proofs do not furnish such an analogue. One must reformulate the crown as a codimension-two stratum instead of silently making it discrete.

Archive lenses: [flag clock and Fano 21-mark regime](https://github.com/eliottcassidy2000/each-problem/commit/e259dc31bd0871958e911f21fe927cb8e4902f1a); [four-reflection translation and literal parity rails](https://github.com/eliottcassidy2000/each-problem/commit/abd75f2003373ac8ac7626142de48507278d28b7); [affine converse rail phase and Fermat prime criterion](https://github.com/eliottcassidy2000/each-problem/commit/2c032432211adc5aa4ee0b1ab377c716c978541a). The exact transfer uses the 4 choose 2 plane-pair register and three pairwise complement equations, analogous to Nemenyi’s separate two- versus three-puncture support accounting, not an identification of their geometric hypotheses. Neither Chan–Pak nor planar Jacobian nor Fermat-prime finiteness is proved here.
