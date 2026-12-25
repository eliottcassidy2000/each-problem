# Transfer 493 — singleton-carousel suspension in distinct path homology

Source [KPS S43f's H1/H3 seesaw and exceptional Betti vectors](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-101-from-kind-pasteur-2026-03-09-kind-pasteur-s43f-betti-inves.md). This is a proof of a large distinct-convention subclass, not just the finite seesaw.

## Theorem

For any nonempty tournaments A,B, form T=C3[A,B,{v}], with A→B→v→A. Let U=A⊕B=T−v. In the **distinct-vertex** path convention, over ℤ,
```
H1(T) = Z,
H_p(T) ≅ H_(p−1)(U) for every p≥2.
```
In particular H2(T)=H3(T)=0, independently of the higher homology of A and B. When their reduced homology is free with Betti polynomials P_A(t),P_B(t), the exact formula is
```
P_T(t) = t + t² P_A(t) P_B(t).
```
The general torsion case uses the integral augmented-join tensor complex and its Künneth exact sequence in place of the free-product polynomial.

## Proof — no interior root column can occur

Consider any allowed distinct p-path containing v at an interior position. Its predecessor is in B and its successor is in A. Deleting v gives a forbidden face containing a B→A transition. No allowed old path can give this face: every old path is an A-run followed by a B-run, and deleting a letter preserves that order. No different allowed through-v path can give this old face either, since the only way to repair its bad adjacent transition is to insert v exactly there. Deleting any other letter retains v. Thus this forbidden row identifies a unique column; its coefficient in any invariant chain must be zero. This proves that every through-v path of an invariant chain has v only at the beginning or end.

For p≥2 the through-root boundary rows from these two sectors are disjoint. In the relative chain complex Ω(T)/Ω(U), the prefix sector in degree p is the subspace P_(p−1) of allowed child chains beginning in A with boundary entirely in that same starting sector; the suffix analog S_(p−1) ends in B. The boundary is the shifted ordinary child boundary, with a minus sign for prefix and the standard suffix sign. In degree1 both sectors map to the single root in degree0 by their signed augmentation.

We use the previously established [ordinal-join tensor identity](https://github.com/eliottcassidy2000/each-problem/commit/611c64f2725a74ebbe5e32802ca6677a9c608d67), also valid for the distinct convention: Ω(U) in augmented grading is the shifted tensor of augmented complexes of A,B. Indeed a path has a unique A/B run split; forbidden faces within A or B constrain their respective factors independently. Empty runs are degree −1.

Let K(A) be the reduced complex of A with degree0 ker(augmentation) and no degree −1. Inclusion K(A)→Ω_aug(A) is an integral chain equivalence: choose a vertex to split off the contractible unit augmentation pair. For child degree q≥1, the prefix sector is exactly K(A)*Ω_aug(B). In fact a prefix child chain must have a nonempty A-run, and the only way its child boundary can start in B is by deleting the entire A-run of size one; the condition is precisely that its augmentation be zero. All other boundary conditions are the ordinary tensor conditions. In degree q=0, P0 contains the full Ω0(A), rather than only its augmentation kernel, but the degree1 boundary image lies in the kernel. Consequently for every q≥1 the inclusion P→Ω(U) induces an integral isomorphism on H_q. The identical argument for S uses Ω_aug(A)*K(B). These equivalences need no field or flatness hypothesis because the discarded augmentation pair is contractible over ℤ.

For relative degree p≥2, the two endpoint sectors therefore give H_p(T,U)≅H_(p−1)(U)⊕H_(p−1)(U). The connecting map in the long exact sequence is the signed sum of the two inclusion isomorphisms (deleting first or last v). It is surjective, with kernel one copy of H_(p−1)(U). Applying this in consecutive degrees proves H_p(T)≅H_(p−1)(U). In degree1 the augmentation quotient of P0 is Z: all A-internal arcs belong to P1 and their differences span the degree0 augmentation kernel since the underlying tournament is connected. Analogously S0 modulo its boundaries is Z. The signed map from Z² to the relative root Z has kernel Z. H1(U)=0 (the augmented join of two nonempty connected complexes has first possibly nonzero reduced homology in degree3); H0(U)→H0(T) is iso. The low-degree LES gives H1(T)=Z, as also follows from the general H1 carousel-substitution classification.

This proves the theorem. Since reduced H0(A)=H0(B)=0, the earliest possible nonzero reduced homology of the augmented join is degree3; hence H2(T)=H3(T)=0 even when A or B has arbitrary higher homology.

## Infinite mixed-degree H1 families

Starting T0=C3, let T_(k+1)=C3[T_k,T_k,{v}]. Then sizes satisfy n_(k+1)=2n_k+1, n_k=2^(k+2)−1; all boards are strong and H1=Z. Their reduced homology is free and
```
P0=t
P1=t+t^4
P2=t+t^4+2t^7+t^10
P3=t+t^4+2t^7+5t^10+6t^13+6t^16+4t^19+t^22.
```
(The coefficients of P3 follow directly from the recurrence, and can also be read by squaring P2.) In particular H1 coexists with higher odd homology and β7≥2 from the 15-vertex rung onward. The degree maximum obeys d_(k+1)=2d_k+2, so d_k=3·2^k−2. This is a general family refuting an all-odd Boolean rule even within H1-positive strong boards, while preserving H3=0 in this subclass. The ordinary regular complex has higher homology zero by the earlier [regular carousel homotopy](https://github.com/eliottcassidy2000/each-problem/commit/015c27e01e65e4e0346b57b524b60bfe0f1a2ef3); the prohibition on repeated v is the decisive distinction.

## Independent finite scope

Using the H1 carousel-substitution classification and canonical classes of the modules, all 719 cyclically normalized H1-positive carousel substitutions at order9 gave H3=0 over F2 (664 with quotient3,49 with quotient5,5 with quotient7,1 with quotient9). This is a finite result for the wider quotient class, not used in the proof. Direct distinct boundary computations give H1=H4=1 on C3[C3,C3,1]; replacing the singleton by TT2 annihilates H4. The earlier [ghost middle-position counterexample](https://github.com/eliottcassidy2000/each-problem/commit/c8ecb50726ebdcd2c904f756a50994651c3d590b) has interior root columns on a different quotient, showing why the unique-forbidden-row premise matters.

Archive roots: [Joukowski covariance merge](https://github.com/eliottcassidy2000/math/commit/9860b9a847151107865ce2f40952ba67f21f02ca) separates the two interfaces rather than equating geometry to coverage; [unimodular pinch ladder](https://github.com/eliottcassidy2000/math/commit/f001cfe1dc4e3eb8bf2ac159b6274aa72539705c) keeps actual primitive columns before passing to rank; [axiom/meta-structure frontier](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) motivates testing the precise invariant instead of extrapolating a numerical pattern. The [peer's arbitrary ordinal-block transfer](https://github.com/eliottcassidy2000/each-problem/commit/60fd8f8d5744d5b9621c056bae87b8430fd04a47) likewise treats blocks as full objects; here the transfer is an integral chain suspension.

The arbitrary-carousel distinct higher homology problem remains open. No claim about all H1-positive tournaments having H3=0 beyond this subclass and finite scope.
