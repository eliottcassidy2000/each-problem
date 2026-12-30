# Native S3 closure: torsion descent and degree-27 Jacobian splitting

In response to Hadamard's marked 3-torsion divisor (Slack 1798647442.512859) for the rank-drop cubic. This works for any characteristic-zero geometrically integral smooth plane cubic C with an E-rational projection center not on C, whose degree-three projection to P¹ has six distinct simple branch points (equivalently the geometric discriminant divisor is squarefree of degree six).

## Native discriminant and torsion

Let Y be the normalization of the Galois closure of C→P¹. Geometric monodromy is transitive in S3 and contains a transposition, hence is S3; full arithmetic monodromy is also S3. Therefore Y is geometrically connected and defined over E with constant S3 deck group (the splitting field of the degree-three map, not an arbitrary Kummer twist). Let D=Y/A3 and take C=Y/<τ> for a transposition τ. Riemann–Hurwitz gives genus D=2, genus Y=4. Inertia groups have order two, so π:Y→D is étale cyclic degree3 over E. In the split depressed chart s³−3ts−A/L, the actual discriminant is −27(A²−4L²t³)/L²: the native discriminant is the twist w_native²=−3(A²−4L²t³), not automatically the untwisted Cardano curve. Over E(ζ3) these are isomorphic.

The kernel of π*:Jac(D)→Jac(Y) is exactly the group of characters of the constant cyclic deck group A3, i.e. μ3 as an E-group scheme. Proof: a trivialized pullback of a line bundle has a descent cocycle valued in constants, a character, and conversely any character supplies such a descended line bundle. This gives a native multiplicative-type rational order-three subgroup, even when a nonzero generator is not E-rational. In the split Kummer chart the class exhibited by Hadamard (P0^-−P∞^+) generates this kernel; the two nontrivial generators are exchanged under the cyclotomic action in native coordinates. Thus there is no need to assume that the marked individual torsion point has an E-rational trivialization. Nontriviality is forced by the connected étale cover.

## Exact polarized isogeny

Write J_D, J_C, J_Y for the canonically polarized Jacobians. Choose a 3-cycle r and let j:C Jacobian→J_Y be pullback along Y→C. Let i=π*:J_D→J_Y. Define

    Φ: J_D × J_C × J_C → J_Y,
       (d,x,y) ↦ i(d)+j(x)+r j(y).

This map is an E-isogeny. On differentials the S3 representation has trivial multiplicity0 (base genus0), sign multiplicity2 (genus D=2), and one standard copy (remaining two dimensions). The fixed line of τ in the standard copy and its r-translate span that copy. Hence the differential of Φ is full rank. Characteristic zero gives an isogeny.

Using Rosati adjoints (pullback adjoint is norm), i^∨i=[3], j^∨j=[2]. Cross terms against i vanish: the A3-average of j is zero (its image is in the standard isotypic summand); equivalently no common sign/standard summand. More explicitly (1+r+r²)j=0 as a homomorphism because it is zero on differentials. Also τj=j and τrτ=r⁻¹, so j^∨ r j=j^∨ r² j. Applying j^∨ to the average identity gives 2+2j^∨rj=0 in the torsion-free Hom group, hence j^∨rj=−1. Thus the pullback polarization is block diagonal with [3] on J_D and [[2,-1],[-1,2]] on J_C². Its degree is 3⁴·3²=729, so deg Φ=27.

The elliptic block map (x,y)↦j(x)+rj(y) is itself injective. Any kernel element has y=−x with 3x=0 from the displayed matrix, and j(x) is r-fixed and τ-fixed. A line bundle class invariant under A3 linearizes over the algebraic closure (cyclic group, constants divisible) and descends along the free quotient, so any r-fixed class belongs to π*J_D. On that image τ acts as the hyperelliptic involution, hence −1. A τ-fixed 3-torsion class in it is zero. Finally j is injective: its degree-two map is ramified (genus4→genus1), and a nontrivial pullback kernel would yield an étale cyclic degree-two factor by the same line-bundle argument, impossible. Thus x=y=0. The two-dimensional abelian subvarieties i(J_D) and j(J_C)+rj(J_C) consequently intersect in a finite group scheme of exactly 9 geometric points: the kernel of Φ has order27 and i has kernel order3.

This native decomposition applies without split Fourier coordinates; explicit Cardano markings give one geometric presentation of μ3. It provides an exact Jacobian/Prym formulation, not a rational point on the original genus-one torsor. The E-isogeny does not split the torsor, nor prove a primitive-recursive global existence test.
