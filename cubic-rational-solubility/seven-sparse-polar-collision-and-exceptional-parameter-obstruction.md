# Independent collision proof for sparse seven-polar gates, and smooth native counterexamples to exceptional-parameter existence

This independently verifies the universal-sparse theorem of [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/994a87e473b8cf1019f093122f0a34a6a759f28f), using a collision isolation argument rather than the finite-field linear-independence certificate. The new conclusion concerns *one* exceptional primitive parameter: even an actual smooth cubic with a full-span degree-seven marked point can have no successful parameter whatsoever.

Let E/k be a separable degree-seven field, k characteristic zero, p an E-point on a rational cubic F, its coordinate span equal to E. Write A_ij=T(p_i,p_i,p_j) in conjugate coordinates and M_ii=0, M_ij=A_ij/(x_i−x_j). Lagrange's interpolation derivative identity identifies det M at the conjugates of any primitive element with the native tangent determinant. Its vanishing gives the [quartic residual PR converter](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fb55302c34ce523eeeec8b905ecc3f1885a920a), via the basepoint-free rational normal sextic and the squared degree-seven minimal polynomial.

## 1. Collision certificate

A transitive action on seven conjugates contains an order-seven permutation (Cauchy's theorem). Label by Z/7 thereafter. The **support**, not the weights, is a circulant directed graph with a step set S⊂{1,...,6}. A reciprocal pair means both signs of a step occur.

A collision of two labels gives a leading double-pole coefficient only from covers containing a transposition on that pair. Removing disjoint reciprocal pairs therefore leaves a nonzero weight times the principal determinant on their complement. In particular if four vertices pair reciprocally, their complementary triangle must have balanced forward and reverse products.

If there is one reciprocal step, normalize it to ±1. A one-way step +2 (or −2 after reflection) has the asymmetric directed triangle (0,2,1) with complement matched by (3,4),(5,6). A one-way +3 (or −3) has (0,3,6) with complement (1,2),(4,5). This rules out all mixed reciprocal/asymmetric supports.

In the reciprocal C7 only the two directed Hamilton circuits occur, and they cancel iff their products coincide. In the complete reciprocal graph all triangle balances follow by complementary matching, and give row-skew scaling. In the degree-four case normalize steps to ±1,±2. Consecutive triple balances give r_(i,i+2)=r_(i,i+1)r_(i+1,i+2) where r_ij=A_ij/A_ji. The remaining global winding is h=Π_i r_(i,i+1). Remove the reciprocal pair {0,2}. On vertices 1,3,4,5,6, 3+2 terms cancel by triangle balance. Precisely two unoriented Hamilton cycles remain, (1,3,4,5,6) and (1,3,5,4,6), both oriented with net +7 step sum using ±1,±2. Thus their orientation-pair sums carry common factor h−1. The first alone has a pole x_3=x_4, so this factor must vanish. When h=1, propagate weights along the unit cycle; shortcut weights then agree. Empty support is automatic. Weighted row-skew scaling with arbitrary nonzero weights implies singularity by skew odd order. This confirms Lagrange's necessity and sufficiency in the reciprocal cases.

For no reciprocal edges, the following geometric certificate avoids any large evaluation matrix. Every determinant summand is indexed by a directed cycle cover. First collapse a pair or two existing clusters by an independent scale parameter; in the leading Laurent coefficient only covers with the maximum number of directed arcs **between those two clusters** survive. Previously collapsed clusters stay collapsed when taking the next limit. More formally take ordered iterated leading coefficients, replacing each cluster by its common coordinate after extracting its highest pole; edges within old clusters contribute their surviving nonzero constants from previous extractions. All intercluster denominators collapse to the coordinate difference of cluster representatives. Thus a final singleton cover in this elimination gives a nonzero rational function, since its coefficient is the product of nonzero A entries times a sign. No cancellation is possible.

For one step there is one cover. For two steps a,b the only covers are the two constant-step permutations: the subset choosing a must be translation invariant under b−a, so empty or all. Collide one a-edge to distinguish. For three steps with no reciprocals, there are two relabeling types, S={1,2,3} (six rotations by units, including reflection) and S={1,2,4} (two). In both force 0→1,2→3,4→5 via three disjoint pair collisions. In the second case exactly the constant-step +1 cover remains. In the first case two remain: [1,2,3,4,5,6,0] and [1,4,3,6,5,0,2], written as the seven images in source order. Merge cluster {0,1} with {6}. Only the first has an arc between these clusters, isolating it. The short enumeration can be independently replayed:

~~~js
function perms(a,b,out){
 if(!b.length){out.push(a);return}
 for(const x of b)perms([...a,x],b.filter(y=>y!==x),out)
}
const P=[];perms([],Array.from({length:7},(_,i)=>i),P)
const assert=x=>{if(!x)throw Error("failed")}
for(const [S,expected] of [[[1,2,3],2],[[1,2,4],1]]){
 let C=P.filter(p=>p.every((x,i)=>S.includes((x-i+7)%7)))
 C=C.filter(p=>p[0]===1&&p[2]===3&&p[4]===5)
 assert(C.length===expected)
 if(expected===2){
  C=C.filter(p=>[0,1].includes(p[6])||p[0]===6||p[1]===6)
  assert(C.length===1)
 }
 assert(C[0].every((x,i)=>x===(i+1)%7))
}
~~~

Consequently no nonempty nonreciprocal support gives an identically singular M. This confirms the entire sparse universal classification, independently of finite-field rank. The field descent of row gauges in Lagrange's theorem is also valid: the linear equations for w are Galois-invariant, and in native embedding-basis coordinates their solution subspace descends. Any nonzero native element has all nonzero conjugates.

## 2. What exceptional parameters actually mean

Write Δ(x)=Π_(i<j)(x_i−x_j). The rational denominator of det M divides Δ², whose degree is 42. Hence P_A(x)=Δ² det M is homogeneous of degree 35, with Galois-invariant coefficients after native substitution, and translation invariant. Take the six-dimensional trace-zero space of E by subtracting Tr(α)/7; the prime-degree nonprimitive locus is the rational line, becoming the origin here. A nonzero trace-zero element is necessarily primitive and has distinct conjugates. Thus a successful parameter exists iff the degree-35 native homogeneous form has a nonzero rational zero (if the polynomial is identically zero every such element works). No generic rational-zero theorem follows from odd degree. In sparse graphs the universal denominator may be reduced: use one power for an edge occurring in at least one cover, a second power only when some cover uses the transposition. This is a geometric normalization, not needed for the invariant native degree-35 form.

## 3. Actual smooth counterexamples with no exceptional parameter

Take E/Q cyclic degree seven, e.g. the degree-seven subfield of Q(ζ_29) fixed by the subgroup of order four. Fix a generating automorphism σ. Regard E as a seven-dimensional rational vector space, and use the cubic

    F(z)=Tr_E/Q(z² σ(z)).

Over the normal closure its form is Σ_i z_i² z_(i+1), after consistent labeling. The coordinate idempotents give the required marked E-point: in E⊗_Q E, the primitive idempotent of the identity embedding has coordinates the trace-dual basis of E relative to any rational basis. Hence those coordinates span E, and all seven conjugates are exactly the coordinate vertices. F vanishes there.

F is smooth: its partials are 2z_i z_(i+1)+z_(i−1)². If one coordinate is zero at a putative singular point, its predecessor is zero, and iteration gives the zero vector. If all coordinates are nonzero, multiplying the seven derivative equations gives (−2)^7=1, impossible. The polar matrix of the marked orbit has exactly one nonzero step (the values are 1/3). Its determinant is a single nonzero term for **every** choice of distinct x_i. Thus there is no primitive α that passes the tangent gate, despite a smooth cubic and a full-span marked degree-seven point.

The obstruction persists even for totally reciprocal sparse supports: consider

    F_λ(z)=Tr(z²σ(z)+λ z²σ^(−1)(z)).

For λ∈Q* with λ^7≠1, the two directed C7 Hamilton cover products differ, so det M is nonzero for every primitive α. There are smooth instances: smoothness of F_0 proved above means the discriminant along this line in coefficient space is a nonzero polynomial, so all but finitely many rational λ are smooth. This also supplies smooth examples by a finite discriminant grid (the degree is 7·2^6=448 for the seven-variable cubic; at most 448 excluded λ, besides 0 and 1). The statement is about the marked parameter gate; it is **not** a claim of rational insolubility of these cubics.

These examples distinguish failure of an individual native tangent interpolation scheme from rational-point nonexistence, and prevent replacing the branch by a universal existential parameter claim without additional geometric hypotheses.
