# Cyclic-face polynomial, its Ising/Jones specialization, and the 6f icosahedral medial strands

Transfer 874/5413, index610/raw611: [Opus March 16 S90x](https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba). The archived script stops at a NameError before its claimed quantum-dimension computation. We take the underlying question seriously but replace the purported identity of unrelated invariants by a literal polynomial bridge, extending the [cyclic-face T-join theorem](https://github.com/eliottcassidy2000/each-problem/commit/0a9eeb0322df03623fa76fd1ba8a352a26d2c46c). The results concern directed faces on a triangulated surface, not all cycles of a complete tournament.

## 1. Exact multivariate even-loop formula

Let G* be the dual cubic graph of a closed coherently oriented triangular surface. Orient every primal edge independently and uniformly. Write C_f for the indicator that face f is a directed 3-cycle. Let W_G(x)=sum_{X even} x^|X| be the binary even-subgraph polynomial of the dual graph (each vertex has even degree in X). Every nonempty component of X is a cycle, allowing loops and doubled edges in a multigraph. With a_f=(z_f+3)/4, x_f=(1-z_f)/(z_f+3), the exact PGF is

E product_f z_f^(C_f) = product_f a_f * sum_{X even} product_{f incident with X} x_f.

As a polynomial identity denominators can be cleared also at z_f=-3. In the univariate case this is simply a^F W_G(x), and the number of orientations weighted with z per cyclic face is N(z)=2^E a^F W_G(x).

Proof. Relative to the coherent face boundary, the three signed incidences are s_1,s_2,s_3 in +/-1. Then C_f=(1+s_1s_2+s_2s_3+s_3s_1)/4. Expanding 1+(z_f-1)C_f picks either the constant a_f or a pair of incidences. Independence kills a lone occurrence of any edge sign. On each surviving edge the two incidences have opposite signs, contributing -1. Because the dual degree is cubic, the surviving selected pairings are precisely the even subgraphs with every touched vertex of degree 2 and |X| equal to the number of touched vertices. Distribute the sign into each selected vertex factor to obtain the claimed formula. The same expansion works with loops if two incidences are kept even when physically the same edge is reused.

This is an especially sharp marked dependence law. On a set S of faces with induced dual graph D, the probability all are cyclic is zero if D is not bipartite. Otherwise it equals 2^(e(D)-3|S|+c(D)), where c(D) counts components including isolated vertices. To see this directly, color the coherent directions of the chosen faces; the two choices per connected component give all orientations of their incident 3|S|-e(D) distinct edges. Therefore distinct cyclic-face bits on a dual-induced forest are independent fair Bernoulli(1/4) variables, whereas a first induced odd cycle forbids the entire all-one event. The polynomial does not factor into independent faces over a dual cycle.

## 2. A literal Jones specialization, at order 4 rather than order 5

Let D be a connected dual graph with n vertices, m edges. Its two-state Fortuin-Kasteleyn partition is Z_D(2,v)=sum_{A subset E} 2^(k(A))v^|A|. Expand it as a spin sum, with spins +/-1:
Z_D(2,v)=2^n(1+v/2)^m W_D(v/(2+v)).
Indeed delta_{same}=(1+s_i s_j)/2 and even edge subsets are exactly the terms that survive the spin summation. The classical subset definition of Tutte gives Z_D(2,v)=2 v^(n-1) T_D(1+2/v,1+v). Thus for v=i-1,

2^n((1+i)/2)^m W_D(i) = 2(i-1)^(n-1) T_D(-i,i).

Our orientation polynomial gives W_D(i) at z=-1-2i. For a plane dual, Thistlethwaite's alternating-link theorem gives the Jones V(t) of an associated alternating medial diagram from T_D(-t,-t^-1) up to a sign and monomial framing normalization. [Original 1987 paper](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/thistlewaitejones.pdf), [DOI](https://doi.org/10.1016/0040-9383(87)90003-6). This is an exact algebraic bridge for the actual medial carrier at t=i. No Jones polynomial is asserted for an arbitrary tournament.

Importantly the Jones fifth-root specialization satisfies (x-1)(y-1)=2+t+t^-1=phi^2, not 2, for primitive t=e^(2pi i/5). The binary orientation expansion therefore matches the q=2 hyperbola, not that fifth-root hyperbola. A new loop fugacity would be needed to move it. At SU(2) level k=3 the simple labels are j=0,1/2,1,3/2, four rather than five, and quantum dimensions are 1,phi,phi,1; see the [SU(2)_k dimension formula](https://www.mdpi.com/2218-1997/4/7/81). Phi is indeed the quantum dimension [2], but that fact alone establishes no tournament equivalence.

## 3. Binary bicycle radical and exact complex magnitude

For any graph, let C be its F_2 cycle space of dimension d, equipped with the edge-overlap bilinear form B(X,Y)=|X intersect Y| mod2. Set Q(X)=|X| mod4, so Q(X+Y)=Q(X)+Q(Y)+2B(X,Y) mod4. Let R be the radical of B on C (the bicycle space), dimension r. Then

W_D(i)=0 iff Q is nonzero on R;
otherwise |W_D(i)|=2^((d+r)/2).

Proof: multiplying the sum by its conjugate and changing variables X+Y to Z, the inner character sum over C is zero unless Z lies in R, yielding |W(i)|^2=2^d sum_{Z in R} i^Q(Z). On R, Q is even and additive modulo4, so the residual sum is either zero (a nontrivial character) or 2^r.

On a sphere the cycle space of D equals the primal cut space. Thus R consists of edge cuts that also have even incidence at every primal vertex. There is an explicit medial strand parametrization of R, useful here rather than eliminating a large Laplacian. At a primal edge midpoint, the medial diagram has four ports (two incident faces times its two endpoints); the straight-through crossing pairs opposite ports. Between crossings join the two ports at each face corner. Assign a binary color to each resulting unoriented closed strand and let x_e be the XOR of the colors of the two strands at edge e. Around each primal vertex and face these XORs telescope to zero, so x belongs to R. Conversely given x in R assign colors to medial arcs by requiring successive ports at a crossing to differ by x_e. The local quadrilateral constraints at crossings and the conditions around all primal vertices and faces guarantee integrability: in the connected spherical medial-of-medial cellulation these facial boundaries generate every cycle. Opposite ports then have the same color, so it is constant on each straight-through strand. The only coloring in the kernel is the global constant, since the incidence graph is connected. Hence r = number of medial strands -1. On general genus the converse requires the additional global holonomy check; we use the sphere only.

## 4. Exact icosahedral refinement strand theorem

For the frequency-f triangular subdivision of an icosahedron, the alternating medial diagram has exactly **6f strands**, each visiting **10f crossings**, no self crossing. Its strand-intersection multigraph consists of six parts of size f, each pair of strands from different parts crossing exactly twice, and no crossings within a part. Consequently its binary bicycle dimension is 6f-1 and

W_D(i)=0 for odd f,
|W_D(i)|=2^(5f^2+3f) for even f.

This is a genuine refinement-dependent fourth-root evaluation. In particular |T_D(-i,i)| is zero for odd f and 2^(3f-1/2) for even f by the explicit factors above. Equivalently |N(-1-2i)| is zero for odd f and 2^(25f^2+3f) for even f. This proves a parity effect on Jones magnitude for the actual alternating medial diagrams (up to the unit-modulus normalization at t=i), and not a fifth-root golden correspondence.

Proof of the strand count and crossing law. Use the same labeled coarse list as the prior matching theorem: upper U_i=1+i, lower L_i=6+i, poles 0,11; the twenty faces for i mod5 are (0,U_i,U_(i+1)), (U_i,U_(i+1),L_i), (L_i,L_(i+1),U_(i+1)), (11,L_i,L_(i+1)). Make a vertex for each face corner (f,a). On each shared edge ab connecting faces F,G join (F,a) to (G,b) and (F,b) to (G,a). This 2-regular graph gives the medial strands. The 60 corners form six cycles of length 10; each visits 10 distinct faces and edges. Direct enumeration from the above list shows every pair shares four faces and two edges, with those faces paired across the two common edges. This is a finite exact base case, reproducible by following any corner until it returns and deleting the cycle.

Inside a frequency-f triangular grid, for each coarse corner A the medial passages from coarse sides AB to AC pair the port at distance r=0,...,f-1 from A with the corresponding port on the other side, r unchanged. Follow the fine grid strip between barycentric levels a=f-r and a=f-r-1: the alternating corner passage visits 2r+1 fine faces, crosses 2r internal fine edges, and has exactly the stated endpoints. This can also be read from coordinates (i,j) with i+j=r or r+1, moving alternately between the levels until the opposite side is reached. All three corners' f passages exhaust the 3f^2 fine corners (3 sum_(r=0)^(f-1)(2r+1)), so there is no closed extra component inside a coarse face. Across a coarse edge the opposite-port rule changes corner, and the distance index becomes f-1-r. Ten such flips are identity, so each coarse strand lifts to f strands. Its total crossing visits are ten coarse-edge crossings plus 2 sum ten r-values=10+10(f-1)=10f. Because the coarse strand visits distinct faces/edges and each strip passage is simple, no lifted strand crosses itself.

For two distinct coarse corner passages in a common face, with distances r,s from respective corners A,B, their only possible mutual crossing is at midpoint coordinates a=f-r-1/2,b=f-s-1/2,c=r+s+1-f. This is internal when r+s>f-1, on their shared edge when equal, and absent when smaller. These are two strips in different barycentric directions; at that midpoint the two opposite-port pairings are exactly the two passages. In the other face across the shared coarse edge, both indices are complemented, so that pair of passages has exactly one crossing across the two-face patch. Every distinct base pair has two such patches, hence any pair of their refined strands crosses exactly twice. Same-base copies follow parallel paths and never intersect each other.

Now d=|E|-|V(D)|+1=10f^2+1, r=6f-1 by the strand-color parametrization. For a singleton strand color, its XOR edge set has exactly 10f edges, so Q=2f mod4. These singleton colorings span R; Q additive there. Thus Q nonzero iff f odd, and for even f (d+r)/2=5f^2+3f as required.

## 5. Replay

Base even-subgraph polynomials computed by enumerating primal vertex cuts modulo global complement. Tetra: W=1+4x^3+3x^4, N=24+16z+24z^2, W(i)=4-4i. Octa: W=1+6x^4+16x^6+9x^8, N coefficients 450,960,1432,768,396,64,24,0,2, W(i)=0. Icosa W coefficients indexed 0..20: 1,0,0,0,0,12,0,0,30,20,72,120,100,180,240,272,345,300,200,120,36. N coefficients through its degree 14: 3600000,22560000,71600000,143270400,204554880,217654016,181127040,119823360,65312640,29111040,10908288,3269120,800640,134400,16000; total2^30 and leading coefficient16000 matches the independent optimum theorem. For the fivefold quotient at f=1 the dual cycle polynomial (1+x)^2(1+x^2) gives 40,16,8 invariant orientations with 0,5,10 cyclic faces respectively, also matching the earlier optimum.

Independent direct corner-union-find on all grids f=1..32 checks 343,200 primal crossings: exactly 6f components of size10f, no self-crossings, precisely 15f^2 different pairs with crossing count2. Independent binary Laplacian elimination on the primal reduced cut-coordinate basis for f=1..18 gives radical dimensions 5,11,...,107, exactly6f-1. Testing the actual |cut| mod4 on every radical basis vector detects nonzero character precisely at odd f. These are separate from the all-scale proof. Base component pair incidences (four common faces, two common edges) checked all fifteen pairs.

## Source guardrails and archive lenses

The four nontrivial Cayley images of the fifth roots are collinear on the imaginary axis, not a nondegenerate quadrilateral. In McKay correspondence affine D4 comes from Q8, not the ordinary dihedral group of order eight, whose multiple involutions preclude embedding in SU(2). The exceptional Lie dimensions 14,52,78,133,248 are correct numerical coincidences with some old constants, but do not give a category equivalence. Also 13 is not a prime 3 mod4, and 2^E skeleton orientations are not all tournaments on the vertices. The dodecahedral Euclidean angle defect pi/5 is less than the icosahedron's pi/3. The archived partial output cannot certify its grand chain.

Three archive roots:
* [S132 Tutte and tournament alphabet](https://github.com/eliottcassidy2000/math/commit/58bdc383c0b4c3b19aa176f2a7e256880e78d400) seeks a polynomial evaluation bridge. The marked-face Ising formula above supplies an actual one with precise domain.
* [Ising-anyon bridge](https://github.com/eliottcassidy2000/math/commit/090b07982b56bde0f836dd974383d2c86681f1e6) distinguishes two-state and golden objects; the two FK hyperbolas are demonstrably different.
* [Fivefold integral reverse](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/golden-geodesic-fivefold-integral-floor-reverse-all-factors.md) preserves local cycle information in geometric refinement. Here the straight-through medial strands furnish an entirely different 6f rank register rather than the original 10f^2 active detail bits.
* [Peer genus-two homology census](https://github.com/eliottcassidy2000/each-problem/commit/527b7fcd529fee1e8371e9c7150171ccc0b56dfb) illustrates why the global class cannot be discarded outside the sphere. The local marked polynomial still holds on higher genus, but the strand-to-bicycle surjectivity needs an additional holonomy analysis.

Next: determine the unit phase of this Gauss sum for even f, or find a similar strand-color sidecar for the six genus-two maps. None of RH, Collatz, Moore57 or Chan-Pak follows.
