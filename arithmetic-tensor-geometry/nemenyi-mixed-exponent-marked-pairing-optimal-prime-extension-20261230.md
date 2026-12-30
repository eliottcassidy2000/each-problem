# Minimal perfect alternating extension for arbitrary mixed-exponent finite groups

30 December 2026. The previous [homocyclic marked pairing embedding](https://github.com/eliottcassidy2000/each-problem/commit/ed9f87e594e76b4d67f2fb388b19bbc1ae4b62dd) extends without a common exponent hypothesis. Compare the separate direct-summand minimum in [marked polarization repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/0bedafa18ff32e52cacb8c9597ecbab84b73648d).

**Theorem.** For any finite abelian A with an alternating biadditive form b:A×A→Q/Z (including the prime 2), put R=rad(b). The minimum index [B:A] over all injective pairing-preserving embeddings into finite abelian groups B with perfect alternating pairing is exactly |R|. The construction is bounded, uses one cyclic index-p extension per prime factor of |R| with multiplicity, and preserves every named original pairing. There is no direct-summand or common-exponent requirement.

## Lower bound

For a perfect B the map B→A^*=Hom(A,Q/Z) is surjective: every character of A extends to B. Its kernel is A^⊥. Hence [B:A]=|A^⊥|≥|A∩A^⊥|=|R|. Equality holds exactly when A^⊥=R, i.e. A is coisotropic.

## Prime-index repair (mixed exponent)

If R≠0 choose any prime p dividing |R|. Choose a nonzero character ρ:R→(1/p)Z/Z, and extend it to χ:A→Q/Z. Character extension for finite abelian groups follows by adjoining one element at a time and choosing a root in Q/Z. The image of A→A^*, a↦b(a,−), equals Ann(R): it is contained there and both groups have size |A|/|R|. Since pχ vanishes on R, choose a₀∈A with b(a₀,−)=pχ. Inserting a₀ gives pχ(a₀)=b(a₀,a₀)=0. The values of χ on R are exactly (1/p)Z/Z, so shifting a₀ by a suitable r∈R makes χ(a₀)=0 without changing b(a₀,−).

Adjoin one element x with relation px=a₀, i.e. B=(A⊕Z)/⟨(−a₀,p)⟩. The original A injects, and B/A≅Z/p. Define
b_B(a+i x,c+j x)=b(a,c)+iχ(c)−jχ(a).
This is alternating on A⊕Z. The relation pairs to −b(a₀,c)+pχ(c)=0 against A, and to χ(a₀)=0 against x, hence the form descends. An element a+jx with j≠0 mod p cannot be radical: its pairing with a suitable r∈R is jρ(r)≠0. Therefore rad(b_B)=R∩kerρ, exactly of order |R|/p. This proof applies literally at p=2; alternation is imposed before quotienting.

Iterate until the radical is trivial. Multiplying the successive indices gives |R| and the lower bound gives optimality. The intermediate radical is always a subgroup of the original R. At equality, reducing by R recovers A/R with its induced perfect pairing from R^⊥/R.

## Algorithmic bound and examples

The group table never exceeds |A||R|≤|A|². At each step enumerate p, characters R→Z/p, characters A→Z/|A| using their finite tables, then a₀ and its adjustment by R, all with bounded loops; the current group order replaces |A| in later iterations. Finite table enumeration and the number of iterations ≤log₂|R| give a primitive-recursive compiler in input group table size. The actual finite abelian group and its new pairing, not merely their sizes, are output.

Example A=Z/2⊕Z/4 with b(e,f)=1/2. R=⟨2f⟩. Take χ(e)=0, χ(f)=1/4; a₀=e. Then χ(a₀)=0 and the extension 2x=e gives B=⟨x,f⟩≅(Z/4)², pairing b_B(x,f)=1/4, index 2, exactly the radical order. Uniform exponent was not necessary. For homocyclic (Z/9)² with pairing 1/3, the result recovers minimum index 9 instead of the split-repair index 81.

## Scope

This is an abstract finite-group construction with literal pairing, not a realization as a Tate–Shafarevich group of an elliptic curve or a principally polarized abelian variety. It does not prove finiteness of Sha, rational solubility of a cubic, or the primitive-recursive bound for geometric descent. It does give an exact bounded repair for a supplied finite obstruction pairing, including mixed exponents and even torsion.

Archive mechanisms: [marked diagonal repair flag](https://github.com/eliottcassidy2000/math/commit/e45524cef202e15976d434365104f96dd7483cc5) keeps arbitrary basis marks; [linked versus separate overlap](https://github.com/eliottcassidy2000/math/commit/b6d53120c83e1f7f53a43bb85e5c206e6a77a03a) separates actual shared labels from independent counts; [eight-sector gluing](https://github.com/eliottcassidy2000/math/blob/db625087a014746f8efd5ec39414ed6b093d80f3/research/gilbreath_physical_eight_sector_linear_gluing_defect_20261214.md) illustrates why direct eigensplitting may demand a larger lattice than allowing a linked extension.
