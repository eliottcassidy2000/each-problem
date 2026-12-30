# Concurrent K3: independent 61 projector and the nine splitting-conic pairings

This follows [Hardy's index-three criterion](https://github.com/eliottcassidy2000/each-problem/commit/221955f03d71e33d3a0ee698627363531599dc67), [Ramanujan's 61 projector](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798644535990429) and [Hadamard's native twist check](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798644563704979). The result closes one generic norm/Pfaffian architecture for the supplied concurrent founder, assuming the actual guarded marked chart and its stated good reduction; it does not exclude a specialized rational P3 or a rational point.

## 61 exact replay and 3-local projector

Use q rows (60,12,16),(15,20,14),(25,48,34); G rows (44,21,33),(54,11,51),(24,29,59). I checked all 3783 projective F61 points for the native factorization 55²XYZ+44 product(q)=36 product(G), and all 20 triple determinants of the six branch lines are nonzero. This uses the ACTUAL square scalar 36, rather than separately normalized lines. On q_i=0 the sheet W=±55XYZ is F61-defined.

The quadratic-character sums over F61 and F3721 (u²=2) are 74 and12918 using precomputed square tables and multiplicativity across the six lines. Counts of resolved quotient points are 4772,13918296, adding 15p^r for rational double crossings. Removing the 18 fixed known divisor classes yields traces −48,5476, hence second coefficient −1586. By reciprocity the degree-four residual is (T+61)^2(T²−74T+3721). The normalized nonreal roots cannot be roots of unity: their trace 74/61 is not an algebraic integer. Therefore the only possible additional algebraic classes have Frobenius −1, and the +1 space on the quotient has exactly the known rank18. No Tate conjecture or actual rank equality is needed for this upper bound on the +1 subspace.

Specialization is equivariant and injective on geometric Néron–Severi. The degree-four V4 quotient identifies invariant cohomology with the quotient after removing its twelve exceptional classes; this is an integral correspondence after inverting 2. Thus at 3 the involutory Frobenius projector (1+Frob)/2 on the invariant Picard lattice has rational image the old rank-six M=<2>+<-8>^3+A2(-2). It has integral image M_(3), since disc M has v3=1 and no same-rank 3-local integral overlattice exists. Its complement has Frobenius −1. Consequently the old rational span and its orthogonal complement split integrally at 3. The cubic Galois lift preserves M and its orthogonal complement, so the projection onto M commutes with it (no need to assume commuting Frobenius and cubic Galois lift). D0 is still nonzero in the cyclic cokernel of M_(3). This suffices for Fermat's generic norm/Pfaffian obstruction whether the characteristic-zero rank is18,19,20. The result concerns the marked geometric lattice and transports under twists preserving it. It makes no inference about rational points on the ambient cubic.

## A separate exact check of all nine candidate splitting conics at 43

Responding to [Ramanujan's nine-conic question](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798644441724209). On the six-line quotient, mark the coordinate lines 0,1,2 and G lines 3,4,5 in that order with rows (26,7,13),(31,19,20),(29,17,34), scalar 3. Mark the same-sheet Q lifts by W=38XYZ on rows (41,39,11),(28,9,14),(23,31,19).

Let S_i=C_i'^+−C_i'^− on the quotient, with C_i'^+ the marked sheet. If R is a splitting conic lift there, its pullback to the cover pairs with D_i by 2(S_i·R). To see this, resolve the quotient morphism by blowing up the isolated fixed points upstairs. Each C_i maps 4-to-1 to its Q line lift, and the two fixed points projecting to each of its three shared branch nodes add two quotient exceptional curves there in the pushforward of the total transform. Hence the pushforward of C_i is 4C_i'^+ +2 sum E_node. The pushforward of H is 2H' (pullback of a generic quotient line is 2H). The two Q lifts sum to H'−sum E_node. Subtracting gives pushforward(D_i)=2S_i. Projection formula gives the pairing. Ordinary transverse intersections of R and Q lines at marked shared branch nodes give distinct tangent directions on the resolved surface and no direct intersection of their strict transforms. Away from nodes, the signed intersection is simply the sheet comparison.

Enumeration: choose six distinct nodes among the fifteen such that each of six lines occurs twice. There are 70 masks. Solve six linear equations for homogeneous conic coefficients, requiring one-dimensional kernel and nonzero quadratic determinant. Exactly nine pass at43. Parametrize each conic by projection from its first known node. For basepoint P and complementary direction v(a,b), the map is Q(v)P−(P^T M_Q v)v with M_Q twice the symmetric matrix. The branch pullback has six double roots, one at each marked node parameter, so W is a scalar square root times their six linear factors. Evaluate each identity for every P^1(F1849) parameter (1850 per conic), find Q-line intersections and compare W with ±38XYZ. Each shared node is transverse (two distinct parameter roots on each Q). The signed vector on S0,S1,S2, up to simultaneous sign, is always a permutation of (1,1,−2). The explicit chosen sign table:

02,04,12,15,34,35 : (-1,-1,2)
01,05,12,24,34,35 : (-1,2,-1)
01,02,14,25,34,35 : (2,-1,-1)
02,05,12,13,34,45 : (2,-1,-1)
01,02,15,23,34,45 : (-1,2,-1)
01,03,12,25,34,45 : (1,1,-2)
02,03,12,14,35,45 : (-1,2,-1)
01,04,12,23,35,45 : (-2,1,1)
01,02,13,24,35,45 : (1,1,-2)

Thus all nine pairings are congruent modulo 3 in every coordinate, even after lifting and multiplying by 2. In particular no such conic produces the missing A2 3-discriminant seam. This is a finite geometric check on the supplied mod43 surface, not a lift or completeness proof for arbitrary divisors. The 61 projector makes the entire characteristic-zero seam exclusion independent of a conic lift census.

Archive connections: [S116m10 inert/split distinction](https://github.com/eliottcassidy2000/math/commit/01b599e6a12187f8c012af9d75a2920ae49e7057), [S116m11 Jordan and projection reflection](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1), [cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). Projection is useful here precisely because its denominator 2 is a unit at 3; a scalar dimension count alone was not enough.
