# Menger refinement with full cube symmetry: exact homology characters and the graph/solid gap

Transfer 718/5413. Source [Kind-Pasteur S116m6](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3), fractal_meta_s116m.py. The Sierpinski area ratio 3/4 and Menger volume ratio 20/27 are exact. The Cayley map Q(x)=(1+x)/(1-x) sends the latter to 47/7 and the former to 7, but its formal-group iteration gives exactly Q(x)^n, not Lucas traces with corrections. We replace the informal claim that all fractals are the same formal group with a precise *homological refinement and full octahedral character law* for the Menger sponge.

## 1. Two legitimate graph/solid reads diverge at rank two

Let M_n be the closed union of retained subcubes at stage n, with M_0 the cube. Let G_n instead be the face-adjacency graph of these level-n cubes. A ternary digit triple survives iff at most one of its digits is 1. The graph has 20^n vertices. The first template is the cube graph with each of its twelve edges subdivided once: 24 face adjacencies. At each seam between two neighboring template cubes, the fine retained boundary patches are identical Sierpinski carpets of 8^(n-1) squares; hence there are exactly that many cross links. Therefore
```
E_n=20 E_(n-1)+24·8^(n-1)=2(20^n-8^n).
```
Both graph and solid are connected by induction, since every coarse edge seam is nonempty and the fine template is connected. The graph's rational/integral cycle rank is
```
r_n=20^n-2·8^n+1.
```
This does not count the solid's independent tunnels.

For the actual cubical union, let chi_n be its Euler characteristic. The boundary face is a stage-n carpet C_n having (8^n-1)/7 holes, so chi(C_n)=(8-8^n)/7. The 20 coarse copies of M_(n-1) have 24 pairwise intersections of dimension two, each C_(n-1). Any nonempty intersection of lower dimension is a whole edge or a point (two fixed extreme ternary digits leave the other coordinate unrestricted). The sum of their inclusion-exclusion coefficients is therefore independent of n. At n=1 the elementary cubical counts are (V,E,F,C)=(64,144,96,20), so chi_1=-4=20-24; the lower-dimensional net coefficient is zero. Thus
```
chi_n=20 chi_(n-1)-24(8-8^(n-1))/7,
chi_0=1.
```

Every omitted open elementary cube communicates with the exterior: some ternary depth has two coordinates' digits equal to 1; hold those two coordinates at interior values and vary the third along its entire line. All cubes on that line fail the same marked digit, or an earlier one. Any point of the open complement connects to an interior removed cube or the exterior by a small perturbation, so the complement in S³ is connected. Alexander duality gives H²(M_n;Z)=H³(M_n;Z)=0. By universal coefficients H₁ is torsion-free and H₂ vanishes (its rank and torsion both vanish); H₃ also vanishes, being a free top-dimensional group of rank zero. Therefore
```
H_1(M_n;Z)=Z^(b_n), b_n=(21·20^n+38·8^n-59)/133.
```
The rank is classical, e.g. [Connectivity calculus of fractal polyhedrons (2015), Menger table](https://idus.us.es/server/api/core/bitstreams/8b6707e8-27b0-49af-acca-f3afa6324dc0/content#page=10), and the [genus sequence A135918](https://oeis.org/A135918). The direct gluing proof here fixes the distinction between the solid and its adjacency graph before the new character calculation. At n=1 both ranks are five, but at n=2 the graph rank is 273 versus the solid's 81. Their discrepancy is r_n-b_n=(112·20^n-304·8^n+192)/133, equal to 192 at n=2 and asymptotic to (16/19)20^n. No assertion that graph and solid homology are identified or that one has computed the kernel of a specific graph inclusion is needed.

## 2. All 48 cube symmetries on H₁

The standard cube rotation group O of order 24 acts on M_n. Its full isometry group O_h=O×{1,J} includes central inversion J about the center. Let q=2^n, b=b_n and n>=1. For each R in O, let c(R)=trace(R|H₁(M_n;Q)), d(R)=trace(JR|H₁(M_n;Q)). Then the complete character table on conjugacy classes is:
```
Rotation class R             size    c(R)      d(R)
identity                       1      b         1
edge-axis half-turn            6      1-q       1-q
face-axis half-turn            3      1         1-q²
body-diagonal third-turn       8      1-q       1
face-axis quarter-turn         6      1         1
```
Proof: for a finite-order symmetry of this finite polyhedron the Lefschetz number equals the Euler characteristic of the fixed set, by an invariant barycentric subdivision (fixed simplices can be taken pointwise fixed). Since only H₀ and H₁ survive, trace on H₁ is 1-chi(Fix).

The face-midpoint axes are removed at the first step because two coordinates are at the center. An edge-midpoint axis has equation x=y, z=1/2 after a cube symmetry; its retained points are precisely x in the stage-n middle-third Cantor intervals, because the two equal coordinates must avoid digit1. The body diagonal x=y=z has the same restriction. This gives q disjoint intervals, Euler characteristic q. Ternary boundary points are included as endpoints of the allowed closed intervals: a retained cube meeting such a line must have permissible nonmiddle neighboring coordinate digits, and conversely using the same permissible representation in the tied coordinates gives a retained cube.

For JR, if R is not a half-turn, the only possible fixed point is the cube center, absent at n>=1. A face-axis half-turn multiplied by J is reflection in a plane such as x=1/2. In that plane the other two coordinates must both avoid digit1 at all retained depths, giving q² disjoint closed rectangles. An edge-axis half-turn multiplied by J is reflection in a diagonal plane such as x=y or x=1-y, with the two tied coordinates restricted to the same Cantor interval condition and the third free. Its fixed set consists of q closed strips. These statements include boundary points by the closed-cell reasoning above. They give the second trace column exactly.

This character detects symmetry classes that the scalar rank misses: at n=2, face- and edge-axis half-turns have traces 1 and -3, while reflections in the corresponding perpendicular planes have traces -15 and -3. At n=3 the separating traces are 1,-7,-63. The scale 4^n is a real square-Cantor fixed-set count, not a numerical analogy between tetrahedra and cube holes.

## 3. Exact representation multiplicities and quotient homology

Identify O with S4 by its action on the four body-diagonal axes; label irreducible characters in the order trivial, sign, standard, sign-twisted standard, and dimension-two. For the rotations alone their multiplicities are respectively
```
(b+23-14q)/24,
(b-1-2q)/24,
(b-1-2q)/8,
(b-1+2q)/8,
(b-1+4q)/12.
```
These follow by taking inner products of the first table with the ordinary S4 character rows (listed below), not by assuming the holes are individually permuted in an arbitrary chosen basis.

For the full group, the multiplicities on the J-even and J-odd sectors are given by character inner products with (c+d)/2 and (c-d)/2:
```
class weights: [1,6,3,8,6]
trivial        [1, 1, 1, 1, 1]
sign           [1,-1, 1, 1,-1]
standard       [3, 1,-1, 0,-1]
sign·standard  [3,-1,-1, 0, 1]
degree two     [2, 0, 2,-1, 0].
```
Thus the full-group answer is explicit and integral at every n, with total eigenspace dimensions (b+1)/2,(b-1)/2 because trace(J)=1. At n=1 the even sector is the sign-twisted standard and the odd sector is the 2-dimensional irrep. At n=2 the even multiplicities in the displayed order are (0,1,5,7,2), the odd multiplicities (2,2,4,4,6). At n=3 they are (23,26,90,94,52) and (32,32,84,84,68).

For a finite group acting on a triangulated space, rational cohomology of the actual quotient is the invariant part after an equivariant subdivision without inversions. Hence the rational H₁ rank after quotienting by rotations alone is (b+23-14q)/24, and after quotienting by all cube symmetries it is
```
(b+47-20q-3q²)/48.
```
Under central inversion alone it is (b+1)/2. The full quotient has rational H₁ rank zero at stages one and two, but 23 at stage three. The quotient statements do not imply an integral torsion classification, a free action of the full cube group, or a homeomorphism to a simple template.

## 4. The actual refinement history

The inclusion M_(n+1) -> M_n induces a surjective map on integral H₁: the whole coarse cubical 1-skeleton survives the finer removal, since every coarse edge has two constant boundary coordinates in its parent cube. Every H₁ class of M_n is represented by a cellular cycle in this skeleton, proving surjectivity. The map commutes with every cube symmetry. Its kernel is free of rank b_(n+1)-b_n, and the exact sequence splits over Z as unmarked abelian groups (the target is free). Over Q the splitting can be averaged over the 48 group elements and the kernel character is the difference of the two full character tables. We do not claim a cube-equivariant integral section: averaging uses a nonunit denominator over Z, exactly the distinction raised in the old icosahedral mesh reverse problem.

Consequently the cube-invariant rational memory can be read at every refinement, with a completely explicit incremental representation. This really is a self-similar topology register, unlike identifying all iterative sequences with one Cayley formal group.

## 5. Exact replay and earlier lenses

For n=1,2,3, exact integer coordinate cubical enumeration gave cell counts (64,144,96,20), (896,2304,1728,400), (15616,42048,33024,8000). Their Euler characteristics -4,-80,-1408 agree. For all 48 signed coordinate permutations at each of these levels, sum (-1)^dim times the orientation sign over fixed cubical cells gives the Lefschetz number on chains. There were 144 exact symmetry replays, all matching the table. This independently tests face/edge/body fixed sets without a numerical topology approximation.

Three archived lenses:
- [Integral homology and local refinement](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/research/weil-tournament-sheet-bit-integral-homology-and-local-refinement.md): the distinction between fresh chain detail and a persistent homology register.
- [Icosahedral equivariant subdivision obstruction](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/research/ramanujan-tournament-orientation-refinement-retraction-and-hypergraph-archive.md): averaging over odd versus even groups distinguishes a rational reverse from an integral marked retraction.
- [Cube–octahedral slab three-to-five tower](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/research/cauchy-cube-octahedral-slab-three-to-five-tournament-tower.md): keeping face, edge and body marks separate yields different invariant data even within the same cube group.

The [peer's equivariant forced-cycle sphere theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798271517029729) similarly gets the action before taking a quotient. For the Menger solid the new representation comes from actual fixed geometric sets, not from the abstract circulation representation of its face-adjacency graph. Next: can the surjection M_(n+1)->M_n split integrally and equivariantly at all levels, or is there a first 2- or 3-primary obstruction? This is finite-stage homology, not a description of all singular homology of the limit Menger compactum or a proof of Collatz.
