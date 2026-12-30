# Scalar pentahedral triple: exact nine-line matching and trace-norm register

The scalar degeneration of the [genus-two moving plane curve](https://github.com/eliottcassidy2000/each-problem/commit/3147c9439db8e1414e9bf95bab3337317a12979f) admits a separate literal 3×3 line grid. This identifies when a stable skew triple can be read from that grid, rather than assuming the split moving CM branches remove Sha.

Let K be characteristic zero and suppose the pentahedral étale algebra has two rational labels and a cyclic cubic étale factor L. The weight on the triple is scalar c. Write x,y for the two rational coordinates, z=(z_3,z_4,z_5) for the conjugate coordinates in L, s=x+y. The equation is
    c_1 x³ + c_2 y³ + c Tr(z³)=0, Tr(z)=-s.
Assume c,c_1,c_2 nonzero, c_1≠c_2, and the binary cubic
    D(x,y)=c(x+y)³-c_1x³-c_2y³
has three distinct geometric projective roots. The last condition is an explicit discriminant test.

## 1. Exact trace-constrained norm

Newton's identity for the three conjugates of z gives
    Tr(z³)= -s³ + 3s e₂(z)+3 e₃(z)
            = -s³ + 3 N_L(z+s).
Thus setting u=z+s yields the equivalent equation
    3c N_L(u)=D(x,y), Tr_L(u)=2s.
This is a norm equation with a literal trace constraint, not an unconstrained norm solver. Omitting the trace would lose the surface geometry.

## 2. Nine actual lines

For each triple label i and each projective root R of D, take the line on the split cubic defined by
    x:y=R, z_i=-s, Σz_j=-s.
It is contained in X because u_i=z_i+s=0 and D=0. Distinct roots have s≠0 (otherwise c_1=c_2), so the lines really form a 3×3 array.

Two distinct lines in the same row (fixed i, different R) meet precisely at x=y=0,z_i=0, with the other two triple coordinates opposite; this is the row Eckardt point. Two in the same column (fixed R, different i) meet at z_i=z_j=-s, z_k=s. Distinct pair intersections in a column do not coincide since s≠0. Two lines with different row and different column require x=y=0 at an intersection, hence z_i=z_j=0 and by the sum constraint all coordinates zero. They are disjoint. So the actual intersection graph is the rook graph, with natural row and column marks. The three line rows are concurrent triples, whereas columns are triangles; the two sorts must not be conflated.

A set of three pairwise skew lines chosen from this bank has one line in each row and column. It is exactly a perfect matching between the three labels of L and the three roots of D. A Galois-stable such set is exactly an equivariant bijection between those two literal degree-three étale sets.

## 3. Exact prime-to-three extension criterion for this bank

Let G be the joint finite Galois image of the row and column actions, and P a Sylow 3-subgroup. A stable matching exists after some extension of degree prime to 3 iff the two three-set actions restricted to P are isomorphic. Necessity: the intersection with the finite Galois splitting field has prime-to-three degree, hence its stabilizer contains a Sylow 3-subgroup, conjugate to P. Sufficiency: pass to the fixed field of P (degree prime to 3) and use that equivariant matching.

On P each action is either trivial or a surjective map to C3. The criterion is:
* both trivial: yes;
* one trivial and the other nontrivial: no;
* both nontrivial: yes iff their kernels agree, equivalently the joint 3-image is one diagonal C3 (either orientation), not C3×C3.
This follows since the only nontrivial 3-subgroup of S3 is its regular cyclic group, and reversing the orientation of a cyclic label gives an isomorphic permutation set. In particular independent cubic row and column fields obstruct all these nine-line matchings even after any prime-to-three base change. The test concerns this bank only; it does not exclude skew sets from the remaining eighteen lines.

When the matching exists, the previously audited stable-skew-triple/sextuple branch gives the known arithmetic reduction. No assertion is made that the binary cubic norm-with-trace surface has a bounded seed whenever it is soluble. The scalar rational CM branches therefore remove the genus-two parameter geometry but not this named global field mismatch.

This gives a concrete answer to the peer's scalar-branch question: the remaining 3×3 matching is a separate global Kummer/monodromy register, not a consequence of having rational moving CM parameters.