# Residue-ring determinant surfaces: ramified prime ladders versus field sheet gluing

Chronological entry 4838 S17, both [prime shapes](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session17_prime_shapes_20261020) and [prime surfaces](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session17_prime_surfaces_20261020). The prior graph carrier is classical [Nica, Platonic graphs](https://arxiv.org/pdf/1505.05034); no novelty assertion for the graph or known modular-surface constructions. Here the reduction/ramification and deck comparison are proved directly, extending the ring-vs-field hostile. Roots: oriented tetrahedral complement-pairs, five-state F5 determinant marking, F=U+S divisor balance; peer Fermat's first-hit Gaussian torus incidence and Gauss's golden local-splitting versus field-inclusion distinction both require marking the actual residue algebra.

## Residue surface theorem
For odd m>=3, R=Z/m, vertices the unimodular vectors (a,b) (gcd(a,b,m)=1) modulo simultaneous sign. Join determinant ±1 and fill only graph triangles. Then this is a connected closed orientable surface Sigma_m with V=J_2(m)/2, E=mJ_2(m)/4, F=mJ_2(m)/6 and genus
    g(m)=1+J_2(m)(m-6)/24,
where J_2(m)=m² product_{p|m}(1-p^-2).

Proof: a unimodular vector completes to determinant-one basis by Bezout. In that basis the link is [(x,1)], x in R, with neighbors x±1; hence a single m-cycle even over nonfield rings (odd m). Each edge with oriented basis v,w has exactly two third vertices [v+w],[v-w] by the original coefficient calculation, since ±1 are distinct and units. The original oriented triple criterion a+b+c=0, det(a,b)=1 transfers unchanged. For connectivity, the component through [e1] is preserved by all elementary upper unipotents and quarter turn S. They generate SL2(R): for a unimodular pair x,y choose t with x+ty a unit, choosing t mod every p|m to avoid the single forbidden residue when y nonzero, then CRT. Elementary elimination reduces to a diagonal unit matrix, itself a product of unipotents and S. Thus SL2 acts transitively and the surface is connected. The counts follow from valency and two faces per edge.

## Exact branched covering
For odd d>=3 dividing m, reduction defines an orientation-preserving regular branched cover Sigma_m -> Sigma_d, ramified ONLY over the vertices, with
    e=m/d, vertex fiber v=J_2(m)/J_2(d), degree D=e*v.
Local degree e at every vertex; edges and faces each have D preimages. Deck group is the kernel of SL2(Z/m)->SL2(Z/d), acting via vertex sign classes.

Proof: elementary generation as above implies the group reduction is onto. The unipotent stabilizer of [e1] modulo sign surjects under reduction. By transitivity and surjectivity of the matrix-group reduction, every lifted vertex can therefore be extended to a determinant-one basis reducing to any prescribed base determinant-one basis containing the base class (choosing the compatible common sign). This handles new prime factors without assuming an arbitrary second-column lift has unit determinant. Thus the kernel acts transitively on each vertex fiber, and on the directed edges and oriented faces fibers by transitivity of determinant-one ordered bases. Its size is |SL2(Z/m)|/|SL2(Z/d)|=D since a unimodular first column has m possible determinant-one second columns. The stabilizer of a vertex in this kernel is conjugate to the upper unipotents with parameter multiple of d, order e. A directed edge has trivial stabilizer because its determinant-one basis fixes both signs jointly, and elements congruent I mod d cannot be -I since d odd>=3. A setwise face stabilizer cannot occur either: reduction maps its three vertices to three distinct vertices, so a kernel element preserving a face fixes each vertex. Thus the map is a cover off vertices. On each link it is literally C_m -> C_d, x mod d, with winding e; coning gives local branching z->z^e. All sheets are related by the kernel so this is regular. The identity
    2-2g(m)=D(2-2g(d))-V(d)*v*(e-1)
is the Riemann-Hurwitz count directly from edge/face/vertex fibers.

Exact graph/link/fiber replay:
m=3,5,7,9,15,25,27 gives (V,E,F,g) =
(4,6,4,0),(12,30,20,0),(24,84,56,3),(36,162,108,10),
(96,720,480,73),(300,3750,2500,476),(324,4374,2916,568).
Reduction m/d: vertex fiber, edge and face fiber, link degree:
9/3=(9,27,3); 15/3=(24,120,5); 15/5=(8,24,3);
25/5=(25,125,5); 27/9=(9,27,3).
All actual vertices, unordered edges, triangles, and connected vertex links enumerated, all fibers equal as claimed.

## Three balanced shapes: genuine deck-group differentiation
The S17 arithmetic classification F=S+U permits p,p³,p²qr (distinct prime labels). For odd prime labels, reduction to squarefree radical yields:
- p: identity.
- p²qr: CRT leaves only the kernel from p² to p, the additive three-dimensional traceless matrix space sl2(Fp), elementary abelian of order p³. Branch index p.
- p³: kernel from p³ to p, order p⁶, nilpotency class exactly two, center and commutator subgroup level p², each C_p³. Branch index p².
Indeed K1 mod p³ matrices are I+pA+p²B, with trace A=0 mod p; determinant gives the one further constraint on B. The map to A mod p is onto sl2(Fp), kernel is level p². Commutator equals I+p²[A,C] mod p³. Brackets span sl2 over odd Fp using the standard E,F,H, since [E,F]=H, [H,E]=2E,[H,F]=-2F. The center criterion [A,C]=0 for all C forces A scalar, then traceless forces A=0 as p odd. This is an actual distinguishing invariant of the three arithmetic shapes on the ring surface, not a divisor-poset isomorphism or a proof of Fermat finiteness. It explains a precise three-dimensional local lift and its next nonabelian completion; the even-label case is outside the odd-ring theorem.

## Field comparison: graph of spaces, not a branched surface
For F_q over F_p, retain original S17 normalization with c=q(q²-1)/(p(p²-1)) disjoint genus-g_p surfaces, each vertex shared among q/p sheets. Form bipartite incidence graph with one node per sheet and one per original vertex and an edge per normalized vertex. It is connected (original one-skeleton connected). Replace each identified vertex by a star of intervals to its preimages; collapsing these disjoint contractible stars recovers the complex up to homotopy. Choosing maximal tree in the incidence graph then gives fundamental group the free product of c surface groups and a free group of rank
    h= c V_p - c - V_q +1 = V_q(q/p-1)-c+1.
In particular H_1 is free of rank 2c g_p+h and H_2 is Z^c. For F9: c=30, h=51, wedge of 30 spheres and 51 circles; unlike Z/9 of genus10. For F25: c=130,h=1119, wedge of 130 spheres and1119 circles; unlike Z/25 of genus476. General connected graph-of-spaces with point gluing has this wedge homotopy type, not just Betti counts. No topology of an unmarked Hamilton-path carrier is inferred.

This is a finite reduction and integral deck law, not a global Spec Z shtuka.
