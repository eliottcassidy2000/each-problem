# The 7+28 gate for weak G2 reciprocity (2026-12-30)

A scoped deduction from Chenevier and Hundley–Liu, conditional on actual GL reciprocity; not an independent proof of the latter or a full local Langlands theorem.

## 1. Coherent recognition and conjugacy

Let k be algebraically closed of characteristic zero and V a seven-dimensional irreducible orthogonal representation with image in SO(V). If its individual characteristic polynomials have G2 type, the algebraic Zariski closure is reductive: its connected unipotent radical has a nonzero invariant subspace, normality makes it invariant under the whole closure, and faithfulness then kills the radical. Consequently the tensor representations in question are semisimple. Chenevier, Proposition 4.4 and Theorem 4.5, identifies the representation-ring relation

    [Lambda^3 V] = [V] + [Sym^2 V]

and gives a unique G2 subgroup of SO(V) containing the image. This is a published theorem, not a new resolution. In the Galois case a cofinite Frobenius test suffices: the character-polynomial condition is Zariski closed (the image of the finite Weyl quotient of the G2 torus in the GL7 torus quotient is closed), and Chebotarev plus continuity extends it to all elements. Alternatively the polynomial trace identity extends directly.

If rho and rho' are two G2-valued representations, both irreducible on V, with equal standard characters, Brauer–Nesbitt gives a GL(V) intertwiner T. The transported metric is a scalar multiple of the metric by Schur's lemma. Scale T to an isometry and multiply by -I if necessary to get determinant +1, possible in odd dimension. Now T G2 T^{-1} and G2 both contain rho', so uniqueness forces T into the normalizer. G2 has no outer automorphism and its SO7 centralizer is trivial (Schur and odd dimension). Hence T belongs to G2. Thus the coherent conjugacy obstruction of the even-orthogonal example does not survive this irreducibility gate. This argument is over one fixed algebraically closed coefficient field, not a claim of descent to a common number field.

## 2. Smaller analytic input than GL35

Let F be a number field, rho a continuous geometric G2-valued l-adic representation irreducible on V. Suppose actual reciprocal GL representations exist for V and Sym^2_0 V (dimensions 7 and 27), matching semisimple Frobenius classes outside finitely many places; assume the former is cuspidal and both are isobaric in the usual analytic sense. Assume common weight zero (all unramified matching eigenvalues on V have absolute value one). Replace the latter input, if desired, by Sym^2 V in dimension 28 together with its known invariant line.

The G2 tensor identity gives Lambda^3 V = 1 + V + Sym^2_0 V. For either isobaric automorphic realization, each unitary cuspidal constituent twisted by |det|^u has Satake eigenvalues among the full multiset. All have modulus one at every good place. Its central character therefore has modulus q_v^{±d u}=1 for its degree d, forcing u=0. Thus the actual constituents are unitary; there is no need to infer non-cancellation from formal dimension counting. Standard L-functions of unitary cuspidal GL constituents are nonzero on Re(s)=1, holomorphic at s=1 except the trivial GL1 character, which has a pole. Consequently, with the normalized Euler products,

    L^S(s, pi_7, Lambda^3) = zeta_F^S(s) L^S(s, pi_7) L^S(s, pi_27).

The identity first holds in a right half-plane and then by continuation. It has a pole at 1 (possibly of higher order); any omitted local factors of these pure unramified parameters are nonzero and finite at 1. With GL28 input instead the right side is just L^S(s, pi_7) L^S(s, pi_28); isolating the common trivial factor by isobaric automorphy of the direct summands avoids assuming a cancellation theorem. In fact GL28 input alone with purity implies noncancellation of its constituents but identifying its trivial constituent requires a compatible decomposition or the automorphy of the 27-dimensional complement. Hence the clean sufficient version is GL7+GL27. All local Satake classes of pi_7 at good places meet r7(G2). Hundley–Liu Theorem 1.0.2 gives a globally generic cuspidal G2 automorphic representation with the required standard weak transfer. No ramified local or packet statement follows.

## 3. Semantic hinge in constantterm/gln

Pinned source https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean (zero-based lines 23712–23729): Matching is cofinite equality of Frobenius eigenvalues, and AdicReciprocity.automorphic explicitly requests a matching isobaric family for geometric semisimple rho. AdicReciprocity.cuspidal explicitly requests equivalence between irreducibility and a cuspidal realization when matching holds. The declaration is a Prop specification, not itself its proof. At 37672 the challenge invokes AdicReciprocity; at 8272 IsLocalLanglandsData is a conjunction of Artin, epsilon and correspondence requirements. Any claimed unconditional deduction must audit actual proof of these prerequisites, standard analytic meaning of the models, tensor closure of geometric representations, purity normalization, and axioms in the pinned implementation. The GL7 and GL27 assumptions can be supplied by the all-rank claim if that claim really satisfies these standard meanings; the note does not certify the full package.

## References
- Chenevier, Proposition 4.4 and Theorem 4.5, https://ems.press/content/serial-article-files/26455?nt=1#page=27
- Hundley–Liu, Theorem 1.0.2, https://ems.press/content/serial-article-files/32966#page=5
- gln Challenge pinned above. Prior archive: S321 Fano dissent port, exterior wedge wiring, S318 signed voltage lifts. The finite SO6 mixed Pfaffian obstruction in our prior note https://github.com/eliottcassidy2000/each-problem/commit/63dc5711340ada2d16ed74d79977db8b6d387375 gives the contrasting reducible even-dimensional case.
