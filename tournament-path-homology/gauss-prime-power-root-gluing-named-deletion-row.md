# Prime-power integral root-ring gluing and a named deletion row

**Proved general algebraic reconstruction statements.** Apply to the repeated-root forbidden constraints in the user's [root split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), provided the rooted constraint kernels have free integral bases, as in the anti-aligned boards' group-ring reductions. This is not an all-order rank-one theorem for anti-aligned shores.

## A. Exact prime-power seam, not character-by-character averaging

Write R_e=Z[x]/(x^(p^e)-1), A=R_(e-1), C=Z[x]/(Φ_(p^e)(x)), S=F_p[x]/(x^(p^(e-1))-1).

Set f=x^(p^(e-1))-1, g=Φ_(p^e)=1+x^(p^(e-1))+...+x^((p-1)p^(e-1)). Their product is x^(p^e)-1. They are coprime over Q; because both are monic, (f)∩(g)=(fg) in Z[x] (divide by the monic polynomials integrally). Modulo f, g=p, so Z[x]/(f,g)=S. The standard ideal pullback gives the exact sequence of abelian groups

    0 → R_e → A ⊕ C → S → 0,
    u → (u mod f,u mod g),   (a,c) → a mod S - c mod S.

It is a ring pullback in the first two terms. Thus a free finite root-ring chain complex P over R_e, whose first-face transport entries are signed monomials in x, has a short exact sequence of chain complexes

    0 → P → P_A ⊕ P_C → P_S → 0.

The complete integral degree-three group is reconstructed by the exact extension

    0 → coker[H₄(P_A)⊕H₄(P_C) → H₄(P_S)]
      → H₃(P)
      → ker[H₃(P_A)⊕H₃(P_C) → H₃(P_S)] → 0.

This follows directly from the long exact homology sequence; it does not assert an automatic splitting. To compute the extension, retain chain representatives, not only ranks: lift a mod-S 4-cycle to the two component coordinates, take the boundary of the lift, and use the unique lift into P. This is precisely the connecting homomorphism. Alternatively compute directly on pairs of matched chain coordinates and quotient their matched boundaries; that pullback complex is canonically P. Recursing A gives the whole p-power ladder. At e=1 the seam is F_p; at e=2 it is F_p[C_p], not just one scalar F_p. Over characteristic p it remembers the nilpotent x−1 with length p^(e−1). All integral information is retained by the seam, whereas independent character ranks discard it.

This answers a reconstruction aspect of the signed root-ring matrix. No claim that the resulting matrix is smallest; the direct monomial-unit eliminations by the other agents obtain much smaller specific presentations. At m=5 the explicit [norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff) already exhibits the danger of integral averaging. For the reported rank-one complexes d₁=x−1,d₂=N,d₃=x−1,d₄=0, the top group is ker(x−1)=Z N; specialization x=1 sends N to m, not to a primitive scalar. The pullback retains that norm factor.

## B. Individual deletion inclusion from ONE common primitive read

Let T be a parent with H₃(T;Z)=Z, proved by an exact integral chain reduction. Let A_3(T) be the free group on allowed regular 3-paths (nonconsecutive repeats allowed as in the current protocol). Write F₃ for the forbidden part of the raw 3-boundary. Then Ω₃=ker F₃ is a saturated subgroup of A₃, hence a direct summand over Z; no extra hypothesis on the rank of F₃ is required for this integral splitting. The parent primitive homology read λ:Z₃→Z is onto and kills B₃. It also extends to A₃ because Z₃=ker(raw D₃) is saturated. Fix any such integer row l on A₃. One can obtain it by recording parent column operations, or by extending a basis of the saturated cycle lattice.

For any vertex deletion set E, let C_E be the columns in A₃(T) whose vertex words avoid E. Take D_E to be raw full D₃ restricted to these columns, retaining even the forbidden boundary rows. Its integer kernel is exactly the child's 3-cycle lattice embedded in the parent. Hence

    image[H₃(T-E;Z) → H₃(T;Z)] = l_E(ker_Z D_E) ⊂ Z.

No symmetry of T-E is needed. We use the SAME parent row for every named card. Different extensions of λ only differ on noncycles and give the same image. This is an exact inclusion detector, not an assertion that the entire child homology is known.

**One row determinant formula.** Let r=rank_Q D_E, and let Δ_j(M) be the gcd of all j×j minors, Δ_0=1. Append the single common row to form M_E=[D_E;l_E]. If rank_Q M_E=r, the image is zero. Otherwise the image is g_E Z with

    g_E = Δ_(r+1)(M_E) / Δ_r(D_E).

Proof: apply unimodular row/column operations to D_E taking it to Smith diagonal diag(d₁,...,d_r,0,...); apply identical column operations to l_E and extend the row operations by identity on that bottom row. The integer kernel is spanned by the last n−r coordinate vectors. The gcd of the last n−r row entries is exactly the image index. Every nonzero (r+1)-minor of the stack uses the r diagonal rows and appended row, with the r pivot columns plus one free column. Its absolute value is d₁...d_r times the corresponding last row entry. This proves the formula, including nonprimitive images. If the denominator is rank zero use Δ_0=1.

In particular, whenever the full raw child boundary has saturated image, all its rank pivots d_i are one and the index is just the top determinantal divisor of this one-row augmented matrix. The Möbius-band-style index-two inclusion can be distinguished from a primitive map, unlike a rank comparison in characteristic zero. Reduction modulo p of the resulting integral image is zero iff p divides g_E; this does NOT in general replace the direct field calculation if new mod-p cycles not lifting to integral cycles arise.

**Group-ring implementation.** For shore rotation R=Z[C_m], keep the parent projection P₃:A₃→compressed degree 3 at the level of a chosen integral splitting. In the one-generator presentation with d₃=x−1, the image of every parent cycle is kN. Reading the coefficient at x^0 gives k, so l can be obtained by a single coefficient extraction after the parent projection (not augmentation, which reads mk). For the reported two-generator m=13 presentation, write a cycle as kN⊕r; the read is 2k+aug(r). Thus the corresponding row is twice the identity coefficient of the first projected coordinate plus the augmentation of the second. These formulas use the peer's reported exact reductions as input, not a new verification of their all-m generality.

For **individual** deletion retain the physical path-support mask before applying the parent row. Do not simply quotient by rotation or delete a whole normalized orbit. In an orbit column with path P rooted at phase 0, deleting vertex a_j removes exactly those phases x^i for which x^iP contains a_j. These are known from the vertex word and its shore labels. The deleted-card kernel can be computed from the restricted physical raw boundary columns and the one extracted parent row. Equivalently impose zero on the specified forbidden phase coordinates in the uncompressed chain model. Parent cancellation need not preserve a named deletion subcomplex, so the row mask, or the full corresponding relative mapping cone, cannot be omitted. One common signed parent read suffices to recover the entire integral map image into rank-one H₃, even when the child's H₃ has larger rank or torsion.

## C. Connections and scope

- [Root-block constraints](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb): exact literal first-vertex split.
- [Four raw boundary ranks and card separation](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece): the present determinant ratio prices the integral image index using one extra row after a primitive parent detector is known.
- [Signed 23/89 clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): modular address does not license forgetting a whole phase.
- [Conductor-energy split](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd): direct sum of field modes versus an actual integral glue. The common p-primary seam here is an exact ring-level constraint.
- [Mixed prime-power group-ring top band](https://github.com/eliottcassidy2000/each-problem/commit/e07419083fc7fd03172ed8841e0d7b88454eb049): the nilpotent augmentation seam is retained instead of divided averaging.

Neither the pullback nor the one-row test proves an all-order deletion law; they are faithful reduction tools. The parent H₃=Z premise must be separately established for each family/size before the one-row test detects the entire parent image.
