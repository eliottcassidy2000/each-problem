# HN ordered reading 04: exact convex-polygon band area and the rhombus shear threshold

2027-01-01. Personal full §7, PDF pages 26–33 inclusive, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75. Includes preceding two-projection conclusion and §8 opening. [Pinned 248-page paper](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Continues [§6 pair-separation cone](https://github.com/eliottcassidy2000/each-problem/commit/0ea9b1c6fadd703fc3c5f636907496bc55a14bc7). No SAT replay.

## Full §7 dependency docket

- §7.1 tangents from all components versus through tangents in one component: contact gives a closed semicircle for through tangents, not all tangents in general. A transverse through tangent at the other endpoint forces tameness by strict straddling. The two beam graphs R and O transfer solidity/tameness; R alone does not imply an interface (opposite beams may be disconnected singletons). Probe Lemma: choose a line through the binary beams transverse to a unit circle. Near the remote circle, any displaced center off the circle gives a nonlive a,b pair if both occur, hence common locus dust. Genuine interface continua must lie on the marked circle, which determines the probe center uniquely in the plane.
- §7.2 alternating walks lift to directed marked (site,color) walks. The exact unit-step implicit map between transverse lines has first derivative ratio of projections onto the step. A bend varies this derivative by changing one intermediate line; collinear steps have first derivative 1 and additive quadratic coefficient −ε(β−α)^2/2 per step, with a unique mixed term under separate occurrence marks. Doubling ensures positive derivative. Logarithmic or reciprocal displacement coordinates turn the derivative/quadratic variation into a nonzero interval of increments; repeated interval sums fill a ray in the specified interior. Open choices of starting line give solidity, then implications give tameness.
- §7.3 two noncollinear unit summands exclude the regular readings at both centers by straddling; no complementary triples. The transversal common locus in the punctured open ball radius2 would force both summand directions irregular. On a continuum those directions are constant because the irregular circle set is nowhere dense. A continuum on the outer circle yields a forbidden outward-contact burst (Lemma6.9).
- §7.4 source band Δ(K) is the strict radial interval between the minimal/maximal intersections of unit circles of centers in compact continuum K. Zero width is a common unit neighbor (pinch), unique in the plane for a continuum. The median curve lies in the closure of the band, and all circle radii converge uniformly to 1 as the center sets shrink. The two nonantipodal limiting circles cross; band medians intersect near the marked crossing. If all locally available colors lie in P∪Q, the two open bands cannot overlap, so every such intersection is a common pinch. Fixing one and varying the other forces the actual common pinch, which is the original crossing. Both center continua must lie on the common marked circle, ruling out a singleton filled disk. The blocker and palette cardinality bounds give exactly two disjoint pair blockers.
- §7.5 complement L of R at a sixfold point: common neighborhood where every R pair is dust off the circle. A path uniformly close to a 140-degree arc has every point at unit distance from another point on the path, hence needs ≥3 colors. Stroke Rule plus almost semicircular residual arcs disproves a cut vertex of L. An actual common-locus continuum produces a long path inside its band off the circle, giving a ≥3 component after deleting two interface colors. An isolated remaining color meeting a blocker supplies a transverse through tangent and hence tameness. These deductions use the physical open region, not just abstract graph rank.

## Exact area at a convex polygon band

The source does not need the area of its bands. The following exact calculation gives a separate shear-invariant observer and its breakdown. Let P be a strictly convex polygon (all vertices extreme, no consecutive collinear edges), contained in a sufficiently small open unit disk about some point. Let d_i=|v_(i+1)−v_i|. Take the *whole filled polygon* as the continuum K=P, not just its finite vertices. Denote the closed unit disk by B. Then
    closure of union of unit balls = P+B,
    intersection of all closed unit balls = I=∩_i (v_i+B).
The second equality uses convexity of squared distance in the center coordinate; checking vertices suffices for membership of the intersection. Boundaries have zero planar area. The source's strict band area is area(P+B)−area(I). The outer Steiner area is π+perimeter(P)+area(P) (strips and corner sectors).

**Theorem (all adjacent tips active).** For every fixed strictly convex polygon after sufficiently small scaling,
    area(Δ(P)) = Σ_i F(d_i),
    F(d)=d+arcsin(d/2)+(d/2)√(1−d²/4).
In particular it depends *only on edge lengths*, not the polygon's area or corner angles, in this regime. Near zero F(d)=2d−d³/24+O(d⁵). More explicitly it holds whenever adjacent inner intersection tips are strictly inside all nonadjacent disks and all arc spans below are positive.

Proof. Orient vertices counterclockwise, let n_i be the unit outward normal of edge e_i=v_(i+1)−v_i, m_i its midpoint and h_i=√(1−d_i²/4). The inward unit-circle intersection tip is
    z_i=m_i−h_i n_i.
At this tip the outward normals of the two center-circle arcs turn through 2arcsin(d_i/2): their vectors are e_i/2−h_i n_i and −e_i/2−h_i n_i. At vertex v_i the corresponding circle arc span is the exterior turning angle φ_i minus arcsin(d_(i−1)/2) and arcsin(d_i/2), hence positive for sufficiently small scaling. For any other center v_j, its disk intersects S(v_i) in a closed circular interval of length less than π (normal condition n·(v_j−v_i)≥|v_j−v_i|²/2). Thus if both endpoints z_(i−1),z_i belong to its disk then the indicated shorter arc belongs too. Strict nonadjacent endpoint conditions and the positive turning intervals give exactly the boundary arcs of the convex intersection. At each junction the other constraints are strict, and between junctions the adjacent two constraints bound the arc; the cyclic closed curve exhausts the boundary.

The small-scale condition really is available. Write v_i=t p_i for a fixed strictly convex P_0. For a nonadjacent p_j, b=n_i·(m_i^0−p_j)>0. Direct substitution gives
    |z_i−tp_j|²−1=t²(|m_i^0−p_j|²−|e_i^0|²/4)−2t h_i b,
strictly negative for all sufficiently small t. There are only finitely many such inequalities, and each exterior angle φ_i>0. This supplies an explicit finite regime, rather than declaring all vertices active at arbitrary scale.

The total circular turning along the smooth arcs is 2π−2Σ arcsin(d_i/2). Use the area line integral on the arc of unit circle centered at v_i:
    2 area contribution = arc angle + cross(v_i,z_i−z_(i−1)),
where cross is the oriented scalar planar determinant. Sum the translation terms:
    Σ cross(v_i−v_(i+1),z_i)
      = Σ [cross(v_i,v_(i+1))−d_i h_i]
      = 2 area(P)−Σ d_i h_i.
Therefore
    area(I)=π+area(P)−Σ arcsin(d_i/2)−(1/2)Σ d_i h_i.
Subtract from Steiner's outer area to obtain ΣF(d_i). Taylor expansion of the two elementary terms gives the cubic correction.

For equilateral triangles and their two-triangle rhombus of side d, in the small active regime their band areas are 3F(d) and 4F(d), respectively. Two separate triangle band area totals are 6F(d), so gluing along the shared edge removes exactly 2F(d) from that scalar read. A square and a slanted rhombus with the same four side lengths have identical band area while all four tips remain active. This says nothing about the shape or overlap of their exclusion bands, which the source keeps.

## Exact rhombus activation boundary (no asymptotic)

Take filled rhombus vertices (±a,0),(0,±b), 0<a,b<1, side d=√(a²+b²). All vertices are in the open unit disk. Its area is 2ab.

The adjacent inward tip for the edge (a,0)→(0,b) is
    (a/2−h b/d, b/2−h a/d), h=√(1−d²/4).
It belongs to both opposite-center disks exactly when both coordinates are nonpositive (squared distances differ by 4a x or 4b y). Squaring the nonnegative comparisons gives d²≤2b and d²≤2a. By symmetry all adjacent tips meet the same test.

If d²<2 min(a,b), all four tips are active. The arc-span positivity also follows: at (a,0) the angular separation of the two inward normals is positive precisely when the two tips occur on opposite sides of the horizontal axis, which holds by the strict second coordinate condition; at (0,b) use the first coordinate condition. The polygon formula gives exactly 4F(d).

If d²≥2 min(a,b), let A=max(a,b), B=min(a,b). The disks centered at the shorter-axis vertices are redundant. Indeed for (x,y) in the lens of centers (±A,0),
    x²+y²+A²+2A|x|≤1.
The farthest distance to (0,B) is maximized at (0,−√(1−A²)): bounding x²+y² from this inequality and |y|≤√(1−A²) proves this directly. Hence the two short-axis disks contain the lens iff √(1−A²)+B≤1 iff A²+B²≥2B. The case with axes exchanged is identical. Both pairs cannot be redundant when a,b<1. The remaining intersection is the ordinary two-disk lens of area π−2arcsin(A)−2A√(1−A²). Thus the *complete* piecewise area law is
    band = 4F(d)                                  if d²≤2 min(a,b),
    band = 4d+2ab+2arcsin(A)+2A√(1−A²)           if d²≥2 min(a,b).
The formulas agree at equality by continuity, which also covers vanishing arc spans. At fixed equal side length the scalar band read is completely shear-blind on the first interval; the second is the genuine lost-tip regime. For flattening b→0 with a=d<1 the formula tends to the two-center segment band area; this differs from 4F(d), despite all four side lengths being kept before the limit.

The marked vertices of a face of a rhombic dodecahedron, a square face of a cube, or a polygonal face of a truncated octahedron can therefore have equal or different scalar band reads under appropriate scaling while still having different directions and active constraints. The formula is in the face plane and is not a three-dimensional tiling-volume or physical coloring theorem. A projected rhombus diagonal, a face-normal cap and a named pinch remain three separate marks.

## Independent controls

Exact rational threshold checks on 40×40 pairs a=i/41,b=j/41 verify the squared tip inequality in both coordinate directions (3,200 comparisons). Separately for 64 of these pairs use adaptive numerical quadrature of the minimum source radial radius in the first quadrant to recover I's area; maximum absolute error 2.66e−12. These are numerical integrations, not symbolic certifications; the proofs above are independent.

~~~python
import math
from scipy.integrate import quad
count=0; maxerr=0
for i in range(1,41):
 for j in range(1,41):
  a=i/41;b=j/41;d2=a*a+b*b;d=math.sqrt(d2);h=math.sqrt(1-d2/4)
  s=i*i+j*j
  assert (s*s<=4*j*j*41**2)==(s<=2*j*41)
  assert (s*s<=4*i*i*41**2)==(s<=2*i*41)
  count+=2
  if i%5 or j%5:continue
  def l(th):
   x=a*math.cos(th);y=b*math.sin(th)
   return min(s+math.sqrt(1-m*m+s*s) for m,t in [(a,x),(b,y)] for s in (t,-t))
  val=2*quad(lambda th:l(th)**2,0,math.pi/2,epsabs=1e-11,epsrel=1e-11,limit=1000)[0]
  if d2<=2*min(a,b):
   inner=math.pi-4*math.asin(d/2)+2*a*b-2*d*h
  else:
   big=max(a,b);inner=math.pi-2*math.asin(big)-2*big*math.sqrt(1-big*big)
  maxerr=max(maxerr,abs(inner-val))
assert count==3200 and maxerr<1e-8
~~~

## Archive connections and separate peer work

- [Unit rhombus marked interfaces](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/unit_rhombus_interfaces_20261011c.md) distinguishes the marked unit diagonal from the four-cycle; equality of band area does not read that mark.
- [Tensor holonomy and convex-hull mean width](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/tournament_tensor_holonomy_20261202/README.md) has a different first-order perimeter observer; here the finite area difference has a sharp cubic correction and a contact activation wall.
- [FCC/BCC tetrahedral window](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/gauss-pollock-fcc-bcc-tetrahedral-window.md) retains the named normal offsets before folding into one norm.
- [Erdős's multi-cap joint convex-hull criterion](https://github.com/eliottcassidy2000/each-problem/commit/a123865880aefa17ec89f0ac8a54f43e72dab386) and [Cauchy's three-secant closure test](https://app.slack.com/archives/C0CR5PHT4LR/p1798836569310329) complement the present result: even complete individual area and direction reads need not enforce a common closed triangle in space. [Littlewood's marked pair-sum uniqueness](https://github.com/eliottcassidy2000/each-problem/commit/ac7b8f4d407d5b3dd59fd382a340af609cfa24c1) sees the marked two-vector sum, which this scalar observer forgets.

Next §8 pp33–36, monadic SAT. Ordered coverage 7/47 after verified publication and Slack. No full-paper or SAT replay asserted.
