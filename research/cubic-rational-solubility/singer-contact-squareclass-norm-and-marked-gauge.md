# Absolute contact signs and relative Singer splitting

30 December 2026. Conditional on the dependent rank-two three-conic chart and the stated relative pencil squareclasses. This note makes no rational-point or unrestricted algorithm claim.

In the [signed determinant reduction](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733), with the [automatic contact equations](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544), let (D_{ij}=operatorname{cof}_{ij}(U)). Work in a common label field (K) of characteristic different from two, with nonzero coefficients. For ({r,s}={1,2,3}\setminus{i}), the absolute rank-one coefficient class is
[
 L_{ij}=[-a_iD_{rj}D_{sj}].
]
Here and below brackets are multiplicative squareclasses. In contrast, splitting of a pencil of the two contact squares is read by the ratio (L_{ij}/L_{ik}), which also equals the class of its product. The sign of that ratio needs no additional minus: (L_{ij}ell_j^2 - L_{ik}ell_k^2) splits precisely when the ratio is square (using any scalar representatives and independent contact lines).

## Norm obstruction and what it does not say

Multiplying the nine classes uses each cofactor twice and each (a_i) three times. The chart normalization (kappa^2(det U)^2 a_1a_2a_3=4) therefore gives
[
 prod_{i,j} L_{ij}=[-1].
]
In particular, a *fixed* representative with all nine absolute coefficients square is impossible if (-1) is nonsquare. The same applies to a representative with exactly six absolute coefficients in one nontrivial class and three square. Neither statement rules out the corresponding **relative** Singer patterns.

Assume the cofactor-class filter has been put in Latin matched order: ([D_{ij}]=R_i C_jdelta^{[i=j]}), where (R_i,C_j) are row and column classes and (delta) is the relative nonsplit class. This assumption includes the all-relative-split case by setting (delta=1). Then
[
 L_{ij}=t_idelta^{[i
e j]},qquad t_i=[-a_i]R_rR_s,qquad
 t_1t_2t_3=[-1].
]
The column gauges disappear because (C_j^2=1); each row has two copies of the relative class. Thus the three pairwise ratio tests per row do not see its multiplier (t_i). In particular the Latin table cannot be used to read absolute square roots without specifying the normalization.

## Exact descended norm-one normalization

For this paragraph assume the row and column labels are permuted together by a cyclic cubic extension (K/E), the matched labels used above are equivariant, and the norm-trace chart permits the standard inverse rescaling of its paired coordinates. Let (Tin K^	imes) be the actual matched coefficient of one row; its conjugates give the other two. The product relation gives ([N_{K/E}(-T)]=1) after restriction to (K), hence already in (E) by odd degree. Put (S=-T) and (u=S^3/N_{K/E}(S)). Then (N_{K/E}(u)=1) and ([u]=[S]) in (K). For the three conjugates (u_i), change (q_i) to (u_i q_i) and (x_i) to (x_i/u_i) in the norm-trace form. Both the (x_1x_2x_3) term and the paired trace are unchanged. In the pencil replace (a_i) by (a_i/u_i). The cofactors, sextic, and relative squareclasses are unchanged; the matched absolute class becomes ([-1]) in every row.

Consequently the minimum simultaneous square-root extension over this label field, among these gauges, is (K(sqrt{-1},sqrt{delta})). For the lower bound, the product recovers ([-1]) and ratios recover (delta) from any whole set of absolute classes. For the upper bound, the displayed gauge yields only ([-1]) and ([-delta]). The degree is 1, 2, or 4 according to the rank of those two generators. This is a statement about the extension splitting these coefficient classes, not about splitting the projected nodes, the existence of a point, or an E-defined plane on the fourfold. In particular, an independent requirement that all absolute roots lie in the physical node field would still need to be proved.

Archive lenses: [joint cyclotomic image relations](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) keep the common product rather than just marginal tests; [equivariant Jacobian collision](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) distinguishes reparametrization from a new geometric board; [Lonely Runner denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) is a contrasting example of turning a witness qualifier into an exact resource budget.
