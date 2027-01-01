# Joint cap-cone tariff in the cubic, FCC and BCC face-normal banks
2027-01-01. Personal source pass: actual [Hadwiger–Nelson §6 Local geometry](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/local.tex) read through all five subsections and the two-projection figure. Prior personal sequential pass §1–5; §7 next. This is a mathematical source read, not a verification replay of the subsequent tables.

## Source dependency docket
- Regular closed color interiors and connected sets give Straddle: a strict crossing excludes a color, components have diameter at most 1, and mixed cross-distance components would give two infinite sets at mutual distance 1. The last argument uses the planar dimension, not only the topology of the cover.
- Boundary bumping, finite-union dust and Alexander duality give connected interface graph; nonlive sets have dust via a unit-circle witness. Fourfold dust uses an arc longer than 120 degrees and the contradiction to a two-color palette being live.
- Stroke Rule uses a clopen cut around the common dust locus before recoloring one color inside a patch of diameter <1. The boundary must avoid the other marks. A nonlive entire palette is hard.
- Polygonal patches preserve properness and destroy circular arc persistence, forcing radial contacts on regular shared arcs. The No Burst induction propagates outward contacts one integer radius at a time; lattice recurrence sends rescaled arcs to whole lines, and varying rational directions yields an open sector of double points. This is stronger than a single finite outward chain.
- Clean Arc Rule reduces live sets to the pair/triple blocker bank; perpendicular beams force a blocker to leave at least two other palette colors. The Articulation Lemma forces exactly two tangent branch arcs through the point, with antipodal stroke centers. Pair Separation forbids a range of joining directions, and the final two-projection step uses the smaller branch having at most two colors. None of these geometric conditions follows merely from the K5 algebraic frame rank.

## Joint cap theorem
Extend Riemann's one-axis cap estimate (actual [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/0ea9b1c6fadd703fc3c5f636907496bc55a14bc7)) to several *marked patches for the same pair of colors*. Work in R^d, d≥2, with a regular closed cover and x=0 belonging to H_a∩H_b. Assume for each i that a neighborhood of the closed unit spherical cap with unit axis u_i and half-angle β_i∈(0,π/2) uses only a,b. By compactness of the finite caps there is a common positive neighborhood thickness ρ. For sufficiently small δ, all distinct cross-pairs p∈H_a,q∈H_b within B(0,δ) have unit secant v=(p−q)/||p−q|| satisfying
 |u_i·v| > sin β_i = s_i, for every i.
Proof: if |u_i·v|≤s_i, a vector w in the closed cap is perpendicular to v. The common unit intersection point y=(p+q)/2+sqrt(1−||p−q||²/4)w lies at distance ≤δ+1−sqrt(1−δ²) from w. Choose δ making this <ρ. Approximate p,q by their respective interior points; the perpendicular projection of w varies continuously for a fixed nonzero p−q. A common intersection remains in the only-a,b neighborhood. Both colors are forbidden there by interior properness. This gives the strict simultaneous inequality. Regular closedness at the shared point guarantees distinct interior points arbitrarily near it, so an impossible secant bank excludes the assumed cap configuration.

Here is a finite sharp criterion for the cone inequalities *alone*. For a sign pattern ε∈{±1}^k define
 D_ε = dist(0, conv{ε_i u_i/s_i : i=1,...,k}).
There exists a unit v passing all strict inequalities iff max_ε D_ε>1. Indeed for a passing v the appropriate signs give v·z>1 for every convex combination z. Conversely if D_ε>1 and z* is the closest hull point, the variational inequality z*·(z−z*)≥0 proves v=z*/||z*|| has v·(ε_i u_i/s_i)≥D_ε>1. Every hull optimum needs at most d+1 marked axes by Carathéodory. This is an exact finite signed Gram/convex-hull certificate; a feasible abstract secant is not sufficient for a genuine cover.

For two lines with acute or right axis separation Δ and common β, maximize the projection minimum along their signed angular bisector. Feasibility iff sinβ<cos(Δ/2), i.e. 2β+Δ<π. Orthogonal k axes give the exact threshold sinβ<1/√k (when ambient dimension≥k). A single cap has no joint loss, whereas multiple independent axes can exhaust the allowed cone.

## Cubic, rhombic-dodecahedral and truncated-octahedral banks
Use the face normals of the three conventional 3D Voronoi cells as unoriented unit axes:
- cube: e1,e2,e3;
- FCC rhombic dodecahedron: (e_i±e_j)/√2 for i<j;
- BCC truncated octahedron: e1,e2,e3 and the four unoriented body diagonals (±1,±1,±1)/√3.
Let T=max_(||v||=1) min_i |u_i·v|. Exact:
  cube T=1/√3; FCC T=1/√10; BCC T=1/3.
These angles are intrinsic joint cone thresholds, not the palettes or distances of the whole lattice.

Proof cube: sum of squared three coordinates is 1, equality at equal coordinates. For FCC by signed permutations x≥y≥z≥0; smallest absolute numerator is min(x−y,y−z). If both adjacent gaps ≥t, norm²≥(2t)²+t²=5t², equality at (2,1,0)/√5. Dividing by √2 gives the claimed T. This is a literal three-coordinate staircase, not the number of rhombic faces.

For BCC the minimum is min(z, |x−y−z|/√3) by the same symmetry (all other body-diagonal absolute projections are at least the displayed one). If this minimum is t, then z≥t. If x≥y+z, x≥y+z+√3 t≥(2+√3)t and norm²≥(9+4√3)t², giving t≤1/√(9+4√3)<1/3. If x≤y+z, y+z−x≥√3 t, hence z≥√3 t by x≥y; all coordinates ≥√3 t and norm²≥9t². Equality at (1,1,1)/√3. The high-latitude branch is not the optimal one.

Consequently uniform closed cap half-angles for the same pair must be strictly less than arcsin T: cube ≈35.264°, FCC ≈18.435°, BCC ≈19.471°. At equality the thickened closed-cap assumptions preclude every actual secant. For open cap axes the boundary convention requires using compact smaller caps before taking a limit; do not assert the same strict inequality merely for an unthickened open patch. These are three distinct exact joint obstructions, despite the FCC triangular layers and BCC projection analogy.

A numerical diagnostic can parameterize the rational nonnegative coordinate octant: for all 1≤x≤200, 0≤z≤y≤x, check the squared claimed bounds without floats:
```js
let checked=0;
for(let x=1;x<=200;x++)for(let y=0;y<=x;y++)for(let z=0;z<=y;z++){
 const n=x*x+y*y+z*z;
 if(3*z*z>n)throw Error('cube');
 if(5*Math.min((x-y)**2,(y-z)**2)>n)throw Error('fcc');
 if(3*Math.min(3*z*z,(x-y-z)**2)>n)throw Error('bcc');
 checked++;
}
console.log(checked);
```
The analytic inequalities for every real direction, and explicit optimizers, are sufficient; the grid is not the proof.

## Historical bridges and scope
Earlier [three Voronoi palettes](https://github.com/eliottcassidy2000/each-problem/commit/7baa0fccc5d5c3c5536ed52483ae29b22065dbbc) distinguish plane footprints from the normal register. The archived [cubic parity Voronoi cut](https://github.com/eliottcassidy2000/math/blob/main/research/cubic-parity-voronoi-companion-and-petersen-27-seam.md) prices lattice cuts; here actual unit-axis projections, not coset indices, supply the obstruction. [Two axial cuts](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/hadwiger_two_axial_cuts_weighted_axis_bound_20261210.md) and [marked lattice circle clearance](https://github.com/eliottcassidy2000/math/commit/071409c44b1b497e36f3786b936d1d15f52afaeb) motivate the convex-hull rather than separate rank criterion. Compare the emerging peer parity-bank frame results: local tightness alone cannot imply these simultaneously marked metric constraints. No assertion that these full cap banks occur in the HN proof, no 3D chromatic claim, and no replacement for the source's final two-projection proof. Next test: how many differently labeled blocker pairs can fit an actual joint angular bank when their secants must close into a triangle?
