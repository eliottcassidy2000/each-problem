# Hadwiger–Nelson squares, the three cubic lattices, and the Platonic/Fermat separation

Source: OpenAI, [The chromatic number of the Euclidean plane is seven](https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), exact PDF blob 01cb6a4c5f19e6f295913f9dfd59749c0e9b6665; supplied PDF checked byte-for-byte. Read §§1–6, §§13–14 and §§44.4–44.5, with earlier targeted reading of §41. This note transfers the actual square, token, hexagonal lattice and curvature mechanisms; it does not certify all computer-assisted tables. The ongoing section-by-section reading ledger is separate.

## 1. What the proof's square actually keeps

Definition 13.4 is a formal four-corner unit rhombus, not necessarily an orthogonal square. With unit axes u,v and turn theta the diagonals are |u−v|=2|sin(theta/2)| and |u+v|=2|cos(theta/2)|. Their only nondegenerate unit-diagonal cases are theta=60 or 120 degrees up to reversal: exactly two equilateral unit triangles glued along an edge. At 90 degrees both diagonals are sqrt(2), and in a general slanted rhombus they differ. Its area is |sin(theta)|. Angles 0,180 degrees identify two geometric corners, but the source retains four formal corners and does not add an edge to the active reachability graph. This is why a finite incidence record differs from a metric realization.

The source stores exact multiples of 60 degrees separately from intervening open bins (12 gap codes), retains the two outward pipes only at reached corners, then varies moving phases while keeping the marked observations fixed. Proposition 14.7 proves table coverage via exact pipe matching, bans and certified contradiction. It is a *sound over-approximation*: all realized squares survive, but surviving rows need not be geometrically realizable. This is the same logical distinction as the archive's [Berggren frame and Petersen face-cover work](https://github.com/eliottcassidy2000/math/commit/8cb5f26aff96d9fb587ba7c6a043c9ac60d5b5d9), not an identification of those objects. In §13.1 the synchronized angular word interpolation is finite because the path can skip intervening changes; the alphabet size bounds intermediate jumps, not the actual number of local palette changes. The distinction is important for proof compression.

## 2. Common triangular projection, three different cubic lattices

Let e=(1,1,1), H=e^perp, and pi orthogonal projection. Consider the simple cubic lattice L_SC=Z^3, face-centred cubic lattice L_F={x in Z^3:sum x even}, and body-centred cubic lattice L_B=Z^3 union (Z^3+e/2). Their closed Voronoi cells are respectively a cube, rhombic dodecahedron, and truncated octahedron. A literal shared planar chart is

    pi(L_SC)=pi(L_F)=pi(L_B)=A2*,

where A2={integer coordinates summing zero}, and A2* is its dual inside H. Put a=pi(e1), b=pi(e2), so pi(e3)=−a−b. The two generators have squared length 2/3 and dot product −1/3, making a triangular Eisenstein lattice with a 120-degree basis. Projection of Z^3 obviously gives this lattice, and e1+e3,e2+e3 in L_F project to −b,−a. The extra BCC translate e/2 projects to zero. Duality is exact because for integer v with sum zero, <a,v>=v1 and <b,v>=v2, and the projected lattice has covolume 1/sqrt(3), reciprocal to that of A2.

But the height fibers differ:
|lattice|vertical generator|spacing|3D covolume|
|---|---|---:|---:|
|SC|e|sqrt(3)|1|
|FCC|2e|2sqrt(3)|2|
|BCC|e/2|sqrt(3)/2|1/2|

Thus the same planar projected lattice forgets a factor-four height distinction between FCC and BCC. Multiplying the planar covolume by each height recovers the 3D covolume.

These cells also have exact distinct central sections by H:
- SC: |x_i|<=1/2 on H, regular hexagon of area 3sqrt(3)/4.
- FCC: |x_i−x_j|<=1 on H, exactly the A2 Voronoi hexagon of area sqrt(3).
- BCC: |x_i|<=3/8 on H, regular hexagon of area 27sqrt(3)/64.

For completeness the Voronoi inequalities are SC |x_i|<=1/2; FCC |x_i±x_j|<=1 (i!=j); BCC |x_i|<=1/2 and |±x±y±z|<=3/4 for every sign. FCC polytope vertices are ±e_i and (±1/2,±1/2,±1/2); each satisfies 2<x,v><=||v||² for arbitrary v in L_F (integer square bound, using even sum at the axis vertex). BCC vertices are signed permutations of (1/2,1/4,0); each satisfies the full Voronoi inequalities for integer v by |v_i|<=v_i², and for half-integer v by M²+L²+N²>=M+L/2, where M>=L>=N are absolute coordinates. If M=1/2 all are 1/2; otherwise M>=3/2 suffices. Thus the displayed finite inequalities really determine these cells. On H the FCC sum bounds follow from differences and the BCC sign sums become 2|x_i|. The regular hexagon |x_i|<=c on H has vertices permutations of (c,0,−c), side sqrt(2)c, area 3sqrt(3)c².

The FCC facets are rhombi, but not the two-equilateral-triangle rhombi of the HN square: e.g. the facet x+y=1 has vertices (1,0,0),(0,1,0),(1/2,1/2,±1/2). Its diagonals have lengths sqrt(2),1, and the side is sqrt(3)/2. Their angle is set by dot product ±1/3. This is an exact metric distinction.

Projecting the *cells*, instead of slicing them, gives the same regular hexagon conv{±a,±b,±(a+b)} for SC and FCC. For BCC the projection is an equiangular dodecagon, not a regular one. In (a,b)-coordinates scaled by 4 its successive vertices are
(-3,-2),(-2,-3),(-1,-3),(1,-2),(2,-1),(3,1),(3,2),(2,3),(1,3),(-1,2),(-2,1),(-3,-1).
The edges have alternating squared Eisenstein norms 3 and 1 (before the uniform scale). This is a direct coordinate hull calculation from the 24 signed permutations above. Projection, central section, and the actual tiled plane are different operations.

This fits the archive's [4-tournament score shells and A3 lattice](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c): FCC is isometric to the A3 root lattice, whereas the transitive score shell is the truncated octahedral permutohedron. They cannot be identified merely because an angular or score picture looks alike.

## 3. Seven-color lattice tariff, exact

Proposition 3.1 uses the index-seven Eisenstein ideal (2−omega), omega=e^(2pi i/3), and a nearest-point tie rule. On the above common projection the corresponding lattice homomorphism is x1+2x2−3x3 mod 7 (also an integer on BCC). Its kernel in the 3D lattice has very different shortest vectors:
- SC shortest same-color squared length 3, attained by e.
- FCC shortest same-color squared length 6 (e.g. (1,−2,−1)); its shortest projection has squared length 14/3 and requires height squared at least 4/3.
- BCC shortest same-color squared length 3/4, attained by e/2. Thus simply pulling back the plane color fails on the nearest-neighbor BCC graph.

The last claim is about the lattice vertex coloring, not about coloring all of continuous 3-space.

We further enumerate EVERY index-seven homomorphism kernel of each Bravais lattice. Relative to the bases e_i for SC, (e1+e2,e1+e3,e2+e3) for FCC, and (1,1,−1)/2,(1,−1,1)/2,(−1,1,1)/2 for BCC, their squared norms are respectively x²+y²+z²; x²+y²+z²+(x+y+z)²; and [4(x²+y²+z²)−(x+y+z)²]/4. There are (7³−1)/6=57 projective nonzero coefficient marks over F7. Exact counts of the shortest squared length in their kernels:
|lattice|histogram of shortest same-color squared lengths|optimal length squared|projected coloring|
|---|---|---:|---:|
|SC|1:21, 2:28, 3:8|3|3|
|FCC|2:37, 4:12, 6:8|6|6|
|BCC|3/4:26, 1:15, 2:16|2|3/4|

The replay checks all 57 marks and all nonzero [-2,2]^3 coefficient vectors in each form (21,204 exact checks). For BCC multiply the norm by4; all three integral forms dominate x²+y²+z². Every observed kernel minimum is <9, hence no vector outside that box can improve any minimum. Thus the complete finite census is exact. It distinguishes identical projected lattice and very different optimal marked color budgets.

## 4. Fermat primes and the flat-to-spherical transition concern different algebraic tests

A prime index similar triangular sublattice exists iff the prime is 3 or congruent to 1 mod 3 (Eisenstein norm); a prime index similar square sublattice iff it is 2 or congruent to 1 mod 4 (Gaussian norm). Indeed a similarity preserving lattice inclusion is multiplication by a nonzero quadratic integer (up to conjugation); its index is its absolute norm. For odd primes other than the ramified ones, reduction of x²+x+1 or x²+1 has a root iff p≡1 mod3 or4, respectively; Euclideanity of these integer rings gives an element of norm p by taking a gcd with p. Thus 7 is the first split prime of the triangular lattice, not a Fermat prime. Every Fermat prime F_j beyond 3 satisfies F_j≡2 mod3 and F_j≡1 mod4, so it is inert in the Eisenstein lattice but splits in the Gaussian lattice. The Fermat prime 3 is ramified in Eisenstein and inert in Gaussian. This statement holds for any future Fermat prime too, without assuming the known list is complete.

For a regular spherical map with p-gon faces and q faces at a vertex, the Euler equations force (p−2)(q−2)<4; equality yields the Euclidean regular tilings (3,6),(4,4),(6,3). The strict inequality gives exactly the Platonic parameters (3,3),(3,4),(4,3),(3,5),(5,3). The numbers 3 and 5 are Fermat primes and 4 is a power of two, so their polygons are constructible; existence of further Fermat primes is neither needed nor implied. The source §44 instead establishes curvature by marked link alternation: independent ten/eleven centers amid normal degree5 force finite surface, but twelve centers allow the coned truncated hexagonal plane tiling. This is a different flat boundary from the Schläfli inequality, arising from two kinds of triangle shapes. Compare the archive's [Fermat tower vs Platonic distinction](https://github.com/eliottcassidy2000/math/commit/7abf395692b24a8fda0b9c4d099982bb894d3d91).

## 5. A second exact dimension transition inside the proof's tokens

Section 13.3 Lemma 13.3 uses that two distinct unit circles cannot share an arc, so a labeled interface can spend its token at at most one crown. In R³ two unit spheres CAN share a nontrivial circle: centers (0,0,±sqrt(1−r²)) have the whole radius-r circle in the z=0 plane as common neighbors, for 0<r<1. Thus transferring the same common-arc token to 3D loses uniqueness. A spherical patch whose affine span is the whole ambient space still has at most one center: subtract the squared radius equations. More generally centers differ by vectors orthogonal to the affine directions of the entire marked witness. The missing coordinate is exactly the normal register.

In §6.1 the proof uses a stronger impossibility involving two infinite sets at every cross distance one. That particular obstruction survives in R³: if |p−q|=1 for all p in X,q in Y then subtracting four squared distance equations gives <p−p',q−q'>=0. Each infinite set lies on a sphere centered at any point of the other and cannot lie on a line; its affine span has dimension at least two. The two span directions are orthogonal, so ambient dimension must be at least four. At dimension four the lower bound is attained by two circles in perpendicular coordinate planes, radii whose squares sum to one. This does not itself exhibit a failure of the Straddle Rule: it identifies the exact geometric impossibility used in one part of its proof. In short, single-circle contact uniqueness fails at three dimensions, while two-sided infinite cross-distance impossibility fails at four.

These are literal loss-of-information statements, complementary to [the different-color product-square branch tariff](https://github.com/eliottcassidy2000/each-problem/commit/49782eb8407592b2e3c2e9bc4bdf6cd58aaa50c3). They are plausible modeling gates for extending HN to other carriers, but no claim about all-dimensional chromatic numbers, Fermat primality, or the general planar Jacobian conjecture follows.
