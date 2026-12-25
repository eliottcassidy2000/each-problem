# Plasma excursions: exact unit Gram, good-slot tariff and sparse-window encoding

Source pinned [excursions.tex L521–837 (EOF)](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/excursions.tex#L521-L837). Actual read: ternary encoding of frequency y_f and d, bad-window choice compression, order of 2 modulo powers of 3, Petridis occupied-interval growth, stage fitting, injection of shifts, Fejér support lower bound and the final recursive deficit. This extends the preceding [lossless excursion endpoint decoder](https://github.com/eliottcassidy2000/each-problem/commit/b68fec0bdf113442f5a7c675aa1a7c15baffd2ff), not the source's global Collatz claim.

## 1. Unit Gram: discard no nontrivial negative cross term

For a window [p+s,p+2s), the chosen completions u are distinct mod 3^s; for a pair i<j in this window let Q=3^(j−p), A coprime to 3. Uniform 2^n A on the units of Q gives the exact normalized Ramanujan sum
 R_Q(d) = 1 if Q|d; −1/2 if Q/3|d but Q∤d; 0 otherwise.
Proof: subtract the sum over multiples of 3 from the complete additive-character sum and divide by 2Q/3. Thus the off-diagonals of the unit Gram on distinct completions are **nonpositive**; when j>p+s all off-diagonals are zero. In fact i<j within the stated window implies j>p+s, so the Gram is exactly identity for every pair occurring in the square expansion. For any nonnegative completion weights w_u summing to one,
 E_n |Σ_u w_u e(2^n A u/Q)|² = Σ_u w_u².
In particular the source's 3/(2q) bound is replaced by exactly 1/q. This works at all odd prime powers with a full uniform unit orbit, the negative coefficient −1/(p−1); not a claim of a short unit orbit at every prime.

Let the replacement of z by z' cost at most η<ψ. If all q chosen completions are bad, average first in n and then in the completions. The same diagonal/off-diagonal square argument now gives
 (ψ−η)² ≤ 1/s + (1−1/s)/√q.
Consequently q ≤ [(1−1/s)/((ψ−η)²−1/s)]² whenever the denominator is positive. For the source η≤ψ/2 and s≥8/ψ² this gives q≤64/ψ⁴ (rather than 96/ψ⁴). More importantly take η=ψ/4 and s≥16/ψ²: q≤4/ψ⁴, while only a bounded number of additional initial windows is omitted (the source error decays geometrically in j). In the large-s, small-error regime the constant approaches 1. For weighted completions the same bound forces collision probability Σw² ≥ [((ψ−η)²−1/s)/(1−1/s)]². This is a conditional min-information obstruction to spreading the bad branch, not actual orbit escape mass.

## 2. Pay only for the good slots, not the whole permutation

In one block let K=K', with g good slots. Under a uniform random permutation the tuple of shifts at those g slots alone is a uniform injection. The bad-slot factors are ≤1, so
 E ∏_(all slots) β ≤ E ∏_(good slots) β ≤ (Kψ)^g/(K)_g.
The last sum extends the injection to all g-tuples with independent row sums ≤Kψ. Across blocks let g_b be the actual good-slot counts, G=Σg_b≥varsigma' n_sl. The exact bound is ψ^G ∏ K^g_b/(K)_g_b. Since log(K/(K−h)) is increasing in h, the mean of its first g terms is at most its full K-term mean, which is ≤1 by K!≥(K/e)^K. Hence the product is ≤(eψ)^G. For ψ<1/e the new sufficient condition is
 (eψ)^varsigma' ≤ 2^(−a)
instead of e ψ^varsigma' ≤ 2^(−a). At tiny varsigma' this removes the artificial exp(1/varsigma'−1) loss in ψ. If g_b≪K, the exact log penalty is ≤g_b(g_b−1)/(2(K−g_b+1)), by −log(1−h/K) ≤ h/(K−g_b+1). This improves the effective parameter bank without changing the source's proof shape or density exponent. The K-fold sum still need not be an actual legal concatenated excursion.

## 3. Sparse location code

When at most η_0 N of N windows are good, 0<η_0≤1/2, their location list has ≤2^(N H₂(η_0)) possibilities instead of 2^N (standard binomial entropy bound, with ceiling effects O(log N)). Therefore the ternary exceptional-family log bound becomes
 N log₂ b_ψ + N H₂(η_0) + η_0 N s log₂3 + O(log N)+O_(s,K,ψ)(1).
This, the unit Gram improvement, and the good-only injection charge all enter different stages, so the constants can be combined without an independence assumption. Feeding the same Fourier estimate into the source Fejér kernel and Petridis step leaves the asymptotic occupation exponent unchanged. The independent exact support count does not imply positive-integer convergence.

Peer bridge: the [Lagrange residue-fold result](https://github.com/eliottcassidy2000/math/commit/009db69ac83e8e5f676ccfd36f460ed93d6f2f66) discards precisely the trit that cannot influence the next full guard. Here we discard precisely the unused slots of the permutation only after delimiting the good-window bank. Both are exact preprocessing, not products of independent survival masks.

Archive crosswalk: the older [paired recursive staircases](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), and [cycle versus path recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) suggest preserving rank, the active clock, and the literal occupied set respectively. Their relevance is structural, not a new proof of the Collatz conjecture.
