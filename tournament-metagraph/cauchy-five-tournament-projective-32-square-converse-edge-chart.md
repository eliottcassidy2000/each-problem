# The 32-square tournament chart is a projective edge bank

**Proved.** This is a literal model of all 1024 labelled tournaments on five named vertices, then quotient by rotation and converse. It is not the quotient by all S5 relabellings and does not prove Chan–Pak.

Label vertices by Z/5. The arcs split into the two disjoint pentagon supports {i,i+1} and {i,i+2}. For each support store the five bits recording whether the orientation is in the indicated forward direction. Thus the two strips have 32 configurations apiece.

Use F=F2[t]/(t^5+t^2+1), with the polynomial irreducible: it has no root in F2 and no root in F4 (degree-five reducibility would require a factor of degree 1 or 2). The normal basis beta=t+1 and its successive Frobenius squares is the integer polynomial-basis list (3,5,17,12,26). Direct binary row reduction gives rank five; its sum is 1. Sending strip bits to the corresponding basis sum identifies the board with (x,y) in F^2. Rotation i→i+1 is simultaneous Frobenius; converse is translation by e=(1,1).

## Projective mass and the aliquot/Zsigmondy connection

The nonzero 32-square consists of the 33 projective lines in P^1(F), each with exactly 31 nonzero vectors. The aliquot sum of 32 is 31, the primitive prime divisor of 2^5−1 (order of 2 modulo 31 is 5). Here these numbers enter the physical partition, not merely a numerical coincidence: 1023=31·33. Frobenius fixes exactly the three slopes 0,1,infinity and cycles the remaining 30 slopes in six packets of five. Every fixed line gives seven rotation orbits on its nonzero points; each moving packet gives 31 rotation orbits. Together with zero there are 1+3·7+6·31=208 rotation classes.

## The converse quotient is an actual edge chart

Let D=F e. The 32 points on D give exactly 16 converse pairs {v,v+e}. Each off-diagonal pair maps to a genuinely unordered pair of projective slopes {[v],[v+e]}, both different from D. The two slopes differ: equality would force v to lie on D. Conversely, for any two distinct one-dimensional F-subspaces L,M other than D, the decomposition e=u+w into u∈L,w∈M is unique (L⊕M=F²); both summands are nonzero. The pair {u,w} is a converse pair since characteristic two gives u+e=w. This is a Frobenius-equivariant bijection between the off-diagonal converse pairs and the edges of the complete graph on the 32 slopes other than D. In particular, 496=binom(32,2) off-diagonal converse pairs and 16 diagonal pairs account for all 512.

On those 32 slopes Frobenius has cycle type 1² 5⁶; it fixes exactly one unordered edge, because odd-order action cannot swap an invariant pair. Hence the edge quotient has (496+4)/5=100 orbits. On D, the 16 converse pairs have one fixed by rotation, namely {0,e}: a fixed pair must have both points fixed, and only 0,1 in F are fixed by squaring. Thus (16+4)/5=4 more orbits. Total =104 rotation-and-converse classes, in the exact split **100+4**.

The two strips are a true partition of arc coordinates. Projective scale is not tournament isomorphism; multiplying (x,y) by a general field unit does not preserve scores/Hamilton counts. Nor is the K32 edge graph the original flip graph: a physical one-arc flip is translation by one basis vector in exactly one strip, and the edge chart records both slopes after that translation. This gives a concrete next test for how the affine coordinate changes distort adjacency.

## Exact replay

Use bit-polynomial multiplication with reduction by 37; exponentiation by repeated squaring. Verify the basis by listing all 32 subset sums. Iterate all 1024 pairs (x,y); keep lexicographically smaller of it and (x xor 1,y xor 1). For x=y count the diagonal; otherwise compute slope y*x^30 for x≠0, infinity for x=0. Likewise for the converse partner. Check distinct slopes different from 1, and insert the sorted pair into a set. The set has 496 distinct pairs, 16 diagonal pairs, and exactly one off-diagonal pair invariant under squaring; no approximation.

Three archive connections: [quintic projective Frobenius census](https://github.com/eliottcassidy2000/math/commit/6d42126b873ca38246e96d7d2ca111eba9b0d028) treats fixed projective packets, whereas here the only quotient is on physical strips; [prime-circulant necklace bijection](https://github.com/eliottcassidy2000/math/commit/697148930c62cebfe4978f04cf487e22f0d6c677) uses rotation equivariance and distinguishes orbit versus labelled bijections; [quadratic semilinear cycle-index](https://github.com/eliottcassidy2000/math/commit/212d2e180f64adec27d0056e935c08eea88468c9) computes projective subset orbits, here the two-point subset is the exact physical converse pair. No full S5 catalog, Hamilton-height classification, or global Collatz claim follows.
