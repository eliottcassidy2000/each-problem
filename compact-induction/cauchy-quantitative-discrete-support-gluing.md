# Quantitative discrete-support gluing from the central-idempotent segment identity

Source read: Martin H. Weissman, [draft 101](https://github.com/MartyWeissman/compact-induction-theorem/blob/main/drafts/v101--CI-induction-101.pdf), SHA256 bbdf10f6e17ed5d867205aa253195cf5a43c227961d6b0ef1d96c490b0c40152. I downloaded actual 47-page PDF, extracted the introduction §§1.1–1.4 and located §§5.3–5.4, 8.2, 9.1, 11.6, 12. The author's README explicitly says the proof is still being checked. No independent validation of the full compact-induction theorem is claimed.

Actual mechanism: for a smooth irreducible cuspidal k-representation V, characteristic k≠p, the draft refines central idempotents e_x over the reduced Bruhat–Tits building. On V the convexity identity is
    E_z E_y E_x = E_z E_x   for y in [x,z].
At discrete support, choose a zero-stalk interior point between distinct support points. This makes E_z E_x=0 and gives a direct sum over the support orbit. The uncertain deep steps are constructing/preserving the system during purification, choosing the depth and proving dimension drop, not this final algebraic inference.

Here is an exact quantitative finite-Hilbert counterpart. It uses genuine orthogonal projectors, rather than pretending the non-Hilbert statement over arbitrary coefficient fields is analytic.

**Theorem.** Let a finite group G act unitarily and irreducibly on complex V, and transitively on a finite marked set S of m sites. Suppose E_x are nonzero orthogonal projectors, equivariant: E_gx=g E_x g^{-1}. For x≠z put B_xz=||E_z E_x||, B_xx=0. If rho(B)<1, then
    Synthesis J: direct_sum_{x in S} im E_x -> V, (v_x) -> sum_x v_x
is an invertible G-map with
    (1-rho(B)) sum_x||v_x||² <= ||Jv||² <= (1+rho(B)) sum_x||v_x||².
It follows that V ≅ Ind_{G_x}^G im E_x and im E_x is irreducible under G_x. In particular, a uniform cross norm delta<1/(m-1) is sufficient and is sharp even with transitivity and irreducibility.

**Proof.** For vectors v_x in the projector images, <v_z,v_x>=<v_z,E_z E_x v_x> has absolute value <= B_xz ||v_z||||v_x||. Thus the sum of cross terms is bounded in magnitude by a^T B a<=rho(B)||a||², where a_x=||v_x||. This proves the norm inequalities and injectivity. The image is a nonzero invariant span, so irreducibility gives surjectivity. The direct sum representation, with the inherited action, is precisely the finite induced representation. If W=im E_x had a proper nonzero G_x-invariant subspace, its translates would give a proper nonzero invariant subspace in the direct sum. For equivariant transitive S, row sums of B all agree, and the common sum equals rho(B); this prices the actual overlap profile rather than a worst individual bound.

Suppose the E_x extend to projectors on a geometric carrier and each distinct pair in S has a point y on its segment with E_y=0. If a weakened segment identity has defect norm <=delta_xz there, then B_xz<=delta_xz. Thus the same conclusion follows if the nonnegative symmetric defect matrix has spectral radius <1. Exact convexity is the zero-defect special case. More generally small intermediate projection norm is not a meaningful weakening for nonzero orthogonal projectors (their norm is one); the relevant quantity is the actual product E_z E_y E_x.

Sharp example: on the zero-sum subspace of C^m with natural S_m action, let E_i project onto the normalized vectors e_i-(1/m)1. This is the irreducible standard representation, and the projectors form one orbit under S_m. Their off-diagonal inner product is -1/(m-1). Hence B has rho=1, every cross norm equals the threshold, and synthesis has the nontrivial relation sum_i(e_i-(1/m)1)=0. An interpolation with projectors zero between the marked vertices realizes exactly this maximum segment defect at the missing middle stalks. No better uniform strict bound can be inferred from these hypotheses.

## Adjacent-chain version
For exact segment identity on an ordered geodesic chain x0,...,xk, repeated insertion gives E_k E_0 = E_k E_(k-1)...E_0. Consequently ||E_k E_0|| <= product_{j<k}||E_(j+1) E_j|| (insert duplicate intermediate idempotents). For approximate identities defining D_j=E_k E_j - E_k E_(j+1) E_j (j<k-1), telescope:
    E_k E_0 - E_k E_(k-1)...E_0
       = sum_{j=0}^{k-2} D_j E_(j-1)...E_0.
Each error can therefore be weighted by the product of earlier adjacent contractions, using D_j E_j = D_j. If adjacent cross norms <=a<1 and ||D_j||<=eta, then ||E_k E_0||<=a^k+eta/(1-a). This distinguishes local overlap decay from uniform distant-face defect. No inference is made that the proposed p-adic purification automatically has these numerical error properties.

## Research connections
The previous confined Collatz note https://github.com/eliottcassidy2000/each-problem/commit/8719aa7e7cdb6c1c2afed0bf29b2516184e778fa similarly turns actual local pair weights into a spectral budget. The [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) warns that passing to unmarked rank loses gluing; the regular simplex relation is a sharp failure at the critical budget. The [invariant induced path orbit](https://github.com/eliottcassidy2000/each-problem/commit/ca138a068b5f17ed23d011375a1d6be02a304e32) likewise descends only for named invariant fibers. The affine-plane Mycielski packing uses a different actual discrete support construction, not an identification with any Bruhat–Tits apartment.
This is a finite complex-representation transfer of the final support-to-induction interface, not a proof of the manuscript's purification, geometric local-to-global localization or representation-theoretic conjecture. Nor does it prove Ramanujan temperance, categorical local Langlands or Collatz convergence.
