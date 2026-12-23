# S226: the four-context observer is integrally universal

Source [S226 graft determinant/observation proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/graft/PROOF.md). The archive gives a four-read rational basis via empty, J, JJ, and directed-edge graft L. We strengthen this to an exact integer module theorem for arbitrary finite sequences of nonempty rooted grafts.

In x=(D,E,U,d) coordinates the four rows are

    W = [[1,0,0,0],[1,-1,1,0],[1,0,2,0],[1,-1,3,-2]].

**Theorem.** The Z-span of ALL scalar context rows (arbitrary depth and arbitrary nonempty rooted tournament gadgets) is precisely R={(a,b,c,d): b+c and d are even}. Thus the four archived reads are a basis over the integers as well as over Q. Adding more grafts cannot improve any modular linear observation. Smith(W)=(1,1,2,2). In particular, equality mod m of these four reads is equivalent to equality mod m of every scalar graft read. For odd m that means equality of the entire state mod m; for even m the two possible half-modulus coordinates remain hidden on the ambient integer lattice.

Proof: the displayed rows belong to R and their determinant is 4, equal to the index of R, so they span it. Mod2 R is spanned by e_D and e_E+e_U. Consider any nonsingleton graft K using the archive's statistics H,Q,s,e,alpha,delta,T,q,b. H,q are odd by Rédei; Q,b are even because exchanging two ordered path bins is a fixed-point-free involution on a nonempty vertex set. Also alpha≡e and delta≡s mod2: for a rooted state U≡E follows from the odd scalar of its J graft, D-E+U, and applying converse gives the dual. Hence e_D K ≡(1,1,1,0), while (e_E+e_U)K ≡(0,s,s,0) mod2. Both are in R. For the singleton J, inspect its four rows directly: e_D J=(1,-1,1,0), (e_E+e_U)J=(2,-1,1,0). Thus R K⊆R for every allowed gadget. Induction on context length gives every observation row in R, and the four physical contexts yield the reverse inclusion.

The four rows also give explicit congruence conditions on state differences: D=0, E−U=0, 2U=0, 2(U−d)=0 mod m. No rational division modulo a nonunit is allowed. This explains why the S225 repeated-single-gadget clock has a larger loss than the full context menu.

**Physical affine refinement.** Differences of actual states generate exactly L0={D,d even; U−E even}, index8. Indeed subtract the singleton state from the S225 physical edge, triangle and transitive triangle states, and from the order-four state (5,2,6,3) with rows [2,8,3,5], verified by path and split enumeration. These four differences have determinant magnitude8; parity gives the opposite inclusion. In coordinates (D/2,E,(U−E)/2,d/2) the four rows restricted to L0 are

    [[2,0,0,0],[2,0,2,0],[2,2,4,0],[2,2,6,-4]],

with Smith (2,2,2,4). After dividing observed differences by 2 (equivalently reading the reduced odd count (H−1)/2), the exact full context Smith is (1,1,1,2): one dyadic direction remains invisible on the affine span quotient at every binary precision, and no more contexts of this type can eliminate it. This is a lattice-span theorem, NOT a claim that every invisible congruence class has a pair of physical tournament realizers.

Finite independent checks: enumerate all 1,099 labeled gadgets of orders1..5 with fixed root0; compute H and root-start/end counts by literal path enumeration on every vertex subset, Q and rooted covers via ordered partitions; then verify all 4,396 row compositions obey R. The parity argument supplies all orders. S225's fixed-gadget Smith clock, S210's factorial cap and S224's checksum ghost supply three archived distinctions. Cauchy's S187 terminal column observer is a parallel finite basis for a different physical operation, not an equivalence. This theorem closes integral context observability, not arbitrary tournament reconstruction or physical inverse-image classification. Chan–Pak remains open.
