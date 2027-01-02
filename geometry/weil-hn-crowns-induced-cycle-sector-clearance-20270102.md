# Crowns: arbitrary-length induced-cycle sector lemma and exact max-min clearance

2027-01-02. Personally read the complete pinned source § Crowns and their sectors (all subsections and EOF): https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/crowns.tex (full 29496-character TeX, blob 2a4b66e90dbc9a69e536170d6e784840e65d2554). The source derives signs from component straddling, pointing from blockers and opposite beams, the crown interface cycle and punctured palettes, annulus seam existence via midpoint crossings and Hausdorff limits, the sector theorem with the open-pentagon middle hull pinned, local crown finiteness, seam pinning, freedom and triple-blocker elimination through a two-stage perturbation of ghost tangents/regular readings. This is a source reading and two independent interval lemmas, not a replay of all geometric assumptions, the chosen-cover persistence argument, or SAT.

## 1. The full cyclic hull case works at arbitrary valence without a separate winding assumption

Take m>=4 closed nonempty circular arcs I_i of length <π such that their intersection graph is EXACTLY the induced cycle C_m. (Each consecutive pair meets, every nonconsecutive pair is disjoint.) Choose any b_i in I_i intersect I_(i+1). Join b_(i-1) to b_i by the unique path inside I_i, forming a closed traversal. Then the traversal has degree +1 or -1, depending on the orientation of the index cycle; all its segments have strictly positive oriented length after choosing the positive orientation. Accordingly the sectors partition the circle, and are contained in their respective hulls.

Proof: since the neighbors I_(i-1), I_(i+1) are disjoint, their intersections with I_i are nonempty disjoint compact subintervals. There is a positive open gap between them INSIDE I_i meeting no other arc at all. The path in I_i between the chosen overlap points crosses this gap once, and no other segment can cross it. The signed crossing count at a generic direction equals the degree of the closed traversal. At the gap for each i it is exactly ±1 with the sign of that segment. Hence all signs equal and the common degree is ±1. Since the whole traversal moves monotonically once around the circle, its individual intervals are disjoint in their interiors and cover once.

This applies to any number of marks, not merely 4 or 5. It concerns sector placement AFTER adjacent through-hull intersections and blocker disjointness have been established. Those adjacent intersections in the manuscript come from its annulus/limit seam argument; the interval lemma alone cannot establish actual seams or pointedness. If an open pentagon has an allowed extra chord, its triple intersection is a different case: use the source's pinned middle hull rather than this induced-cycle lemma.

## 2. Exact maximum minimum sector width

In either source case, suppose overlaps (or pinned singleton choices for the open pentagon) have been lifted coherently to intervals J_i=[L_i,U_i], with J_(i+m)=J_i+2π. Choose b_i in J_i, b_(i+m)=b_i+2π. Then the maximal possible common lower bound w on all sector widths b_i−b_(i-1) is EXACTLY

    w* = min( 2π/m, min_{i mod m, 1<=k<m} (U_i−L_(i-k))/k ).

Necessity: sum all widths, or sum k consecutive width inequalities. Sufficiency: if w satisfies the finite bank, take

    b_i = max_{0<=k<m} [L_(i-k)+k w] .

This lies between L_i and U_i. To see b_(i+1)>=b_i+w, shift the maximizing k forward by one. If k<m-1 the resulting term occurs in the next maximum; for k=m-1 use L_(i+1-m)+m w<=L_(i+1). The periodic translated copy is automatic. This proves attainment, with no linear-program tolerance or independent averaging. It also works with more pinned boundaries or restricted subintervals; if the computed w*>0 there is a literal placement satisfying them. In the full cycle positivity itself follows from lemma 1; in the open pentagon it follows from the pinned source construction.

For each sector, choose its midpoint direction, leaving closed subintervals of clearance up to w*/2 from the endpoints. These are legitimate compact interior intervals to which the source's Freedom Lemma applies. The formula cannot by itself provide a quantitative common radius for freedom because spatial component and contact moduli are separate geometric data. It prices the angular register only. The upper bound 2π/m can be strict: first-order overlap restrictions make the exact limiting block a named physical seam.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 (shared endpoints), https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60 (physical return clocks), https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (literal clearance). Gauss's faithful fan direction realization and Euler's explicit phase-coloring separate algebraic direction carriers from the actual geometric constraints; here the sector clearance is an exact finite parameter once the real hulls have been obtained, not a finite-direction coloring of the full plane.
