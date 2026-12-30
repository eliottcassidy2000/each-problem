# Rank-six internal frame: all six Cayley fourth-node discriminants reduce to the same quadratic

30 December 2026. Extend the [nondegenerate row pencil](https://github.com/eliottcassidy2000/each-problem/commit/cfcd02ca47939118b04756dfa3699c71824ba5c0). Hypotheses are the actual rank-six internal-normal chart for a 3+3 duad partition, with nonzero ratio entries and all 2×2 minors nonzero, and both norm coefficients a,b nonzero. The finite chart selection can be made in a field of bounded degree coprime to three as in [polarity choice](https://github.com/eliottcassidy2000/each-problem/commit/78eb9a5ba8c4395ab60bed95f8e29db8bff06f10); this does not assume a canonical polarity.

Let R=(r_ij), R^vee=(1/r_ij), P=∏_{i,j}r_ij, k=b/a. Define
L = 4 + 2k per(R^vee) + 2k² per(R)/P + 4k³/P,
J = k det(R^vee) + k² det(R)/P.
Then all three row fourth-node discriminants are exactly
Q(d/a)=0,   Q(z)=z²+L z+J².
All three column discriminants reduce to the same quadratic as
Q(c b²/(P a³))=0.
Thus the normalized row and column parameters are either equal or are the two roots of ONE quadratic. This is stronger than treating the six Cayley discriminants as independent. It does not dispense with the actual transverse four-support gradients or field descent.

## 1. The row cubic and discriminant

The row i has local parameters u_j=r_ij/r_mj, v_j=r_ij/r_nj (m,n the other rows), A=a∏_j r_ij, and chart t=1:
A + Σ (A+b u_jv_j)z_j + Σ_{j<l} b(u_j-u_l)(v_j-v_l) z_j z_l + d R_i z₁z₂z₃.
Both d and c must be nonzero too: on the three cross-node plane t=0 the restriction is dR_i z₁z₂z₃, so d=0 would put a plane inside an irreducible Cayley surface, impossible. Similarly c≠0. Set p_j=u_jv_j; let q_j=(u_l-u_m)(v_l-v_m) for the other two column labels. Write k_i=b/A=k/R_i, δ=d/a. Divide the row cubic by A. The linear coefficients are L_j=1+k_i p_j, the complementary quadratic coefficients Q_j=k_i q_j, and the last coefficient is δ.

The Cayley 2×2×2 hyperdeterminant/elementary translated node condition is the quadratic
δ²+δ(4∏ L_j−2Σ L_j Q_j)+Σ(L_jQ_j)²−2Σ_{j<l}L_j Q_j L_l Q_l+4∏ Q_j=0.
This is obtained by translating z_j by Q_j/δ, solving the three pair-product derivative equations and clearing δ²; see [constructive ordinary fourth-node decoder](https://github.com/eliottcassidy2000/each-problem/commit/7aa940286ffece160999c55a4af5c9be6e167215). In particular division does not discard d=0 since irreducibility has excluded that case.

## 2. The shared coefficient collapses to permanent expressions

Expand the coefficient of δ:
4 + 2k_i (2Σp_j−Σq_j) + 2k_i²(2Σ_{j<l}p_jp_l−Σp_j q_j) + 4k_i³∏p_j.
The first parenthesis is Σ_{j≠l}u_j v_l, the second is Σ_{j,l,m all distinct}p_j u_l v_m. Substituting r ratios gives respectively
k_i(2Σp−Σq)=k per(R^vee),
k_i²(2Σpp−Σpq)=k² per(R)/P,
k_i³∏p=k³/P.
All terms retain their named columns; row permutations do not change the permanent. Thus the linear coefficient L is common.

## 3. The constant forms an exact determinant square

Put D=det([1;u;v]) and E=det([p;v;u]) = (∏p_j)det([1;1/u;1/v]), where notation lists rows. For vectors α,β of length three define H(α,β)=2Σα_jβ_j−(Σα)(Σβ). Direct polynomial identities are
H(q,q)=D²,
H(pq,pq)=E²,
2H(q,pq)+4q₁q₂q₃=2DE.
For example the first follows by writing q₃=(u₁−u₂)(v₁−v₂), q₂=(u₁−u₃)(v₁−v₃), q₁=(u₂−u₃)(v₂−v₃) and expanding the squared 2×2 difference determinant. The second is the first for reciprocal u,v times (∏p)². The mixed identity is the same expansion retaining the cubic product q₁q₂q₃. To give an exact executable polynomial certificate of all three identities (not just sample equality), expand in Q[u₁,u₂,u₃,v₁,v₂,v₃] using sparse monomial arrays. The three resulting polynomial differences have zero stored monomials; D and E each have six monomials. This replay additionally checked 4,096 integer assignments in {1,2,3,4}⁶.

The hyperdet constant equals k_i² H(q,q)+k_i³[2H(q,pq)+4∏q]+k_i⁴ H(pq,pq)=(k_iD+k_i²E)². Since D=±R_i det(R^vee) and E=±R_i² det(R)/P with the SAME row-permutation sign, it equals J² for all rows. This proves the row synchronization exactly.

## 4. Opposite shore

The column chart is obtained by replacing R by (R^vee)^t, swapping a and b and c and d. Thus P becomes 1/P and k becomes 1/k. Its linear coefficient is (P/k³)L, and its constant is (P/k³)²J². Its last normalized coefficient is c/b. Dividing by (P/k³)² gives Q(c b²/(P a³))=0, as claimed.

If both normalized parameters are equal the physical relation is d P a²=c b². Otherwise their sum equals −L and their product equals J² (including multiplicity when the discriminant vanishes). The ordinary inverse above can give the actual nodes, and the transverse equations still matter. This is not a proof that either branch is soluble. It is the multiplicative rank-six counterpart of the separate balanced-height rank-five common Cayley discriminant.
