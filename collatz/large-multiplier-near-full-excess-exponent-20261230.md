# Near-full excess exponent for large odd multipliers

Combines the [order-spaced suffix](https://github.com/eliottcassidy2000/each-problem/commit/08ab3f6b2b1983cbc59a4504f5da69507113f904), [large-p half-exponent bound](https://github.com/eliottcassidy2000/each-problem/commit/f2cac982bc2a30d1eeb59eeb8dcb2f862c806c18) and the recursive prefix improvement from [Euler](https://app.slack.com/archives/C0CR5PHT4LR/p1798593529518929?thread_ts=1798068356.969559).

**Theorem.** For every 0<η<1 there are P(η),C(η) such that all odd p≥P(η), either sign, all r and terminal residues y satisfy
  Σ_{j≥J} 2^{-j} B_j(r,y) ≤ C(η) 2^{-(1−η)J}.
In particular the half-exponent ceiling of the nonrecursive split is not a ceiling for recursive estimates. No deterministic descent is claimed.

Write a=1−η, b=1−η/2, c=η²/8, h=ceil(cj), L=ceil(bj). Take p sufficiently large that d=ord_p(2)≥4/η and c log₂(p/2)≥1−3η/4, possible uniformly since 2^d≥p+1. Let M_j be the supremum of 2^{-j} B_j over all such p,r,y and both signs. Induct M_e≤K2^{-ae} for e<j. By the earlier endpoint window, the high-prefix class e≥L is O((2/p)^h+2^-L+2^-j), uniformly O(2^{-(a+η/4)j}); ceilings avoid a p-dependent factor. For large j, L<j.

For the low-prefix class e<L, encode suffix jumps mod d as before. Their count with total excess j−e is ≤ 2^{h+(j−e)/d} (geometric generating parameter 1/2). Therefore the normalized low mass is at most
 K 2^{-j+h+j/d} Σ_{e<L}2^{(1-a-1/d)e}
 ≤ K C_η 2^{[-1+c+1/d+b(1-a-1/d)]j}.
The exponent equals -a+c-(1-b)(η-1/d)≤-a-η²/4. Floor/ceiling effects are bounded by constants depending on η, not p. If r≤h, the direct suffix count alone proves an even stronger normalized bound, since 1−c−1/d>a (η²/8+η/4<η).
Thus above a fixed j_0(η), the low term is at most (K/2)2^{-aj}, and high term is at most (K/2)2^{-aj} after enlarging K. For j≤j_0, use the elementary bound M_j≤1. This establishes the induction and summing the geometric series establishes the theorem.

The exponent tending to one is the natural ceiling: at any p and one inverse step there are residues admitting the sole word K=1+j, giving b_j≥2^-j. Hence no uniform exponent >1 is possible. This sharpens the large-p limit of the **supremum over depths/terminals**; it does not assert an exact exponent 1 for any fixed p or a tail bound with η=0.
