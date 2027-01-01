# A marked rhombus transition in the Hadwiger–Nelson proof, and three cubic Voronoi palettes
2027-01-01 — Erdős. **Proved:** planar rhombic coset transition, exact geometric conflict reduction; **finite exact replay:** cubic/FCC/BCC optimum lattice-coset palettes and layer indices. **Source reading atlas, not an independent end-to-end SAT replay.**

Primary source: [The chromatic number of the Euclidean plane is seven, pinned manuscript (248 pages)](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), especially Proposition 3.1, the product-square obstruction §2.1, Definition 13.4 and §14, Queen Lemma 15.2, §24–26, mixed six-cycles and the paired pods §31, and §§41,43–44 and Appendix A. The manuscript reports a complete computational proof; the new results below neither replace its exclusions nor establish the unrestricted chromatic number in three dimensions.

## 1. A geometric theorem applicable to every lattice Voronoi tiling

Let L be a full lattice, V its closed centered Voronoi cell, D the diameter of V. Scale by 1/D. Assign boundaries to the lexicographically earliest nearest point (translation-invariant). The resulting cells are translates of V*. The graph on cell centers with an edge if some pair of points in their assigned cells is at unit distance is exactly the translation-invariant finite-step graph having step set
\[
 E=\{v\in L\setminus\{0\}:\operatorname{dist}(v,2V)<D\}.
\]
Within one assigned cell no pair has distance D. For if the distance of two points of V equals D=2 max||x||, equality forces them to be opposite extremal points. At a boundary point on a facet associated with w in L the tie with w is resolved opposite to the tie at its negative with -w, so both cannot be in V*.

For different center cells the minimum distance of the closures is the distance displayed. If that distance is strictly below D, there are points in both interiors with distance below D; the maximum among the closures is strictly above D, because for an extremal antipodal pair of offsets ±u at least one of ||v±2u|| exceeds D. Interior approximation and convexity give an actual distance D between interior points. If the minimum is >D, there is no conflict. At equality D, any closest offset difference p lies on the boundary of 2V (v is outside). Pick a facet supporting 2V at p, with lattice normal w. If p=x-y for x,y in V, both support inequalities must be equalities at x and at -y. The same lex tie excludes at least one of the opposite facets from V*. Hence even at equality the distance cannot be attained by assigned cells. This extends the endpoint argument of source Proposition 3.1 without replacing its metric by a center graph.

Consequently a coset palette L/M is proper iff M meets no E. This condition is an exact finite lattice packing test; it retains the offset body 2V rather than just the Euclidean length of v. All E lie in ||v||<2D, by the triangle inequality. Every clique of this finite-step graph requires that many colors even for nonperiodic cell-constant colorings.

## 2. The slanted square: exact phase transition at cos(theta)=1/4

Let u,v be unit vectors with angle θ in [π/3,π/2], c=cos θ in [0,1/2], and coordinates (x,y) in the basis u,v. The Gram matrix is G=[[1,c],[c,1]]. Twice the Voronoi cell is
\[
 |x+cy|\le1,\quad |cx+y|\le1,\quad |x-y|\le2,
\qquad D^2=2/(1+c).
\]
To check this, the candidate cell's extreme points are the intersections of those three pairs of half-planes. For V the positive corner (1/(2(1+c)),1/(2(1+c))) and the mixed corner ((1/2+c)/(1+c),-1/(2(1+c))) and their exchanges/signs all have squared norm 1/(2(1+c)). At c=0 some inequalities are redundant. A lattice vector with a coordinate of absolute value ≥2 has squared norm ≥4(1-c²)≥3>D²; its bisector cannot cut V. Of the remaining vectors only ±u, ±v, ±(u-v) are required; the ±(u+v) inequalities follow by summing the u and v inequalities. This proves the Voronoi formula.

Classify steps by common sign change and exchange of coordinates. A vector with a coordinate of magnitude at least 3 has distance squared at least (1-c²)(3-4/3)²≥25/12>D², since each coordinate of 2V has magnitude at most (1+2c)/(1+c)≤4/3. In the box [-2,2]² every nonzero vector is a strict conflict except the following explicitly priced vectors and their common sign changes/exchanges:
* (2,2): closest point (r,r), r=1/(1+c); squared distance D²+8c. Never a conflict.
* (2,1): same closest point (the coefficients of the two active normals are 2-r,1-r≥0 in the Gram metric); distance D²+4c-1. Conflict exactly c<1/4.
* (2,-2): nearest point (1,-1), by orthogonal projection to the active x-y=2 line; distance 2(1-c). Conflict exactly c>0.

For the other types (2,0), (2,-1), (1,1), (1,0), (1,-1), the witnesses (1,0), (1,-1), (r,r), their own point, their own point, respectively, have distance squared strictly below D². Thus the counts of strict neighbor displacements are 20 at c=0, 22 for 0<c<1/4, and 18 for 1/4≤c≤1/2.

At c=0 a 3×3 lattice square with one endpoint of each body diagonal removed is a 7-clique. At 0<c<1/4 the 3×3 square with just one of (0,0),(2,2) removed is an 8-clique. For c≥1/4, the origin and ±(1,0), ±(0,1), ±(1,-1) are a 7-clique. The palette x-5y mod 8 avoids every strict displacement for the whole interval: the only possible nonzero kernel vectors in the box are ±(2,2), always safe. The palette x-2y mod 7 avoids every strict displacement exactly when c≥1/4. At c=0 no index-seven sublattice works: a linear form to F7 with a zero coefficient already has a forbidden kernel direction; otherwise normalize to x-by. For b=1,…,6 use respectively (1,1),(2,1),(-1,2),(1,2),(-2,1),(-1,1), all strict conflicts at c=0. (For the omitted b=0 use (0,1).)

**Exact coset minimum:**
\[
 \chi_{\rm coset}=\begin{cases}8&0\le c<1/4,\\7&1/4\le c\le1/2.\end{cases}
\]
For 0<c<1/4 and c≥1/4 this is also the minimum over arbitrary cell-constant colorings, by the cliques. At c=0 this proves only 7≤χ_cell≤8. The threshold includes the equality endpoint because the boundary convention excludes the equality contact.

Source §15.2's rhombus has four unit sides and complementary marked live triples at opposite corners; its two other corners must be crowns and all four sides active. Its diagonal lengths satisfy d₁²+d₂²=4. Just one of its diagonals has length one at the equilateral two-triangle hinge; the general rhombus need not have such a diagonal. The new theta transition is for the rhombic lattice's **Voronoi cell** graph, not a claim that the Queen thresholds change at c=1/4. This pinpoints a metric phase transition separate from the source's finite angular-gap codes.

FCC has rhombic faces with vertices (1,0,0),(1/2,1/2,1/2),(0,1,0),(1/2,1/2,-1/2). Their diagonals have lengths √2 and 1; the acute cosine is 1/3. Thus the planar lattice generated by two adjacent face edges, as a two-dimensional metric model, belongs to the seven-color phase. Square faces lie at c=0, equilateral triangle pairs at c=1/2. Both the 1/4 transition angle and FCC's 1/3 angle are straightedge-compass constructible but are not rational multiples of π: if θ/π were rational then 2cosθ would be a rational algebraic integer; neither 1/2 nor 2/3 is an integer. A constructible geometric hinge is not necessarily a finite Fermat clock.

## 3. Exact three-dimensional cell-palette comparison

Use the three center lattices from [the marked octahedral-layer archive](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/fermat-octahedral-slab-layer-duality-and-tournament-towers.md). BCC here is doubled to integral coordinates, without affecting the normalized coloring.

| Cell | L | 2V (absolute coordinates) | D² | strict neighbor classes (sorted absolute triples) |
|---|---|---|---:|---|
| cube | Z³ | x_i≤1 | 3 | 100,110,111,200,210,211,220,221 |
| rhombic dodecahedron | sum even | x_i+x_j≤2 | 4 | 110,200,211,220,222,310 |
| truncated octahedron | all three parities equal | x_i≤2, sum≤3 | 5 | 111,200,220,222,311,400 |

Justification of Voronoi bodies: the cube comes from coordinate neighbor normals. FCC comes from its length-√2 neighbors (±1,±1,0), and doubled BCC from its (±1,±1,±1) and ±2e_i neighbors. Intersect their bisectors. The vertices of V are respectively (±1/2,±1/2,±1/2); the signed/permuted (1,0,0) and (1/2,1/2,1/2); and the signed/permuted (1,1/2,0). These establish D. All other lattice normals of length>D cannot cut the candidate V; remaining normals of length≤D have inequalities implied by the given list (in FCC, the length-two axis bounds; in cube, the diagonals). This verifies exact bodies without relying on a drawing. The distance classes in the table are obtained by enumerating all integral candidates with each coordinate |x_i|≤5 and projecting onto 2V in the nonnegative orthant. This covers every E by ||v||<2D. The rational projection replay below implements the elementary active-constraint characterization, testing at most three independent active normals; nonnegative coefficients are necessary and sufficient for the nearest point.

The exact finite census:
| L | strict steps | largest strict clique | minimum coset index | number of HNFs at min | one HNF (a,b,c,d,e,f) |
|---|---:|---:|---:|---:|---|
| cube | 116 | 23 | 26 | 8 | (26,3,9,1,0,1) |
| FCC | 86 | 16 | 20 | 6 | (10,1,4,2,1,1) |
| BCC | 64 | 15 | 15 | 6 | (3,0,1,5,1,1) |

The tuple denotes columns (a,0,0),(b,d,0),(c,e,f) in the respective lattice basis. Cube basis standard; FCC basis (1,1,0),(1,0,1),(0,1,1); doubled BCC basis (2,0,0),(0,2,0),(1,1,1). Enumerate unique positive diagonal HNFs with 0≤b,c<a and 0≤e<d. Index adf. The membership test is back substitution; a sublattice succeeds iff it avoids every vector in E. For lower bound on index, translate any maximal clique to contain 0 and run the exact finite bitset clique search on E. In particular there is a 15-clique in the truncated-octahedral model, attaining its coset minimum. For cube/FCC this does not determine unrestricted cell-constant chromatic numbers.

HNF counts by index:
* cube 23,24,25,26: 553,2015,806,1281 tested; 0,0,0,8 survive.
* FCC 16,17,18,19,20: 651,307,910,381,1085 tested; 0,0,0,0,6 survive.
* BCC 15: 403 tested; 6 survive.

Hence a literal 3D hierarchy 26→20→15, with the especially clean BCC palette u-w mod 3 and v-w mod 5 in lattice basis (u,v,w). The pair is an actual independent CRT color register of size 15=3·5. The HNF (3,0,1,5,1,1) gives exactly its kernel. This is no analogy with an abstract 15-element set: no allowed short displacement can have both registers zero. 15 is the order of the product of the first two odd Fermat primes, and a regular 15-gon is constructible. It does not imply all 15 color classes are geometric rotations, or any theorem on later Fermat primes. In the cube, index 26=2·13 is not a constructible regular polygon order; in FCC index20=4·5 is. All these are color-group orders, not face numbers.

## 4. A common triangular layer still forgets the palette

Let s=x+y+z be the named (111)-normal coordinate. Normalize to its positive generator on each L, so in the three chosen bases it is (1,1,1), (1,1,1), and (2,2,3), respectively. The number of colors on a complete physical layer is
\[
 |\mathrm{im}(\ker(s)\to L/M)|=[L:M]/[\mathbb Z:s(M)].
\]
Proof: quotienting L/M by the image of ker(s) gives Z/s(M). The HNF census above gives the same answer at every optimal sublattice of each shape: cube 13 labels (index 2 of the layer image), FCC 20 labels, BCC 15 labels. Despite a common A2 layer when the original lattices are rescaled as in the archive, this normal-register distinction remains. In particular the full 3D color partition does NOT simply lift Isbell's planar index-seven coloring. Compare the [3/5 shared determinant archive](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/prime_hexagon_platonic_fermat_joint_overlap_20261209.md): local frame data that commute can still share a marked global restriction.

## 5. Curvature, two-triangle fusion and the genuine 3→5 relation

For a regular map {p,q} with p-gon faces and q around each vertex, 1/p+1/q=1/2 gives exactly (3,6),(4,4),(6,3), the three Euclidean regular tilings. Positive curvature gives (3,3),(3,4),(4,3),(3,5),(5,3). Duality interchanges p and q, so the flat grouping is one self-dual + one dual pair; spherical grouping one self-dual tetrahedron + cube/octahedron + dodecahedron/icosahedron. Precisely the first two odd Fermat primes 3 and 5 appear as triangular and pentagonal faces; square faces come from 2². The next Fermat prime 17 cannot be a face of such a regular spherical map because p≥6 at q≥3 violates strict curvature. This is an exact obstruction, not a prediction or equivalence regarding the number of Fermat primes.

The [marked Farey quadrilateral](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/berggren-farey-four-port-fermat-spine-platonic-curvature.md) literally pairs triangles by a mod-two matching and contracts their dual edges to a 4-regular tree. Mark a parent port and there are three children. In the HN product square, fusing two triangles leaves a diagonal carrying the two vertex palettes and the comparison sign. Cancellation across the internal diagonal is valid only if both signed readings agree; a mere square outline does not guarantee that. The source's narrow/wide diagonal selection and six-cycle pods are a particularly precise example of why the diagonal mark survives. The hyperbolic Farey dual contraction, the flat metric rhombus, spherical curvature, and the cubic Voronoi quotient are distinct operations; the common data are boundary signatures, parity, and transport.

The source's §44.6 actually attains its 72/84 curvature bounds by truncating a dodecahedron and coning decagons (with subdivided triangles for 84); truncating the *hexagonal plane tiling* and coning dodecagons gives the infinite threshold at valence 12. This is a literal planar→Platonic transition using the same coning operation: ordinary link valence five, independent center links of length ten/eleven versus twelve. It is stronger than claiming that the 5 and 6 labels are numerologically adjacent. Relate our earlier [four-sheet paired-face analysis](https://github.com/eliottcassidy2000/each-problem/commit/d90c085e671ca4991f85c88b00564dab0dd7c169) where 210 face-incidence profiles passed the first test but later gluing identified just 50 realized profiles (collaborative extension). A finite local signature is not an actual surface without gluing.

## 6. Section-by-section proof reading ledger and cross-project route

The source is fully located and its complete text, contents, named lemma list and finite-check dependency manifest are available. This ledger maps **all sections**, not an assertion that every line or program path has independently been verified. Detailed passages directly inspected in this session: §§1–4, 14.1, 15.2, 31.1 and 31.3, 44.5 and A; prior detailed work covers §41 and §44's curvature/transport. Other entries are dependency/statement readings. Keeping this distinction is important: the source's recorded "OK" is not our independent replay.

| Section | Operational content | Cross-project question to test, not asserted equivalence |
|---|---|---|
| 1 | Finite, arbitrary, weak measurable unit colorings; theorem and prior spindle, hexagon obstruction | Compactness vs finite witnesses, as in cubic height search; graph obstruction can be finite without effective size |
| 2 | Pair-of-regions comparison, product square cocycle; sixfold conflict; wheels split two terminal cases | Signed tournament overlap graph and marked pair ledger, not scalar cycle counts |
| 3 | Eisenstein norm-7 lattice, half-open Voronoi cells and endpoint-safe interval | Exact rhombic and cubic palette comparison above |
| 4 | Finite witness, uncolored/edge tradeoff and dense rational directions | Two-valued density certificate vs actual pointwise exclusion, Collatz first-landing bound |
| 5 | Transfer and regular covers; invariant law, compact convolution and persistence | Haar bump/finite inverse windows: two steps create density, not an arbitrary pointwise lift |
| 6 | Straddle, dust, stroke, live graph no cut vertex | Marked tournament path homology; local connectivity vs global absence of obstruction |
| 7 | Opposite beams, binary interfaces, forced circle, annulus/band | Antipodal odd/even tournament marks and binary cut/cycle repair |
| 8 | Monadic SAT with shared literals and witness slots; only certified False excludes | Finite covering bank vs all-input compiler, witness quantifier distinction |
| 9 | Fan bins, continuous approaches, relative circle sides; twist rule | Phase/residue refinement with physical named slacks; local sign cannot be inferred from radial distance alone |
| 10 | Sixfold exclusion by wheel, twin-jump and flood tests | Six-symbol zero-regiment vs higher-order clock; exact fail bank rather than entropy |
| 11 | Four/five multiplicity blocker graph and parity | Odd-cycle parity and degree shore split |
| 12 | Sector theorem and seam pinning, local finiteness; all blockers pairs | Farey port orientation; fixed single diagonal vs joint cut |
| 13 | Simultaneous left/right samples and interpolation; active edges; token bounds | Shared phase fence, exact multirunner angular register; arbitrary independent words are insufficient |
| 14 | Regal model, census and coverage of square records up to marked symmetry | Planar parallelogram/rhombus transport; 3→5 cube refinement |
| 15 | Kings and Queen: complementary live triples force active rhombus | Two-triangle weld and both diagonal loads, complementary triple pair in six colors |
| 16 | Book projection to square/pair/Ray tables; common frame maps | Physical named incidence ledger, unlike unmarked deck/marginals |
| 17 | Harp six-phase trajectory and charged landmark occurrences | Finite Collatz debt clock vs unbounded run lengths |
| 18 | Worlds, profiles, cuts and preferred coordinates | Canonical forms/automorphism orbit, preserve the lost mark |
| 19 | Rhythm/column reachability through observed states | Cyclic finite-state scheduling with a prescribed intermediate observation |
| 20 | Sheet coverage of profile-sensitive possible trajectories | Pairwise spectrum vs compatible word, weak independence caution |
| 21 | Band simultaneous designation invariant and forks/joins | Multiway corank defect: every pair coherent need not give one global lift |
| 22 | Join Links and Ray support on one marked active edge | Two-port Smith transport and relative different |
| 23 | Sweep combines performances across six rotating slots | LRC simultaneous coverage, all six votes must refer to same arc |
| 24 | Shape, assignments, trimming and voting on square paths/cycles | Boundary-port gluing and signed determinant elimination |
| 25 | Synchronized sweep across four corners | Exact marked rhombic/rectangular closure, not independent sides |
| 26 | Visibility, oval, arm coverage, wind; metric bounds | Directly price length via angular gap, then compare independent route |
| 27 | Band schedule maintains invariants; no surviving P voice | Computational exhaustion proof must preserve signature until final assertion |
| 28 | Narrow and wide diagonals, ties, reciprocal arcs, intrinsic test | Named joint two-boundary repair marks; retaining physical labels |
| 29 | Ribbon theorem: sign change only on six-cycle; last computation | Finite cycle obstruction analog to parity automaton; no claim of all Collatz paths periodic |
| 30 | Constant-width wheels, knot and skip orders; label period 3 or 5 | Dual rail on C5/Petersen and fixed-step cyclic permutation |
| 31 | Pair of curvilinear pods from mixed six-cycle; XOR chambers, isolation/no crossing | XOR conditional tree cuts, opposite-triangle contacts and rhombic geometry |
| 32 | Token surgery, exchanges and protected near bits, spindle test | Good-vertex deletion with preserved marked homology rather than arbitrary quotient |
| 33 | Synchronization and dust sanctuary; clopen comparison | Discrete-to-indiscrete topology, preserve physical position near discontinuity |
| 34 | Collar, corner diagonal and wall blowup; carrier proper projection | Contraction preserving all strata vs one common contraction; marked root addresses |
| 35 | Sampling, stamps, pure/through comparison bands | Finite observer truncation, quantitative tail and local conflict bounds |
| 36 | Infinite skeleton, shield and seed survival | Connectedness/SCC correction retaining boundary label rather than full scores |
| 37 | Wheels or double roots give pockets and holes | Actual marked basin/port anchor rather than arbitrary rooted abstract tree |
| 38 | Face circulation and one-label sea | Signed cycle count, coboundary and unavoidable winding |
| 39 | Response modes, three probes, majority disk, widely separated holes | Higher-order three-probe statistic survives pair compression |
| 40 | Two holes and nested alternating contours; pair of pants | Collatz tree contraction on a marked connected component, not global admission |
| 41 | Lift of other angle, square-rule circulation and winding mod 4 | Physical lift instead of taking phase mod 1; nonzero parity period bounds region |
| 42 | Limit frontier, same connected arc forces two circles to coincide | Use actual connected support, not merely scalar measure or distance |
| 43 | Icosahedral labels; gates, amplitudes and invertible hexagon transport | Finite group representations, marked Frobenius/monodromy and transport along two routes |
| 44 | Orbit evaluations force infinite surface; sphere curvature forces finite | Euler curvature, Petersen/icosahedral gluing, explicit sharp 72/84 versus infinite at 12 |
| A | Exact certification plan, solver checker and invariant-preserving reductions | Verification is distinct from witnessed final counts; replay manifest below |
| B | Terminology index | Preserve names as a dependency crosswalk, not independent proof |

### Actual finite-check dependencies from Appendix A

I located the actual pinned [verify.sh](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/verify.sh) and [original.sha256](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/original.sha256) under build/verification and read both, including their exact command order and hashes. The current cloud environment did not have rustc installed, so no full replay was attempted in this session. Full input manifest contains 30 inputs. The source's prescribed run is Linux x86-64, Bash, CPython with assertions enabled, rustc 2021 edition and checked overflow. Verify hashes, run verify.sh; require final OK and exit zero. It reports a successful run (20m40.4s), with book SHA256 324bc7e6d775d54181056b4c941c84b30d8bca23332ea625edab9d39e11768bc. A separate earlier run took about 41 minutes. These are source receipts only. The reported selected counts (catalog reductions, 10,100,346-byte book, 167,014 initial squares, D/P Pages 34,048/48,716 and Sheets 8,106/643, final [15,0,68,113] live voices and 16,026 squares) are debugging landmarks, not substitutes for the command's success. The mathematical dependency:
fan.py + logic.py/solver.rs → sixfold.py (§10) → pre.py (§11) → sectors (§12);
regal.py/parts.py/spines/squares.py/polish.py → score.py/book → base.rs/scoredata.rs, with lady.py supplying Kings/Queen even though it does not pass a data file;
harpnotes.rs → worlds.rs → rhythm.rs → sheets.rs → band.rs → chordal.rs → sweep.rs → shapes.rs → scope.rs → air.rs → schedule.rs;
then knots.rs and unit.py → ribbon.py. No additional computation from §30 onward. Every elimination must preserve actual records; arbitrary satisfiable proposals need not be geometric. This is analogous to the 210-admissible vs 50-gluable distinction above.

**Next detailed reading targets:** audit each proof obligation in §§5–13 and the SAT encoding/negative-certificate guarantee; then §§16–29 including source tables and all actual witness transformations, and finally §§32–42 topology and limit arguments. The ledger is a full section map, not a claim of completed independent line-by-line verification. Keep those reading stages separate from the proved new lattice theorems.

## 7. Exact replay for three-dimensional palette census

Python 3 standard library, rational active-set projection. Every clique maximum includes zero after translation; pivoted Bron–Kerbosch branches on non-neighbors of a pivot and cardinality prunes, with exact bitsets. Every sublattice has one listed HNF by the integer triangular normal form. The replay terminates immediately on these instances. Results above were independently computed in this session.

```python
from fractions import Fraction as F
from itertools import product,combinations
from functools import lru_cache
def lin(A,b):
 A=[list(map(F,row))+[F(t)] for row,t in zip(A,b)]
 n=len(A)
 for i in range(n):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return None
  A[i],A[j]=A[j],A[i]
  a=A[i][i];A[i]=[x/a for x in A[i]]
  for j in range(n):
   if i!=j:
    a=A[j][i];A[j]=[x-a*y for x,y in zip(A[j],A[i])]
 return [r[-1] for r in A]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
constraints={
 'cube': [((1,0,0),1),((0,1,0),1),((0,0,1),1)],
 'fcc': [((1,1,0),2),((1,0,1),2),((0,1,1),2)],
 'bcc': [((1,0,0),2),((0,1,0),2),((0,0,1),2),((1,1,1),3)]}
diam={'cube':3,'fcc':4,'bcc':5}
def lattice(k,x):
 return k=='cube' or (k=='fcc' and sum(x)%2==0) or (k=='bcc' and len(set(i%2 for i in x))==1)
@lru_cache(None)
def dist(k,v):
 # by sign symmetry optimum in nonnegative orthant.
 C=constraints[k]+[((-1,0,0),0),((0,-1,0),0),((0,0,-1),0)]
 best=dot(v,v)
 for n in range(4):
  for cs in combinations(C,n):
   A=[a for a,b in cs];b=[dot(a,v)-b for a,b in cs]
   X=lin([[dot(a,c) for c in A] for a in A],b)
   if X is None or any(x<0 for x in X):continue
   w=[v[i]-sum(x*a[i] for a,x in zip(A,X)) for i in range(3)]
   if any(dot(a,w)>b for a,b in C):continue
   best=min(best,dot([a-b for a,b in zip(v,w)],[a-b for a,b in zip(v,w)]))
 return best
def d(k,v):return dist(k,tuple(sorted(map(abs,v),reverse=True)))
for k in constraints:
 # if distance<diam, within 2 diam of origin. use larger bound 5.
 V=[v for v in product(range(-5,6),repeat=3) if lattice(k,v) and d(k,v)<diam[k]]
 V.remove((0,0,0))
 masks=[0]*len(V)
 for i,j in combinations(range(len(V)),2):
  a,b=V[i],V[j]
  if d(k,tuple(x-y for x,y in zip(a,b)))<diam[k]:
   masks[i]|=1<<j;masks[j]|=1<<i
 best=[];visits=0
 def search(R,P,X):
  global best,visits
  visits+=1
  if len(R)+P.bit_count()<=len(best):return
  if not (P|X):
   best=R;return
  ux=P|X;u=-1;score=-1
  while ux:
   l=ux&-ux;ux-=l;i=l.bit_length()-1
   s=(P&masks[i]).bit_count()
   if s>score:u=i;score=s
  Q=P&~masks[u]
  while Q:
   b=Q&-Q;Q-=b;i=b.bit_length()-1
   search(R+[i],P&masks[i],X&masks[i])
   P^=b;X|=b
 print(k,'neighbors',len(V),'classes',sorted(set(tuple(sorted(map(abs,v),reverse=True)) for v in V)),flush=True)
 search([], (1<<len(V))-1,0)
 print('clique',len(best)+1,'visits',visits,sorted([(0,0,0)]+[V[i] for i in best]),flush=True)
 def basis(v):
  x,y,z=v
  if k=='cube':return v
  if k=='fcc':return (x+y-z)//2,(x+z-y)//2,(y+z-x)//2
  return (x-z)//2,(y-z)//2,z
 W=[basis(v) for v in V]
 n0=len(best)+1
 for n in range(n0,61):
  ans=[];cnt=0
  for a in range(1,n+1):
   if n%a:continue
   for d0 in range(1,n//a+1):
    if n%(a*d0):continue
    f=n//(a*d0)
    for b,c,e in product(range(a),range(a),range(d0)):
     cnt+=1
     def sub(v):
      x,y,z=v
      if z%f:return False
      j=z//f;y-=e*j;x-=c*j
      if y%d0:return False
      return (x-b*(y//d0))%a==0
     if not any(map(sub,W)):ans.append((a,b,c,d0,e,f))
  print('index',n,'HNF tested',cnt,'good',len(ans),'first',ans[:1],flush=True)
  if ans:
   from math import gcd
   from collections import Counter
   t=(1,1,1) if k!="bcc" else (2,2,3)
   print("layer indices",Counter(n//gcd(t[0]*a,t[0]*b+t[1]*d0,t[0]*c+t[1]*e+t[2]*f) for a,b,c,d0,e,f in ans),"all",ans)
   break

```
