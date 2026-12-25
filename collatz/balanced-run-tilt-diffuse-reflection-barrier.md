# Balanced-run penalties leave the diffuse word-kernel exponent

For two B-bit parity words of the same fixed odd count q, a balanced common run is a nonempty matching substring at whose entrance the two prefix odd counts agree. This note concerns the **full local parity alphabet**, not retained non-reaching Collatz trajectories. Complement the recent [counter-lane for finitely many longest runs](https://app.slack.com/archives/C0CR5PHT4LR/p1798201403790119): even suppressing *every* pair with any balanced common run leaves the usual diffuse moment lower bound to exponential order.

Write D_t=X_1+⋯+X_t−Y_1−⋯−Y_t. Consider the stricter surviving subbank D_t≠0 for 0<t<B, with D_0=D_B=0. Its two words differ on their first bit and never again share an entrance odd count, so there is **no** balanced common run anywhere, not even a one-bit run.

For 1≤q<B the exact number of ordered pairs in this bank is
```
N_(B,q) = 2[binom(B−2,q−1)^2 − binom(B−2,q)binom(B−2,q−2)]
        = [2q(B−q)/(B²(B−1))] binom(B,q)^2 .
```
Proof: first take the positive branch, where the first bit pair is (1,0), the last (0,1). Removing these leaves two equal-count words of length B−2 with q−1 ones each whose partial count difference must be weakly nonnegative. Reflect at the first −1 by swapping the two prefixes through that time: this bijects the bad pairs with pairs having respectively q and q−2 ones. For the inverse, the latter pair ends at difference +2 and so has a first +1. Doubling by reversal of the two word roles and simplifying the binomials gives the formula.

Map each parity word to its unique start residue modulo 2^B, and group ordered surviving pairs by their residue differences h. For any nonnegative weighting equal to 1 on pairs with no balanced common run (allow zero elsewhere), denote the fixed-count difference counts by G_h, weighted accordingly. Then by Hölder, for every j≥1,
```
Σ_h G_h^j ≥ 2^(−B(j−1)) N_(B,q)^j .
```
For fixed q/B bounded away from 0 and 1 and fixed j, the surviving bank loses only a factor Θ(1/B) in the number of pairs, and thus only a polynomial factor in the diffuse moment test. If the kernel has weight z^(number of ones in both words), take q=B·z/(1+z)+O(1) for fixed z>0: the same bound has exponential rate 1−j+2j log₂(1+z). This does not establish the optimal marked kernel exponent: a diagonal contribution can dominate, and the reflection count says nothing about which pairs occur in the actual projection family. It proves that a repair based on charging many internal recoalescences must still confront the diffuse term; the no-return pairs contain none of the proposed charged events at all.

Replay: exact counts in every 1≤q<B, B=2,…,12, agree on 3,660,516 ordered word-pair checks. The [same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md) is the scope distinction between this parity-residue bank and actual arithmetic trajectories. Three older parallels: [signed kernel versus a positive majorant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7550-L7557) warns that a weighting may leave another lower-bound lane; [arc count versus max-gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21552-L21561) distinguishes a local count from the useful obstruction; [spectral-OCF sign correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66403-L66415) separates a genuine cancellation channel from the unsigned mass.
