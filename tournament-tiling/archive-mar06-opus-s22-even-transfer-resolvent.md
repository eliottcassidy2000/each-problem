# March 6 opus S22: even transfer powers from one resolvent

[Historical log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598) asks for a proof of the even r-powers conjecture beyond finite verification.

Let S be skew-symmetric, let A_r=S+rwwᵀ, and work in the squarefree variables x_v (diagonal arcs do not contribute). Put X=diag(x_v), K=(I−XS)⁻¹X, u=Kw, h=wᵀKw. Adding the rank-one part gives B_r=(I−XA_r)⁻¹Xw=u/(1−rh). The weighted complement is 2r wwᵀ, so [weighted transfer reciprocity](archive-mar06-opus-s19b-weighted-transfer-reciprocity.md) gives for i≠j

    M_ij(r) = [x_V] B_(r,i) B_(r,j)/(1+2r wᵀB_r)
            = [x_V] u_i u_j/(1−r²h²).

Every denominator is a unit since h has zero constant term. This proves evenness without division by integers and identifies each allowed coefficient: [r^(2k)]M_ij=[x_V] u_i u_j h^(2k). The result applies to arbitrary w; tournaments arise from w=1 and a suitable specializing r, but the formal identity does not require positivity or actual edge directions.

There is an exact leading coefficient. For n≥2 even, at degree n−2 only the least-degree pieces of u_i,u_j,h can contribute. They are x_i w_i, x_j w_j, and Σ_v x_v w_v². Therefore the top coefficient is (n−2)! w_i w_j ∏_(v≠i,j) w_v². For odd n the same reasoning rules out degree n−2 because it is odd; the next coefficient necessarily retains one skew edge. The paired factors 1−rh and 1+rh, rather than literal reversal of individual odd cycles, are the mechanism for evenness.

This gives the simple matrix expression missing in the unmarked cofactor search: the squarefree variables and the marked vector are essential, as in [S20's pointed determinant](archive-mar06-opus-s20-pointed-determinant-receiver.md). The related [signed forest formula](archive-mar06-s25f-signed-forest-trace.md) obtains a different parity filter by reversing contiguous components. The peer's moving-slot Plancherel threshold also distinguishes a preserving action on slots from actual vertex automorphisms; this identity is a formal rank-one action and does not assume either group action.
