# Worpitzky color gas: exact coupling beneath the polynomial

Historical [S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) finds the graded Worpitzky expansion. Write F_T(x)=Σ forward-count x^f (reversal makes the direction convention immaterial). For an integer q≥1 define
Z_T(q)=Σ_{colorings c:V→[q]} ∏_{j=1}^q H(T[c^{-1}(j)]),
with empty path count1. Then
Z_T(q)=Σ_{odd-cycle packs P}2^{|P|} q^{n−2s(P)}.
Indeed expand H of every color fiber by OCF; every packed cycle must be monochromatic and may be assigned one of q colors independently, as may each remaining singleton. Each packed cycle of length l removes l−1 independent color blocks.

The coefficient of x^m in F/(1−x)^n is exactly Z_T(m+1)−Z_T(m). To see it directly, allow a nondecreasing sequence of color labels along a permutation, strict wherever the adjacent arc points forward. On each equal-color block the permitted paths are in the converse tournament; their number is H of the induced board by reversal. Requiring at least one occurrence of color zero subtracts Z_T(m) from Z_T(m+1). For a permutation with f forwards, this difference is binom(m+n−1−f,n−1), the coefficient from the denominator. Thus the full Worpitzky polynomial is a sum of differences of powers weighted by actual packs.

**Exact stochastic representation:** sample a pack P with probability proportional to 2^{|P|} q^{n−2s(P)}. Color its n−2s(P) blocks independently uniformly, and copy a block's color to its vertices. The resulting distribution on colorings is precisely proportional to ∏ H(T[color fiber]). Conditional on P, occupancy has the ordinary boxes distribution with that reduced number of balls. In particular for distinct u,v,
Pr(c(u)=c(v))=1/q+(1−1/q) Pr(u,v lie in the same packed cycle).
The expected number of occupied colors is E_P[q(1−(1−1/q)^(n−2s(P)))]. Higher named color collision probabilities follow by contracting the prescribed equality graph on the sampled blocks; unlike scalar Worpitzky coefficients, they can read which vertices share packed cycles.

This gives a physical probabilistic interpretation of the [typed pack rank](https://github.com/eliottcassidy2000/each-problem/commit/601078b1bff9b44031e6c0353191543c2ee2e82c) and [marked master occupancy](https://github.com/eliottcassidy2000/each-problem/commit/12697da3a923736f90a478cd5f40379a14696a95). It is a finite exact color-packing law, not a claim of independent color labels under the weighted distribution.

Replay: 24 exact color-bank totals on transitive/single-triple founders n=1..6,q=1..4, checking the named pair probability wherever n≥3.
