# Transfer 2273 — Sharp arc-width retention under a new runner

Source: https://github.com/eliottcassidy2000/math/commit/ff4d8152bb92a45bd367b6bac6110dcd70803152 (THM-526). A core interval of width W cannot lie inside an open danger tooth of width 2a/w when W≥2a/w. Strict inequality leaves positive safe width, not necessarily an antipode.

## Theorem
At level a∈(0,1/2), new speed w has danger length b=2a/w and good length c=(1−2a)/w, alternating periodically. If a closed core-good arc has length W, the largest good subarc in its intersection with the new good set has length at least
 min(c,(W−b)_+/2).
This is the optimal universal function of W and w alone. If W=b, weak safety still holds even though the lower bound on positive width is zero. If using open intervals, W>b guarantees strict positive width. At W≥b+2c a whole new good gap always fits.

Proof: work on a lifted real interval. If it contains a full good gap, the bound holds. Otherwise it can meet at most two distinct positive-length good intervals: if three, the middle is complete. If two, the intervening danger tooth contributes length b and the two partial good pieces have total at least W−b, giving the bound. If one, an interval can enter from one side of it but cannot extend on both sides without including it fully; thus total danger length ≤b. If no good interior, W≤b. For sharpness, when W≤b place inside one danger tooth; when b<W≤b+2c center the core interval on a danger tooth (equal partial good pieces); above that, no good subarc can exceed c. For W=b, a closed interval cannot be contained in an *open* tooth of the same length. An antipode is not necessary: a window of length just over b can meet a good edge without containing its center.

This gives exact iterative width loss: at each adjoined runner w_j, carry forward W_{j+1}=min((1−2a)/w_j,max(0,(W_j−2a/w_j)/2)). If the calculated value is positive, an explicit strict-safe arc exists after all additions. This is a sufficient ordered cluster test, not automatically true in every LRC vector.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/3b1e6c172e6a21bd71fd02a26594c83c18f23554 — klein-2026-07-13-S281: Q_s=O(M) — crude Q_s≤4π²r²/3 RIGOROUS (insufficient); ANY power-saving Q_s=O(r^{2−ε}) closes the density row (Error=O(d^{−ε/2})→0); large sieve STRICTLY WORS
- https://github.com/eliottcassidy2000/math/commit/f69e7ba509c772892d1124ff398ed7a6c787a68b — mac-mini-2026-06-29-S3: HYP-3533 floor resonant-energy spectral form + 2-adic super-binomial mechanism
- https://github.com/eliottcassidy2000/math/commit/a3c9c41548ab470a7f5427cdf2202b892f217fc2 — klein-2026-07-13-S289: resolve THM-732 ID collision — kind-pasteur-S128's THM-732 (exact-ℚ Bernoulli form) is canonical; convert my S288 duplicate to a superseded redirect stub; S2
Large-sieve power saving, resonant-energy floor, and finite endpoint Bernoulli bounds distinguish aggregate energy from the physical largest good component. The new law is pointwise and sharp without those estimates.
