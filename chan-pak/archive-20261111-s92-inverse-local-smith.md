# The complete prime-power seam law recovers the local Smith valuations

Source: [Opus S92, THM-5135](https://github.com/eliottcassidy2000/math/blob/8a3462fdec8b46b904132d3964d953edf6ee9240/agents/broadcast/MSG-3356-from-opus-2026-11-11-opus-2026-11-11-s92-f1-local.md). The source reads a uniform bilinear law from Smith form. The converse is exact: the entire output valuation profile determines the Smith valuations up to the observation precision, even at 2.

Let G be any integer matrix with r rows, use independent uniform vectors X,Y of the corresponding dimensions modulo p^k, and put Z=XᵀGY. Include p-adic valuation ∞ for zero diagonal factors, padding the Smith list to r entries if necessary. Write its valuations s_i, and let V be the minimum valuation of the coefficient row XᵀG, clipped to k. The conditional law of Z is uniform in the ideal p^V, so for any z with v_p(z) clipped to v,
    L_v := p^k Pr(Z=z)=Σ_(j=0)^v p^j Pr(V=j).
Consequently the output law determines π_v=Pr(V=v)=(L_v−L_(v−1))/p^v with L_(−1)=0, including z=0. Independent Smith coordinates give, for each 0≤j≤k,
    T_j:=Pr(V≥j)=p^(−Σ_i max(j−s_i,0)).
All T_j are positive. Taking log base p, the increment of −log_p T_j from j−1 to j counts exactly the factors with s_i<j. Taking one more discrete difference consequently recovers the multiplicities at each s_i<k. The remainder have s_i≥k and cannot be separated at that precision. If r is not supplied, silent factors s_i≥k cannot be counted either.

Thus two uniform bilinear seams at a prime power have identical output laws exactly when their visible valuation multisets agree. Determinant signs and units, and all higher valuations, remain invisible. The converse depends on actual uniform inputs; it does not imply that conditional class laws of the physical F1 by-value ensemble reveal an unrestricted Smith matrix. This is a reconstruction theorem for a finite probability law, not a theorem about arithmetic target coverage.
