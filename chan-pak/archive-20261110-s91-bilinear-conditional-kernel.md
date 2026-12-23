# Exact local bilinear law with a nonuniform left register

Source: [Opus S91, THM-5128](https://github.com/eliottcassidy2000/math/blob/1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad/agents/broadcast/MSG-3353-from-opus-2026-11-11-opus-2026-11-10-s91-f1-local.md). Its uniform-state prime-power law does not by itself establish the by-value law. The following exact conditional statement isolates which register statistics need to persist.

Fix q=p^k and an invertible r-by-r matrix M over Z/q. Let X have any law on (Z/q)^r, and, conditionally on X=x, let Y be uniform and independent. Put G=min(k,v_p(X_1),…,v_p(X_r)), taking the valuation of zero as infinity. Since M is invertible, the coefficient row X^T M generates the ideal p^G. Thus the conditional dot product is exactly uniform on p^G(Z/q): a surjective group homomorphism has constant-size fibers. If π_j=Pr(G=j), then for every z,

    qPr(X^T M Y=z)=Σ_(0≤j≤v_p(z) capped at k) p^j π_j.

The valuation-stratum probabilities are recovered by subtracting consecutive density levels and dividing by p^j. In particular the normalized density is nondecreasing in valuation, and versus uniform its positive support is a single divisibility cylinder (or empty); hence a single threshold bit detects the full total-variation gap, although reconstructing the whole law generally needs all density levels.

For uniform X, π_j=(1−p^(−r))p^(−rj) for j<k and π_k=p^(−rk). At r=2 this gives (1−p^(−2))Σ_(j=0)^v p^(−j) for v<k, exactly the archived factor. At zero the last mass is separate and the normalized factor is 1+1/p−p^(−k−1). Across several prime powers the same argument gives a mixture of product kernels conditional on the vector G, even when those left valuations are dependent. Averaging commutes with the product only if that vector factorizes (indeed the triangular density transforms at every prime are invertible).

If the conditional law of Y is within ε(x) in total variation of uniform, the same formula approximates the output law with error at most E ε(X), by contraction and averaging. This is an exact target for a seam analysis, not a proof of conditional uniformity for physical by-value tournament states or of integer occupancy.
