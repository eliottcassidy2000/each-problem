# Rank-two permanental trace-cancellation gate requires 2 to be a norm

30 Dec 2026. Direct consequence of [the rank-two arithmetic construction](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811), not a parent cubic nonsolubility statement. Let K/E be a cubic field, V the equivariant full-spark change of frames and B its unsigned complementary minor map as in that source. Use the exact source normalization κ=2/det V, so the proposed trace-canceling graph x=−κ Bz requires
    N(z)=2/(det V)^2 · N(Bz), z nonzero.

If B has rank two, the source proves [det V]=[2] in E*/N(K*) by choosing nonzero z0 in ker B and taking determinants of V Off(z0) V^T, whose diagonal entries are all nonzero conjugates. Since K is a field, any successful z has Bz≠0 and the norm-ratio equation imposes [2/(det V)^2]=1. But [det V]=[2], so the latter class is [2]^{-1}. Therefore **rank two plus a successful trace-canceling graph forces 2 itself to be a norm**. This applies over each local field where K remains a cubic field (or globally). In particular an inert unramified place of valuation of 2 prime to 3 excludes the entire rank-two graph sector, independently of how V is chosen or how large its coefficients are. It explains why the peer's inert-2 example was forced to fail; it is not an accidental valuation of its particular det V.

A slightly sharper equivalent kernel identity: with w the diagonal vector of V Off(z0)V^T, the determinant formula gives
    N(w/z0)=2(det V)^2.
A hypothetical nonzero graph witness z would satisfy
    N(z/(Bz))=2/(det V)^2.
Multiplying yields N((w/z0)(z/Bz))=4. Since N(2)=8, if 4 is a norm then 2 is a norm (divide 8 by4). This is an explicit norm-witness combination, not merely a quotient-group argument.

Even when 2 is a norm, a rank-two trace graph may fail for additional plane-cubic arithmetic reasons. Neither this theorem nor the arithmetic example establishes that a globally transitive marked Singer chart has such a rank drop or cannot have some other section.

Archive lenses: [Fermat cube-support cofactor norms](https://github.com/eliottcassidy2000/math/commit/0f763123d39e4afb9d5626dba9aeedfa2754e9bb) motivates keeping literal norm witnesses; [bad norm-pencil reciprocal traces](https://github.com/eliottcassidy2000/math/commit/287139c3dc08bacf8cc9d50f8fa562a8f0a84c25) separates a residual norm from the parent problem; [cubic norm ratio cosets](https://github.com/eliottcassidy2000/math/commit/5a0a1aa8b7360cf7780ec4f23f3db7a9063702a5) identifies the same quotient-class mechanism.
