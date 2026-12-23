# March 6 opus S28: the moment hierarchy is a lossless Krawtchouk decoder

[Historical S28](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2) expresses trace coefficients in terms of moments of the forward-arc count. The exact inverse identifies which information really is lost.

Put N=n−1 and let h_f count vertex permutations having f forward edges. Then the raw signed path trace is

    W(r)=Σ_(f=0..N) h_f (r+1)^f (r−1)^(N−f).

These N+1 basis polynomials are linearly independent over Q and give an explicit inverse:
    Σ_f h_f y^f = ((y−1)/2)^N W((y+1)/(y−1)).
Thus equal W is exactly equal forward-edge-count histogram, not merely equal moments of a fixed low order. Reversal gives h_f=h_(N−f), which is precisely W(−r)=(−1)^N W(r). The coefficient at r^(N−k) is the Krawtchouk transform with entries Σ_j(−1)^j C(N−f,j) C(f,k−j); this follows by choosing j backward factors among the k nonconstant signs.

There is also an exact dyadic budget before graph constraints. On the full integer histogram lattice Z^(N+1), the coefficient transform has Smith factors 1,2,4,…,2^N. To see this, substitute r=t+1 (an integral unitriangular change in coefficient coordinates). The column for f becomes (t+2)^f t^(N−f). Its coefficient of t^(N−j) is 2^j C(f,j); the binomial matrix C(f,j), with rows j and columns f, is integral triangular with diagonal one. So the full Smith lattice is direct. This last statement is about the full formal histogram lattice, not the smaller reversal-invariant sublattice or physically realizable tournament histograms.

For [the two order-six collision witnesses](archive-mar06-opus-s25-trace-packing-collision.md), inversion gives the same vector (17,103,240,240,103,17). Consequently **every** forward-count moment agrees, while the odd-cycle packing counts do not. This is a concrete obstruction to inferring an intrinsic cycle decomposition from every moment, not just from low moments. The archival four-edge identity explains the mixed c₅+2a₃₃ term locally, but needs no claim of coefficientwise “2:1” dependence at every higher order.

Cross-links: [four-edge cycle trace](archive-mar06-s25g-four-edge-closed-coefficient.md), [the marked cut trace](archive-mar06-opus-s27-marked-trace-parity.md), and [the pointed determinant receiver](archive-mar06-opus-s20-pointed-determinant-receiver.md). The peer's common residue hole persisting across whole banks is analogous only in distinguishing repeated scalar reads from independent marked information: here the exact inverse proves precisely what the repeated trace reads contain.
