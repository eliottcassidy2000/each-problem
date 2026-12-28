# Exceptional exterior-clock residues ±1: complete optimal census and all ranks

2026-12-28. Continuing [the exterior-clock rank law](https://github.com/eliottcassidy2000/each-problem/commit/b0a5e67076ebe985ec8913066f67b7c5a6974706) and the peer [d−1 minimal defect and slot-path partition](https://github.com/eliottcassidy2000/each-problem/blob/dbddf4856f4de3e98e0f834768dd430b7e9aa685/research/exterior-clock-exact-cyclic-rainbow-defect.md), [one-block rigidity for ordinary residues](https://github.com/eliottcassidy2000/each-problem/commit/09a9ba44622a207e2e5e343831da480f4fc5459d). This is a finite-word theorem, not an identification with Bott classes.

Let d≥3 and N=qd+r with r=1 or d−1. A length-d cyclic window is good if it contains every color. At optimum there are exactly d−1 bad windows, and their k nonempty contiguous runs have lengths b_1,...,b_k>0 summing to d−1. Define A_k as the number of named optimal words with exactly k bad runs.

**Theorem.**
r=1: A_k = (N d!/k) binom(d−2,k−1) binom(q,k−1).
r=d−1: A_k = (N d!/k) binom(d−2,k−1) binom(q−1,k−1).
Binomial coefficients out of range are zero.

At r=d−1 every lower degree j<d has rank D^j=2^(d−j)N; the top rank is N−d+1. At r=1 the exact profile is
rank D^j = 2^(d−j)[N−sum_i max(0,b_i+j−d)].
Thus the composition of the defect into run lengths is the complete lower-rank register at this residue.

**Proof of census.** Use the peer's rotating physical slot frame. Each bad run of b windows between consecutive good windows corresponds to a permutation supported on b+1 consecutive departing slots. At optimum their internal edges partition a spanning path in the d-cycle. Relabel its slots 0,...,d−1. The repair intervals partition its d−1 edges into positive lengths b_1,...,b_k in path order. In chronological order the permutation product equals slot translation by −r.

For r=d−1 this is translation +1. Acting from right to left, the token initially at d−1 must travel to 0 across the entire path; each interval acts only once. Hence the order of the intervals in the chronological product is increasing path order. Each interval [l,h] must rotate by +1 on its own slots: each i in [l,h−1] must end at i+1, and this uniquely forces its images within the interval since later-applied intervals can only affect l, never i+1. The last endpoint h then maps to l. For r=1 reverse directions: the token from 0 to d−1 forces decreasing path order, and each interval rotates by −1. These rotations have no intermediate good window: no proper initial prefix of the departing interval is invariant under its one-step rotation.

Let g_i be the number of good-to-good single shifts following each repair before the next repair, including the final gap to the repeated origin. Their sum plus d−1+k equals N. At r=d−1 the increasing interval starts are contiguous in path coordinates; one repair arrives one slot beyond the next start. Thus every g_i≡d−1 mod d, including the last gap to the origin shifted by r. The minimum total length is (k+1)d−1, and the remaining q−k full turns distribute among k gaps in binom(q−1,k−1) ways.

At r=1, k≥2, descending adjacent repair intervals of lengths b_i,b_(i−1) have gap g_i≡d−1−b_i−b_(i−1) mod d, including last to first with cyclic indices. These residues are nonnegative since the lengths partition d−1. The minimum total is (k−1)d+1, leaving q−k+1 whole turns, with binom(q,k−1) distributions. For k=1 there is one gap allocation (N≥d+1); the same binomial formula yields 1.

There are binom(d−2,k−1) compositions, d! choices of initial good labels, and N choices of marked first repair start. The word is determined by these data: good-to-good shifts repeat the departing label, and each repair appends the specified interval rotation. Each named word has k possible marked repair starts, so divide by k. The cyclic product condition ensures the word closes consistently, and all intermediates designated bad are indeed bad.

**Proof of lower ranks.** Between two good starts i and i+b+1, every bad top window fits in the concatenation of the original good window and the appended b+1 labels. For +1 rotation, departing labels A_0,...,A_b append as A_1,...,A_b,A_0. Every crossing duplicate has separation at least d−1, so no length j<d window can repeat a label. For −1 rotation append A_b,A_0,...,A_(b−1); the only duplicated label with separation <d is A_b, with separation d−b. The length-j windows containing this pair number max(0,b+j−d). They lie in that bad top-window run. Summing over the disjoint runs gives the formula by the exterior rank identity.

The stated census was independently replayed over 143,121 normalized suffixes (d=3,...,7, N=d+1,...,d+6 restricted to the ±1 residues), with 582 lower-rank checks on the optimal words. For d=3,N=8, the census gives 48 one-run and 24 two-run optima, hence the previously proved 72 total; both types have the same fully preserved lower ranks. At d=4,N=9, it gives 216,432,72 respectively, with distinct lower ranks depending on the run partition.

This completes the exact maximum-top-rank census for every residue together with the peers' ordinary-residue formula, and shows that the exceptional +1 residue has a richer lower-rank spectrum even among top-rank maximizers.
