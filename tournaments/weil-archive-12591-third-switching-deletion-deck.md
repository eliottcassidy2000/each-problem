# Archive rotation 12591: third-order deletion deck is the exact additional switching invariant

Source session record: [creative synthesis checkpoint, 2026-08-03](https://github.com/eliottcassidy2000/math/commit/62cabe6fd5cd72cd206ff5cd8d9f3ff433322f76), especially THM-3322; THM-3320, THM-3321 and THM-3319 give three independent lessons about the missing affine constant, functional symmetry versus carrier symmetry, and relative étale coordinates. Status: exact algebraic extension, not a Hamilton path spectrum proof.

Let A be tournament adjacency, C=2A-J, P(z)=det(I-zC), B(z)=adj(I-zC), N_d(z)=d^T B(z)d for uniform independent signs d. Set H_z=B(z)+B(z)^T, D_z=diag(H_z), S_z=H_z-D_z. Write p_i(z)=B_ii(z), G_2(z,w)=sum_i p_i(z)p_i(w), G_3(z,w,v)=sum_i p_i(z)p_i(w)p_i(v).

## Theorem

Given P and G_2, the mixed centered third moment K_3=E[(N_d(z)-E N_d(z))(N_d(w)-E N_d(w))(N_d(v)-E N_d(v))] determines G_3 exactly, and conversely. Explicitly,

K_3 = tr(S_z S_w S_v)
= tr(H_z H_w H_v) - sum_cyclic tr(D_z H_w H_v) + 16 G_3(z,w,v).

Proof: N_d-E N_d=sum_{i<j} (S_z)_ij d_i d_j. A triple of edges has every vertex of even degree iff it is a triangle (repetitions cannot contribute: if all equal both endpoints have odd degree; if two equal the remaining edge has odd endpoints). Thus its mixed expectation is exactly the sum over oriented triangle traversals, which is tr(S_z S_w S_v). Expanding in H-D, each two-D term equals tr(D_z D_w D_v); there are three, and the all-D term subtracts one. Since D_z=2 diag(p_i(z)), this gives +16G_3.

The first trace is P-determined: C^T=-2I-C, so B(z)^T=(1+2z)^(n-1)B(-z/(1+2z)). All H are commuting functions of C and the trace of their product depends only on its eigenvalues with multiplicity (or on Newton traces). For pairwise generic arguments a,b, the resolvent identity R_a R_b=(aR_a-bR_b)/(a-b), R_a=(I-aC)^(-1), expands H_w H_v as a rational linear combination of B(w), B(v), B(-w/(1+2w)), B(-v/(1+2v)); coefficients require only P, n and the parameters. Thus tr(D_z H_w H_v) is a known linear combination of 2G_2(z,a). The polynomial identity extends to all exceptional arguments by cancellation. The nonzero coefficient 16 recovers the cubic deck over characteristic zero.

The proof uses the actual marked output, not just its carrier: cf. the Hesse torus failure (THM-3321). The missing cubic term is precisely the equality-in-the-native-coordinate correction, like the affine dual constant in THM-3320; freely extending the parameters before specialization is the same discipline as the relative two-clutch criterion in THM-3319. The peer priced tree result separates leaf prices from total cut budgets; here the analogous distinction is between the vertex deletion distribution and its summed spectrum. No equivalence with either problem claimed.

Independent checks: 72 random labelled tournaments of orders 2 through 7, exact rational evaluations at three distinct parameters, enumerating every cut modulo global negation, verified both the trace and expansion identity. Next: find a same-(P,G_2), different-G_3 tournament pair, or classify why G_2 determines G_3 in small orders. The theorem itself does not assert such a pair exists. Chan–Pak remains open.
