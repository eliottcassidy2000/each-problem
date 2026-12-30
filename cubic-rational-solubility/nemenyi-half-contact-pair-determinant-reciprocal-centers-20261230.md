# Conic-pair half-contact determinants and reciprocal centers

30 December 2026. Extends the [nine-entry even-contact bank](https://github.com/eliottcassidy2000/each-problem/commit/89901d06949ed33974a5f68da2094d1ea260dd21) and Hadamard's exact Latin matching observation (Slack 1798641212.871839). It applies to two transverse discriminant conics with the three q_i giving the three distinct quartet pairings; no simultaneous diagonalization of all THREE conics is assumed. Work over a splitting field or its algebraic closure.

Choose the two conics g1,g2 transverse and smooth. Their pencil has three distinct rank-two singular members (four distinct transverse intersections), so choose a congruence basis with g1=I and g2=D=diag(d1,d2,d3), d_i nonzero distinct. The Latin property allows indexing the three q_i such that their rank-two difference of scaled g1,g2 has missing coordinate i. Normalize q_i to
    q_i=I+u_i u_i^T=D/d_i+v_i v_i^T.
Then the i-th components of u_i,v_i are zero, because both rank-one images lie in the image of I−D/d_i. Write r_ij=1−d_j/d_i. If {j,k} is the complement of i, the rank-one identity on those two coordinates says
    v_ij²=r_ij+u_ij²=−(r_ij/r_ik)u_ik²,
    v_ik²=r_ik+u_ik²=−(r_ik/r_ij)u_ij²,
    v_ij v_ik=u_ij u_ik.
The cancellation follows by the vanishing determinant of diag(r_ij,r_ik)+u_i u_i^T. Thus for cyclic (i,j,k) choose nonzero c_i with
    c_i²=−r_ij/r_ik,  v_ij=c_i u_ik,  v_ik=c_i^(-1) u_ij.
This remains valid if one u-entry is zero: the other is nonzero, so choose the sign from the nonzero relation. Both cannot vanish since then the q_i would equal g1.

## Determinant synchrony

Let U,V be the 3×3 half-contact covector matrices, diagonal zero. Their two nonzero determinant monomials are the forward and backward cyclic products. Since
    ∏ c_i² = (−1)^3 (r_12 r_23 r_31)/(r_13 r_21 r_32) = 1,
we have ∏c_i=±1. The transformation above swaps the two products with the same sign multiplier. Consequently
    det V = ± det U.
This proves the two contact banks have the same rank-three versus dependent status even before using Galois transitivity of the conic labels. It is a marked two-conic algebraic constraint, not a numerical coincidence. In a three-conic bank satisfying the Latin condition for every pair it applies to every pair.

## Reciprocal centers in the full-entry dependent case

Assume det U=0 and all its off-diagonals are nonzero (then all of V's also nonzero). The ranks are exactly two because a 2×2 principal minor is nonzero. Let homogeneous center coordinates x (ker U), y (ker V). They have all three coordinates nonzero, as the row equations immediately show. For each cyclic row i,
    x_j/x_k=−u_ik/u_ij,
    y_j/y_k=−c_i^(-2)u_ij/u_ik.
Hence their coordinatewise products obey
    x_j y_j/(x_k y_k)=c_i^(-2)=−r_ik/r_ij.
Equivalently
    (x_1 y_1:x_2 y_2:x_3 y_3)
       =(d_2−d_3:d_3−d_1:d_1−d_2).
In particular their mutual polarizations vanish for BOTH conics:
    x^T y = 0,    x^T D y = 0.
Thus the dependent centers are mutually polar-conjugate under the two corresponding conics. This is stronger than simply knowing that their half-divisor lines concur. The assumption of nonzero entries is explicit; when a half-divisor coefficient vanishes, use the determinant identity without dividing by it.

For three rank-two banks with all relevant pair entries nonzero, and independent center vectors P_1,P_2,P_3, this implies each g_i has P_i orthogonal to both other centers in the center basis. Each conic then has its own isolated axis plus a two-dimensional residual symmetric block. It does not force all three conics to be diagonal, nor guarantee the center triple is independent. These are concrete additional conditions for the simultaneous field-matched search.

Three archive lenses: [dual A/B root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [rank-one boundary matching](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two-layer norm sheet](https://github.com/eliottcassidy2000/math/commit/f4abaa48fe0288cf2929f2e0f7f5a30f4e680cb3). This is a literal cyclic product and polarization identity, not a global rational point theorem.
