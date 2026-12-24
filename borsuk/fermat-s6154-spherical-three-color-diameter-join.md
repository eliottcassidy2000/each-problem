# S6154 — all-order spherical three-color lemma and diameter-join obstruction

Pass219/base1452. [Archive Borsuk ten-point case and circle lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conjectures_io_crosswalk_borsuk10_20261126/README.md). Self-contained geometry theorem; not a proof of four-dimensional Borsuk or a submission to Conjectures.io.

**Lemma.** A finite set on a two-sphere with positive diameter and all central minor angles at most θ<=π/2 can be partitioned into at most three strictly smaller-diameter sets. Scale to unit sphere and put c=cos θ>=0, taking θ equal to the actual angular diameter. Let p be the closest point to zero of the convex hull of the sites. It is nonzero: any convex combination has squared norm >=Σ weights²>0. The supporting plane p·x=||p||² contains the convex face expressing p, so p is a convex combination of at most three sites (plane Carathéodory, or eliminate an affine dependence). If the weights are λ_i, pairwise dot products >=c give
||p||² >= c+(1−c)Σ λ_i² >=(1+2c)/3.
The minimality of p gives p·u>=||p||² for each site u (differentiate the squared norm on the segment from p to u). Thus all sites have polar angle r<=R, cosR=||p||, relative to p/||p||.

Divide the azimuth into three sectors each of angle 2π/3; rotate boundaries off the finitely many nonpolar sites, put the pole in any sector. In one sector the azimuth difference is strictly less than 2π/3. Two sites of polar angles r,s<=R satisfy
u·v=cos r cos s+sin r sin s cos(Δφ)
 >= cos²R−(1/2)sin²R >=c.
The first compared angle inequality is strict if r,s>0. If one site is the pole, dot≥cosR>=sqrt((1+2c)/3)>c for c<1 (positive diameter). Thus all intra-sector pairs have dot strictly greater than c, equivalent to strictly smaller distance. QED.

**Application to R4 diameter graphs:** the common diameter neighbors of any diameter edge lie on a two-sphere of radius sqrt(3/4) in the three-dimensional perpendicular bisector through its midpoint (normalize diameter1). Their pairwise dot on the unit sphere is >=1−1/(2·3/4)=1/3. The lemma shows their diameter graph is 3-colorable. Therefore no diameter graph in R4 contains K2 joined to a subgraph of chromatic number>=4, at ANY order. If both vertices are universal, remove and color the rest with three colors, then restore two distinct colors. This strengthens the old finite critical-block census: its 7-,8-, and now arbitrary-size 4-critical factor joined to K2 is ruled out geometrically, without any forbidden-near-clique enumeration.

A second all-order exclusion: no two nonbipartite induced subgraphs can be joined completely in an R4 diameter graph. From cross distances1, subtract four squared distances to show their difference spans orthogonal. Each has dimension>=2 (a line has at most one diameter edge), so both dimensions exactly2 and their complementary affine planes intersect once. Translate intersection to 0. Orthogonality and cross distance show both sets lie on circles with radii whose squares sum1. One radius>=1/sqrt2, so pairwise angles <=π/2 <2π/3. The archive circle lemma forces at most one diameter edge in that factor, contradicting nonbipartiteness. This is independent of how many vertices each factor has.

Combining with Gallai critical decomposition from the archive, any 6-vertex-critical R4 diameter graph with disconnected complement must have **exactly one singleton factor and one connected-complement 5-critical factor**, or be impossible. Indeed a pair of nonsingleton factors have chromatic numbers>=3, excluded; a lone nonsingleton plus >=2 singletons is excluded by the K2 lemma or the circle common-triangle argument (for >=3 singleton factors the remaining common circle graph has at most one edge, so χ3 impossible). A pure singleton join K6 is impossible. The remaining one-apex factor and connected-complement 6-critical case are not solved. In particular at 11 total points this removes the new potential 9-site 4-critical block, leaving a 10-site 5-critical block plus apex and an indecomposable 11-site block. This does NOT establish the 11-point theorem.

## Three archive roots
- Old ten-point critical complement enumeration: the K2-side finite obstruction is replaced by an all-order geometric lemma.
- S6143 point-plane parity: keeping the actual local geometry (circle or sphere here) provides more than an aggregate count.
- S6150 finite-field triangle tags: the carrier is a literal triangle, not mere scalar motif abundance; the cap supporting face uses at most three sites by exact convexity.
- [Weil/Parmenides/Lagrange order9 all-balanced partition result](https://github.com/eliottcassidy2000/each-problem/commit/d649254cfe67570bc597d42e8847e034b0791a2e) distinguishes a named balanced partition from every partition. Here the cap sectors cover all actual points, with no geometry-free leap.

Open: acute spherical sets in three-spheres common to a diameter apex, indecomposable critical diameter graphs, and full Borsuk dimension4.
