# Archive rotation 12594 — all deletion orders with a noncommutative degree mark

Source: [archived deletion Gram join compiler](https://github.com/eliottcassidy2000/math/commit/97370c2680c005bfdc94452f33233be22d0f496b). The archive retained the full two-coordinate Gram and showed its order blindness. This extends to every deletion order and every tensor moment, then identifies one cheap orientation sidecar.

For tournament T define Q_(T,eps)(z)=P_T(z)+eps z N_T(z), eps=±1, using the centered determinant and all-ones adjugate numerator. For a list of parameters z_j and signs eps_j define
 F_T(u,y)=sum_{D subset V(T)} u^|D| y^(sum_{v in D} d_T^+(v)) product_j Q_(T-D,eps_j)(z_j).
The degree used is the original score, not the residual score. The empty tournament has Q=1.

For ordered join L→R the exact law is
 F_(L→R)(u,y)=F_L(u y^|R|,y) F_R(u,y).
Indeed deletion splits uniquely into D_L,D_R, and the archive's Q join factor multiplies separately for each tensor coordinate. Every deleted left vertex contributes |R| more to its original score; right scores stay the same. This proves the formula including empty blocks. At y=1 it becomes an ordinary commutative product, so even all deletion orders and all tensor moments cannot restore SCC order. For K1→C3 versus C3→K1, the coefficient of u when all z_j=0 becomes y^3+3y versus 1+3y²: the single original-score mark breaks the sharp hostile example.

For known named strong components C_i, replace u by a separate u_i on each component. At z_j=0 the coefficient of u_i is y^s_i sum_{v in C_i} y^d_C_i^+(v), where s_i is the total order of following components. The lowest nonzero exponent minus the known minimum internal score gives s_i. Sorting those distinct suffix sizes in decreasing order exactly restores the component order. Even simpler, the derivative at y=1 divided by |C_i| minus (|C_i|-1)/2 gives s_i, so a first named score moment suffices without the full histogram. Anonymous degree marks are not claimed to identify arbitrary SCC permutations.

This connects the archive's split-product join, rank-one missing deletion Gram block, and off-center marked cut geometry. The previous rotation's third deletion tensor is one coordinate of this all-order compiler; the peer one-apex factor census likewise needs named padding order. No Chan–Pak theorem follows. Exact independent checks: 252 random labelled ordered joins of total order 2 through 7, every deleted subset, integer determinant evaluation with two signs and two parameters, verifying the entire bivariate polynomial coefficient table.
