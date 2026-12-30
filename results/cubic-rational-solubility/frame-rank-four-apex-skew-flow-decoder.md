# Rank-four apex relation in the frame implies every off-diagonal polar multiplication is diagonal in the K5 edge slots

Assume the [shared-square kernel theorem](https://github.com/eliottcassidy2000/each-problem/commit/9ba1f59f84a7871214eae67df450cd8d49fccbb3) and a unique relation normalized to Σv_i=0. Thus H_i=Σ_{j≠i}q_ij e_ij², with q_ji=−q_ij and all q_ij nonzero. Polar symmetry H_i v_j∈span(e_ij) imposes a sharp local equality: in the four-vector projective frame of U_i the sole relation is Σ_{k≠i}e_ik=0. Therefore for j≠i,

    q_ik e_ik(v_j) = c_ij   for all k≠i,j.

In particular for any distinct i,k and any j outside {i,k}, define D_ik(j)=q_ik e_ik(v_j). By the two simultaneous sign changes q_ki=−q_ik, e_ki=−e_ik, D_ik(j)=D_ki(j). The equality above then implies c_ij=c_kj for i,k!=j, so c_ij=c_j depends only on the marked apex j. For any edge ik not incident to j,

    e_ik(v_j)=c_j/q_ik.

If some c_j=0, then by transitivity all c_j=0. In that case each apex v_j as a flow on K5 is supported only on its incident edges; the circulation equations at the four other labels force each of those edges zero. Hence every c_j!=0.

Rescale each v_j by 1/c_j, so for all distinct i,k,j the edge value is 1/q_ik. This rescaling need not preserve the sum-zero relation, but the original coefficients q already fixed the skew ledger.

For a fixed j, row-sum-zero at i!=j gives
    e_ij(v_j/c_j)=−Σ_(k≠i,j) 1/q_ik.

Thus the entire five-apex flow bank is determined by the ten skew nonzero q values and the five scalars c_j. The row sum at j follows automatically from antisymmetry. This reduces the apices to a single skew K5 edge chart, not five unrestricted circulation vectors.

The remaining mixed Hessian equation at edge ij reads
    H_i v_j = [q_ij e_ij(v_j)-c_j] e_ij,
    H_j v_i = [q_ji e_ji(v_i)-c_i] e_ji.
Substitution using the row sums gives a scalar relation between c_i,c_j and the weighted row sums of the skew reciprocal matrix. This is a concrete next arithmetic test; no point on X has yet been derived.

## Corrected mixed signs and a remaining scalar

Write R_i=Σ_(k≠i)1/q_ik. The normalized edge values at edge ij are e_ij(v_j)=c_j(1/q_ij−R_i) and e_ij(v_i)=c_i(1/q_ij+R_j). Consequently H_i v_j=−c_j q_ij R_i e_ij and H_j v_i=−c_i q_ij R_j e_ij (the last minus is from e_ji=−e_ij). Equality yields R_i/c_i=R_j/c_j=λ, not its negative. The λ=0 case is excluded because then the five normalized flows coincide; λ≠0 remains. Summing R_i=0 gives Σ c_i=0. This is also consistent with the normalized apex relation, since each edge's contribution sums to Σ c_i/q_ik + c_i R_k−c_k R_i=0. The rank-four branch has NOT been excluded. The remaining case is a single nonzero scalar and a skew row-sum vector.