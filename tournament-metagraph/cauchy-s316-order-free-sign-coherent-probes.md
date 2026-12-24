# S316: order-free signed probes at the same local clock, with a uniform separation margin

Source [S316 neutral mirror bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/NEUTRAL_BANK.md), [sequential reentry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SEQUENTIAL_REENTRY.md), [shared-apex formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/APEX_FUSION.md). The archive's positive probe has mixed signs and requires a right-to-left order for provably positive reentry. We find two new six-site probes with the SAME h,Q(2), whose signed responses are componentwise coherent. Either sign works at any chosen unprobed left site in ANY adaptive order, even after arbitrary earlier material probes.

The local cyclic-five core is R=(24,17,3,6,12). Its cut is either U=3 or U=5 in old outgoing-bit notation. Add p in that same ordinal block, with a specified outgoing mask to the five local sites, preserving all old arcs. Let a=1 iff the common apex beats p. For the six-vertex enlarged block denote h=H, q=Q(2), and raw responses (s,S,e,E,b) = (S_U(0),S_U(1),E_U(0),E_U(1),B_U(0)), as in S316's definitions. We give both cuts the same new arcs to p; the only change is the inherited local cut.

## Literal sign-coherent probes
Positive probe: p outgoing mask 11 (beats 0,1,3), a=0 (p beats apex). The exact responses are
 U=3: (13,112,25,232,71)
 U=5: (14,127,28,253,99),
 h=43, Q(2)=424 in both.
Thus Δ=(1,15,3,21,28), all positive.

Negative probe: p outgoing mask5 (beats 0,2), a=1 (apex beats p). Exact responses
 U=3: (19,178,21,184,97)
 U=5: (18,164,19,167,78),
 h=43, Q(2)=424 in both.
Thus Δ=(−1,−14,−2,−17,−19), all negative. Notice both use one new actual vertex and the same local h,q clock; their baseline endpoints differ, and we do not equate those baselines.

These are subset-DP identities, not fitted path totals. Exhaust all 32 outgoing masks and both apex directions. For each internal graph compute Hamilton endpoint counts on every subset, then S_U(1)=Σ_{nonempty I} start_U(I)H(I^c), E_U(1) analog, and B_U(0)=Σ end_(U^c)(I)start_U(I^c), with H(empty)=1 and no distinguished path on an empty set. This uses literally the archived local responses. The archived mask30,a0 returns its original vectors (8,93,24,231,69),(9,94,23,226,69) as an independent check. The 64-probe census gives 19 sign-coherent positive probes satisfying Δb/h>2/15. Among such one-vertex probes the largest local compensation margin is 28/43−2/15, attained by mask11,a0 and mask18,a1 (duals).

## Arbitrary-order signed reentry theorem
Compare two completions of the same fixed-weight mirror word, agreeing at all previously probed positions. Hold all old modifications fixed. Flip the chosen left site's bit from3 to5, with compensating changes among unprobed mirror sites. The exact normalized one-apex count formula of S305 expresses H/∏h_i as a sum with NONNEGATIVE coefficients of all raw endpoint responses divided by h_i, their allowed products, and the positive q_i/h_i clocks. Across the chosen new probe, h_i,q_i are fixed. Every term involving its start/end status changes in the same direction as its response vector, because the other endpoint factors are nonnegative. The direct mixed b_i term changes by Δb/h. Among all other unprobed individual sites, the signed change has net −1 at fixed mirror weight (the changed mirror half contributes one, compensating other pairs contribute an even negative total). Each unprobed change contributes exactly 2/15, and all its other responses are unchanged, even with arbitrary earlier fixed probe enlargements. Therefore their exact total compensation is −2/15.

For the positive probe,
 Δ(H/∏h_i)≥28/43−2/15=334/645>0.
For the negative probe,
 Δ(H/∏h_i)≤−19/43−2/15=−371/645<0.
No forward/backward order condition remains. The inequalities hold for every allowed completion pair, because all terms are physical endpoint itineraries with nonnegative counts, not independent estimates. The two signs retain identical h,q and size, and each selected branch still has persistent full-Q/named-apex neutrality over its unprobed completions by S316's sequential reentry theorem. This is a concrete arbitrary-order refinement of that theorem.

Consequently any one-bit reveal has a deterministic absolute count gap ≥(334/645)∏h_i for the positive polarity (≥(371/645)∏h_i for negative), with the product over the actual current enlarged blocks. This also gives a certified tolerance of half that margin for an additive error in a count read, without making a claim about a physically noisy tournament. Read whichever bit is needed next and choose either polarity independently.

## Exact query cost within this single-site grammar
For a fixed d-bit word of known weight k, 0<k<d, the worst-case number of such probes needed to recover the entire word is exactly d−1. Each probe reveals its chosen bit; all completions among unrevealed sites remain neutral in the maintained full profile, so one cannot distinguish any two such completions through that bank of existing reads alone. An adversary may keep one bit of each value unobserved until only two sites remain. Conversely d−1 probes leave the last bit dictated by weight. Under a uniform prior on fixed-weight words, adaptive site order offers no improvement in expected number of single-bit reads by exchangeability. The final unprobed monochromatic run has mean (d−k)/(k+1)+k/(d−k+1) (the two expected counts of zeros after the last one and ones after the last zero, from uniform stars-and-bars gap distributions). Thus the exact expected probe count is d−(d−k)/(k+1)−k/(d−k+1). This lower bound is only for the maintained single-site revealing protocol, not arbitrary batch exterior probes.

## Three archive axes and peer companion
S313 independent port switches, S305 seven-statistic exact fusion, S312 anchored chart recognition supply the older roots. KPS's near-transitive selector with two distinct real endpoint registers and Fermat's marked-cut p-adic phase classification both separate an actual receiver from its scalar output. The S315 endpoint counterexamples emphasize why an unmarked change in read order cannot be assumed legal: the present coherent response proof expressly supplies every physical order.

One can now prescribe the read order and sign without losing the reusable neutral fiber. Its exact output magnitudes are still not freely selectable, so arbitrary target cancellation and Chan–Pak remain open.
