# Exact Platonic Dehn-angle independence and cancellation cone

S77's hilbert3_lie_bridge.py (actual source read in full) flags the cube as Dehn-zero, but its numerical tolerance and claim that the appearance of sqrt(5) proves angle irrationality are not proofs. Its printed dodecahedron comment arctan(2) also uses the supplementary acute angle. Here is a stronger exact result for arbitrary finite disjoint unions of scaled regular Platonic solids.

Let θ_T,θ_O,θ_D,θ_I be internal dihedral angles of regular tetrahedron, octahedron, dodecahedron, icosahedron. Then θ_O=π−θ_T, while
 z_T=exp(iθ_T)=(1+2i sqrt(2))/3,
 z_D=exp(iθ_D)=(-1+2i)/sqrt(5),
 z_I=exp(iθ_I)=(-sqrt(5)+2i)/3.
These identities follow from the exact internal dihedral cosines 1/3, −1/3, −1/sqrt(5), −sqrt(5)/3 and positive sine.

## Independence modulo rational angles

The three classes of θ_T/π, θ_D/π, θ_I/π in R/Q are linearly independent over Q. Suppose an integer power product z_T^a z_D^b z_I^c=1 (any rational relation modulo π gives such a relation after multiplying denominators and, if needed, doubling). In Q(i,sqrt(2),sqrt(5)), the automorphism flipping sqrt(2) alone sends z_T to z_T^(-1) and fixes the others. Divide the transformed relation by the original: z_T^(2a)=1. But z_T is not a root of unity, since 2cos θ_T=2/3 is not an algebraic integer (a root of unity and its inverse would have algebraic-integer sum). Thus a=0.

Next flip sqrt(5) alone. It sends z_D to −z_D and z_I to −z_I^(-1). Dividing yields z_I^(2c)=(-1)^(b+c). The sum z_I+z_I^(-1)=−2sqrt(5)/3 has quadratic norm −20/9, not an integer, so z_I is not a root of unity and c=0. Finally z_D has sum with its inverse −2/sqrt(5), norm −4/5, not an integer. Hence b=0.

This proves the exact three-dimensional rational angle space and rules out hidden relations among the two sqrt(5) dihedral angles. It is not an assertion of algebraic independence of transcendental constants.

## Entire Dehn cancellation cone

Use the Dehn tensor D(P)=sum_edges l_e ⊗ [θ_e/π] in R⊗_Q(R/Q). Write L_T,L_O,L_D,L_I for total edge lengths of each named solid type in a finite union; e.g. for common edge parameters t,o,d,i these are sums of 6t,12o,30d,30i. Cubes have zero angle class. As θ_O/π=1−θ_T/π, the total tensor is

 D = (L_T−L_O)⊗[θ_T/π] + L_D⊗[θ_D/π] + L_I⊗[θ_I/π].

By rational linear independence of these three angle classes, the tensor vanishes iff L_T=L_O, L_D=L_I=0. For actual unions with positive edge lengths, no dodecahedra or icosahedra can occur in a Dehn-zero combination, and tetrahedral total edge length must balance octahedral total edge length. For signed formal differences the same three linear functionals characterize equality. The cube is a free zero-Dehn direction. This proves exactly the cancellation rule; equal-volume scissors congruence requires the usual additional volume match (Sydler), and no tiling without cuts is claimed.

This is a genuine structural obstruction replacing the numerical (2,3,5) analogies in the source https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb . The archived Euler-sign claim is independently false by transfer 637; there is no general tournament scissors equivalence inferred from this tensor.
