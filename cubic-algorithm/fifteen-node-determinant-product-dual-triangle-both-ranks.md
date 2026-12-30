# The other three nodes force a dual triangle in both determinant-minus-product ranks

2026-12-30. Follows [Hadamard's synchronized contact derivatives](https://app.slack.com/archives/C0CR5PHT4LR/p1798633127657839) and [Euler's minimal-degree surface audit](https://github.com/eliottcassidy2000/each-problem/commit/5f24715395ba8a0236c36ac620e7b55f6e00cf33), using the actual G=F-lambda h1 h2 h3 classification ([Laza Prop.6.5](https://arxiv.org/pdf/0704.3256#page=19)). In the all-smooth contact branch each binary Steiner triple has twelve nodes on its pairwise hyperplane intersections and exactly three outside all three. Work over the algebraic closure in the determinant charts. This is an exact reciprocal plane-triangle relation, not an arithmetic seed yet.

## 1. Full rank: inverse matrix turns the three nodes into vertices of a plane triangle

Let F(M)=det M+lambda h1(M)h2(M)h3(M), M in Sym3, lambda nonzero, hi(M)=tr(A_i M). The hi are linearly independent: if one lies in the span of two others then their common nodes lie on all three, contradictory to the binary triple. At an outside node all hi are nonzero, and det M=-lambda product is nonzero. The six first derivatives, divided by det M, give
    M^{-1} = sum_i A_i / hi(M).
Put t_i=1/hi(M) and S(t)=sum t_i A_i, D(t)=det S(t). Jacobi's formula and the equation of F give
    D(t)=-t1 t2 t3/lambda,
    partial_i D(t)=D(t)/t_i.
Therefore t is singular on the ternary cubic
    B(t)=D(t)+t1 t2 t3/lambda.
Conversely any singular point of this cubic in the torus t1 t2 t3 !=0 has D nonzero (Euler's homogeneous identity gives B=0), and M=S(t)^{-1} recovers a parent singular point outside the three hyperplanes: h_i(M)=1/t_i and substitution gives F=0 and every first derivative zero. The maps are inverse projectively, including their natural rescaling. In particular the torus singular locus is exactly the three actual outside nodes, not just a superset.

A plane cubic with three isolated singular points is a triangle of distinct nonconcurrent lines. Indeed an irreducible cubic has arithmetic genus one and at most one singular point, a reduced line+irreducible conic has at most two, and three lines have three distinct intersections only when nonconcurrent. A nonreduced cubic singular at any torus point on its repeated component is singular at infinitely many torus points, impossible here. Thus
    det(sum t_i A_i) = l1(t)l2(t)l3(t) - t1 t2 t3/lambda
with independent l1,l2,l3, and all three triangle vertices in the torus. No rational splitting of the three l's is assumed.

## 2. Rank five chordal cone: the same triangle after one dual constraint

In the cone case write the six coordinates as (M,z), where M lies in a five-dimensional hyperplane W of Sym3 of Hankel type and z is the vertex coordinate. G=det M is independent of z. The defining linear equation of W is tr(A0 M)=0, with A0 nondegenerate (for the Hankel condition M13=M22 one may take A0 supported in positions 13,31,22). Each hi is nonzero at the cone vertex: otherwise its section of the singular cone is singular or reducible, instead of a smooth RNC4. Rescale each to write
    hi(M,z)=z+tr(A_i M).
Changes to the A_i by multiples of A0 are immaterial. The product scaling is absorbed by lambda.

At an outside singular node set t_i=1/hi. The z derivative gives sum_i t_i=0, and the M derivatives modulo the defining constraint of W give
    M^{-1}=sum t_i A_i+u A0
for a unique u. On the THREE-dimensional linear space of coordinates (t,u) with sum t=0 set
    D(t,u)=det(sum t_i A_i+u A0),
    B(t,u)=D(t,u)+t1 t2 t3/lambda.
As above D=-product/lambda. The u derivative of D is zero, because tr(A0 M)=0. For variations delta t with sum delta t=0,
    dD / D = sum delta t_i tr(A_i M)
            = sum delta t_i (1/t_i-z)
            = sum delta t_i / t_i.
These are exactly the constrained critical equations of B.

Conversely let B be singular in its projective plane at a point with all ti nonzero. Euler's identity gives B=0 and hence D nonzero. Put M=(sum t_i A_i+u A0)^(-1). The u derivative gives M in W, and the t derivatives show the three quantities 1/t_i-tr(A_i M) are equal; use their common value as z. The defining inverse equations recover a singular point of F with all hi nonzero. Thus the same bijection as in rank six holds, and the plane cubic B is again a triangle of three independent linear forms, with all vertices off the coordinate boundary. In this case the three coordinate lines t_i=0 are concurrent at [t=0,u=1], where D=det A0 nonzero; hence the new triangle avoids that point. This concurrency distinguishes the two ranks by actual geometry rather than the number of equations.

## 3. Reciprocal register and arithmetic scope

For the 20 nonisotropic Steiner triples in the PG(3,2) labels (after the S6 identification, the three internal duads of one 3-subset), the three outside nodes are exactly the internal duads of the complementary 3-subset. Thus the dual triangle identifies its three vertices with that complementary shore. In both ranks the triangle lines can also be marked intrinsically by their opposite vertices, so in a chosen determinant chart the Galois action on them is the action on the three actual outside nodes. Coordinate changes of the split determinant chart preserve the inverse-gradient equations; descent on a nonsplit Severi-Brauer model must still retain its scalar obstruction. The statement here is geometric, not an assertion that the two plane-triangle products are split over the marked triple field.

A possible next arithmetic route is to compare the triangles from both shores of the same unordered 3+3 partition (ten such partitions), or the norm forms given by the two triple factors of B. No implication from a single degree-three triangle to a rational point is claimed.

For a related rank obstruction in Hadamard's six-*internal*-hyperplane frame, suppose they have rank six, and write the nine cross-node coordinates along the nine coordinate edges e_i+t_ij f_j. Smooth contact means every four distinct nodes in a half-hyperplane are independent (they lie on an RNC4). Any 2x2 rectangle belongs to the half-hyperplane whose omitted row is the complementary internal duad. Its four coordinate vectors must be independent, forcing every 2x2 minor t_ij t_kl - t_il t_kj nonzero. Thus the multiplicative rank-one toy for these nine ratios is forbidden in the smooth branch, though the cross *covector* rank-five test is distinct. This uses the correct orientation: a nonzero evaluation of the internal-half coordinate is on the complementary duad, not on incidence itself.

## Three archive comparisons
- [Tournament trace/determinant quotient kernel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tournament-trace-determinant-quotient-kernel.md): logarithmic differentiation before losing the marked determinant; here Jacobi gives all three inverse coordinates rather than only a scalar trace.
- [Eight-plane cubic net and contact support](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hodge-eight-plane-cubic-net-and-contact-support.md): exclude support by keeping the actual cubic net, here the off-boundary singular scheme forces factorization of the dual net.
- [Affine boundary unibranch cubic chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3920-affine-plane-boundary-unibranch-depressed-cubic-chart-obstruction.md): branches and actual addresses cannot be exchanged for counts; here three distinct torus critical points exclude every nontriangle plane cubic, including nonreduced hidden branches.

No proof of global PR decision or rationality of the parent is made.
