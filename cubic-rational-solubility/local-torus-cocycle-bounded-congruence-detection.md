# Fixed congruence depth detects local torus torsor classes

This strengthens the [smooth-cubic primitive-recursive local test](https://github.com/eliottcassidy2000/each-problem/commit/c86032a2721c53dc634a36f682177e9f2a36b8dc) toward the nonproper universal torsor criterion in [Astra's §1](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The following is a local arithmetic lemma; it does not by itself bound the number of base-point charts or solve arbitrary rational cubic solubility.

## The bounded detection lemma

Let E/K be a finite Galois extension of p-adic fields, G its group, d=|G|, v_E normalized integral valuation and e=v_E(p). Let N be the integral cocharacter lattice of a K-torus split over E. Put U^a=1+pi^a O_E, choose any integer a>e/(p-1), and set b=a+v_E(d). For M=N tensor E^×, reduction induces an injection

    H^1(G,M) -> H^1(G,N tensor (E^×/U^b)).                (1)

Consequently the class of any given torus-valued Galois cocycle can be tested using just valuations and the finite unit ring O_E/pi^b. No search through unbounded p-adic coordinates is necessary.

Proof: the d-th power map U^a -> U^b is a group isomorphism, for example by the p-adic log isomorphism U^a ≅ pi^a O_E and multiplication by d; equivalently it is the unique deep root given by the strong Hensel inverse on these principal units. Its inverse is G-equivariant. Since N is free the same holds on the tensor groups, irrespective of the integral G-action.

For a cocycle whose reduction is a coboundary, lift a cobounding element of the quotient to M, then multiply by its coboundary inverse. The resulting cocycle z is valued in N tensor U^b. Let y_g be its unique d-th root in N tensor U^a. By equivariance and uniqueness, y is itself a cocycle. In multiplicative notation write P=product_{h in G} y_h. For each g,

    g(P) = product_h (y_(gh)/y_g) = P/y_g^d = P/z_g.

Thus z_g=g(P^-1)/P^-1, a coboundary in M. This proves (1) by a finite averaging argument. No uniform Shafarevich bound or global duality is used.

One can choose the simple integer a=e+1, so b=e+1+v_E(d). For residue characteristic p and fixed splitting degree d, e<=d*[K:Q_p] and v_E(d)<=e floor(log_p d); in the cubic surface base case K=Q_p, this is completely bounded from d and p. There is no optimized claim about the depth a or necessity.

## Finite presentation rather than infinite p-adic search

Choosing a uniformizer gives an abelian-group decomposition E^×/U^b ≅ Z ⊕ (O_E/pi^b)^×. The G-action includes the unit class of g(pi)/pi, so retain that mark rather than discarding the valuation-to-unit cross term. One can present the finite unit group by enumerating its finite multiplication table and using generators for each element and relations [uv]=[u]+[v]. Together with the uniformizer this gives an explicit finitely presented abelian group with G-action.

For a given cocycle in that presentation, the question whether there is a cobounding element is a finite system of integral linear equations modulo the stated relations (equations for each g in G). Smith/Hermite normal form, or bounded determinant-based integer linear algebra, solves it. With explicit arithmetic descriptions of E, uniformizer, residue ring, G transport, lattice N and cocycle residues, all these steps have primitive-recursive bounds in their finite input sizes. This is a conditional algorithmic statement about finite presentations, not a claim that the paper's whole global torsor construction has been bounded.

## Application and remaining bridge

For a local point x on the proper cubic surface, evaluating the universal torsor gives one class in H^1(K,T)=H^1(G,T(E)) (Hilbert 90 for the split torus over E). The lemma provides an exact bounded observer for that class once its cocycle is computed. In particular two points whose evaluated cocycles have the same marked valuations and residue units modulo U^b yield the same local class. Therefore it suffices to cover the base by finitely many testable residue charts on which evaluation can be computed to this precision. The previous gradient certificate handles smooth projective base-point existence, but one still needs effective chart equations and a uniform bound on denominators/valuation ranges to ensure every actual point is represented. This removes the *fiber* unboundedness, not yet the *base* uniformity problem.

The proof is intentionally compatible with finite arithmetization: the final cocycle averaging needs only d products; a primitive-recursive Hensel lift sequence represents deep roots. We have not supplied a full IΣ_1 formalization of p-adic extensions or the universal torsor construction.
