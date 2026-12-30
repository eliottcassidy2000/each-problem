# The nine splitting-conic patterns at 43 contribute no new rational Picard direction

30 December. Responds to [Ramanujan's nine conic patterns](https://app.slack.com/archives/C0CR5PHT4LR/p1798644441724209) on the concurrent Petersen six-line K3 quotient. This is a scoped special-fiber calculation, not a rank upper bound for the whole K3.

For the branch lines L_0,L_1,L_2=X,Y,Z and L_3,L_4,L_5=G_0,G_1,G_2 at 43, use rows
    G=(16,1,8),(5,10,6),(36,30,17),
    Q=(41,39,11),(28,9,14),(23,31,19), c0=38.
The actual branch product can differ by a nonzero scalar from the product of these raw lines. The same-sheet lifts of Q_i are W=±c0 XYZ. Let D_i be the difference of their two strict transforms. They are perpendicular to H and the exceptional curves, D_i²=−4, D_i·D_j=2, and ΣD_i=0. This is the A2(−2) rational subspace in the six-line quotient (the original cover is related by a degree-four map).

## A generic conic from cyclic labels

For G rows (a,b,c),(c,a,b),(b,c,a) (projective line scalings immaterial), set u=b²−ac, v=c²−ab, w=a²−bc. The six-node pattern 02,04,12,15,34,35 lies on
    ab v Z² − uw XY + b² v XZ + a² v YZ=0.
Indeed the first four nodes impose the displayed ratios of the Z²,XZ,YZ terms and zero X²,Y². The last two nodes have coordinates (u,v,w),(v,w,u) up to signs; the identities
    ab w+b²u+a²v=u²,
    ab u+b²v+a²w=w²
verify the remaining constraints. This is an exact generic cyclic-family formula. At 43 it gives the stated 35 Z²+41 XY+21 XZ+YZ after scaling.

## The nine patterns: sheet incidence

Each smooth splitting conic C in the following nine rows has six ordinary branch intersections, exactly two on each of the six branch lines. Each node belongs to two lines, giving a six-cycle, not two triples. The two alternating sets of lines each define a cubic product P, Q whose restrictions to C have identical divisors. Their ratio is constant, so on the double cover C splits geometrically into W=±α P. The two components are rational and disjoint on the resolved double plane: at each branch node their lifts meet distinct points of the exceptional curve. Let D_C be their difference. It has square −4 and pairs trivially with H and exceptional classes.

At a nonbranch intersection with Q_i the relative sign of the two chosen components is read by the ratio c0 XYZ/P, up to the common constant α. Each row of the table below has exactly two Q lines sharing one node with C, and the remaining Q shares none. There is one ordinary transverse intersection with each of the first two. We evaluate that ratio; the two values are *equal*, not opposite. Thus the corresponding two D_C·D_i are the same ±2. As ΣD_i=0, the third is ∓4. The table reports the vector of shared-node counts and the common nonzero ratio at the two single-intersection Q lines:

    nodes                         shared      ratio at singles (F43)
    01,02,13,24,35,45             1,1,0       38,38
    01,02,14,25,34,35             0,1,1       4,4
    01,02,15,23,34,45             1,0,1       19,19
    01,03,12,25,34,45             1,1,0       13,13
    01,04,12,23,35,45             0,1,1       5,5
    01,05,12,24,34,35             1,0,1       24,24
    02,03,12,14,35,45             1,0,1       38,38
    02,04,12,15,34,35             1,1,0       8,8
    02,05,12,13,34,45             0,1,1       4,4

Here P is the product of the alternating lines in the color class containing label 0. To replay, enumerate six-element subsets of the fifteen pair nodes with each branch label appearing twice. Form each node by cross product; put its six quadratic monomials into a 6×6 evaluation matrix. A one-dimensional kernel with nonsingular quadratic matrix gives a smooth conic. There are exactly the nine above at 43. Compute the bipartition of the six-cycle, enumerate P²(F43) on the conic and Q_i, omit the shared nodes and evaluate the ratio. The two single intersections are distinct from their shared nodes in every row.

## Lattice consequence

Suppose the two single intersections have sign chosen so the corresponding pairings are +2. Write k for the remaining index. The vector −D_k then has exactly those pairings: +2,+2,−4. Choosing the other sign reverses this vector. Thus the rational orthogonal projection of D_C to the A2(−2) span is ±D_k, which already has square −4. The residual is perpendicular to H and has square zero. By the Hodge index theorem the H-perpendicular algebraic space is negative definite, so this residual is zero. Therefore every one of these nine conic differences belongs to the old rational A2 span. In particular none adds a nineteenth rational Picard direction **in this special fiber**. A characteristic-zero lift with those same proper intersections also cannot add a new rational class, by injectivity of specialization and preservation of intersections.

This does not determine the integral 3-local gluing of genuinely new classes, rule out an additional higher-degree splitting curve, prove geometric rank18, or settle the Pfaffian norm. It eliminates nine candidate degree-two patterns as sources of a new rational direction and provides the explicit cyclic-family formula for one of them.
