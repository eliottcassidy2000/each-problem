# The ordered cover polynomial does not close the physical flip variance

This answers the second-moment question in the [all-order first-moment generator](https://github.com/eliottcassidy2000/each-problem/commit/827c7dc0fb4270dd789e3885bec2007b4ff9bcd3). Let Δ denote the unnormalized sum over all physical one-arc flips. Write S(T)=sum_e (H(T^e)−H(T))². Two strong five-vertex boards have identical full P(q), identical drift, but different S. Five is the first possible order, even without the strong hypothesis.

Use lexicographic arc slots on 0,…,4, bit 0 forward. Reverse only 04 in the first board (mask 8); reverse 02 and 04 in the second (mask 10). Both retain the spanning cycle 0→1→2→3→4→0. Both have H=9 and P(2)=84, hence ΔH=−6. In degree five the pack formula has P(q)=q⁵+2c₃q³+2c₅q, since two nontrivial disjoint odd cycles cannot fit. Evaluating the two given values yields P(q)=q⁵+6q³+2q for both.

In arc order the two flip residual rows are
```
 8: −4, 0, 2,−8, 0,6,2,0,0,−4       S=140
10: −6, 0, 0,−6,−4,4,4,2,4,−4       S=156
```
Normalizing by ten arcs gives respective second moments 14 and 78/5; subtracting the same squared mean detector leaves variance gap 8/5. Exhaustive exact subset DP on all 1, 2, 8 and 64 labeled boards at orders 1–4 gives respectively 1,1,2,3 distinct ordered-cover keys with no second-moment collision. At those orders the keys are H and P(2), sufficient by the same pack formula. At order five all 1,024 boards give eight keys; the two strong boards above are an explicit collision. Replay: count each directed path on each subset by end-vertex DP; sum H(S)H(V∖S) for P(2), with H(empty)=1; then enumerate all physical arc flips.

## Exact growth by appending a transitive suffix

If X is the strong founder and C_k the transitive tournament of size k, direct every arc from X to C_k. The full polynomial is q^k P_X(q) by the pack formula, so the two padded boards are still equal in all P(q). The padded boards are not asserted strong. For a founder x define D_x as its ordered two-path covers with the second path nonempty starting at x, and e_x as its paths ending at x. For y at position j (starting at one) in the suffix, reversing x→y changes H by
```
2^(j−1) D_x − 1[j=1] e_x.
```
A new Hamilton path uses its single return y→x, has a founder path before the first suffix run (possibly empty), then a founder path starting at x, then the remaining suffix. Exactly the j−1 earlier suffix sites can be allocated to the first run, independently. The lost paths used x→y and require y first in the suffix. Flips entirely in one shore factor through the fixed other shore; in particular the suffix-only contribution agrees for the two boards.

The respective (D_x) arrays are (15,25,16,10,9) and (11,21,23,11,9); (e_x) are (1,1,2,4,1) and (1,1,1,3,3). Thus the differences in sum_x(D_x−e_x)^2 and sum_x D_x² are 16 and 6, so the padded unnormalized second-moment gap is 24+2·4^k for k≥1 (and 16 at k=0). This is an exact infinite separation, not an asymptotic equation for the full flip distribution.

Archive analogies: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) suggests retaining both D and e on the first suffix contact; [arc-count failure](https://github.com/eliottcassidy2000/math/commit/a3c9c41548ab470a7f5427cdf2202b892f217fc2) distinguishes a named residual from its aggregate; [moderate-band robustness audit](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) separates a first-moment identity from a uniform error claim.
