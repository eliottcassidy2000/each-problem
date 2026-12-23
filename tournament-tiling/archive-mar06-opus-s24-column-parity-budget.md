# March 6 opus S24: exact row and total budgets for weighted transfer

[Historical S24](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99) derived a column recurrence conditional on two scalar identities. Both follow from the rank-one split introduced in [S22](archive-mar06-opus-s22-even-transfer-resolvent.md). Let S be skew, A_r=S+rwwᵀ, u=(I−XS)⁻¹Xw and h=wᵀu in the squarefree ring. Write B_i(r)=[x_V]u_i/(1−rh) for the weighted Hamilton paths starting at i. Reversal gives B_i(−r)=(−1)^(n−1)E_i(r), where E counts the corresponding ending paths with weight w at the first endpoint.

For the weighted off-diagonal row, multiply each entry M_ij(r) by w_j and sum over j≠i. The diagonal product u_i² is zero since u_i is divisible by x_i. Hence

    Σ_(j≠i) w_j M_ij(r) = [x_V] u_i h/(1−r²h²).

Taking the odd part of B_i gives r times this quantity; integrally the difference B_i(r)−B_i(−r) is 2r times the row. This closes the historical “odd(B_b)” identity without inductive assumptions, and works even with a nonconstant endpoint vector.

Summing weighted rows gives Σ=[x_V]h²/(1−r²h²), while total weighted Hamilton paths is T=[x_V]h/(1−rh). The polynomial h contains only odd total degrees: pair each oriented path with its reverse, which cancels exactly when the path has an odd number of edges, i.e. an even number of vertices. Thus Σ=0 in odd order, and T=rΣ in even order (expand the geometric series by parity). No division by r is necessary. These are exactly the two identities needed for the unweighted column recurrence in the original script.

This strengthens [the ordinary signed-cover sum](archive-mar06-opus-s6-signed-cover-inverse.md) and explains why the individual [Frobenius-21 seams](archive-mar06-s25e-frobenius-transfer-full-row.md) can be nonzero while balanced row information vanishes. The peer’s integral reflection gluing has a complementary lesson: a scalar determinant can miss an extension. Here the stronger row read is explicit, but no torsion or Laplacian identification is claimed.
