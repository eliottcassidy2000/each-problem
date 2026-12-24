# March 7 opus S35: exact marked position characters in every degree

[Historical S35](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061) proved the degree-two position character and left higher degrees open. The [marked cut polynomial](archive-mar06-opus-s27-marked-trace-parity.md) and [signed-forest expansion](archive-mar06-s25f-signed-forest-trace.md) together give an all-order proof.

On an odd number n of vertices, put an independent ±1 sign on each unordered edge relative to a fixed label order. Let H be the Hamilton count and D_v(z) count Hamilton words with weight z to the zero-based position of v. Fix a Walsh support F of size k. If F cannot occur among consecutive pairs of a vertex word, its coefficient is zero. Otherwise F is a linear forest including singleton blocks. To compute its coefficient in D_v(z), contract its paths to b=n−k named blocks and sum over their orders and two orientations per nontrivial block, with each contribution multiplied by 2^(1−n), the product of traversal signs on F, and z to the resulting position of v.

Reversing a nonmarked block of odd edge length changes only the sign, so all such supports vanish for every z. At z=−1, reversing the entire word preserves the position sign when n is odd, and flips the traversal sign when k is odd, so those degrees vanish too. It follows that a nonzero alternating position read is possible only when all blocks have even edge lengths: if the marked block alone had odd length, k would be odd and full reversal would cancel it. Conversely, for all-even blocks the traversal sign is the same for every allowed block order and orientation.

For an all-even support let L be the number of vertices in v’s block, and let a be the offset of v in one orientation of that block. The other offset L−1−a has the same parity. Because every block has odd size, the parity of the absolute position of v is the parity of a plus the number of preceding blocks. Each block rank has the same (b−1)! permutations; since b is odd, their alternating sum is one copy of (b−1)!, instead of the b! copies in the ordinary coefficient. Thus exactly
    D̂_v(−1)[F] = (−1)^a Ĥ[F]/(n−k).
The sign set consists of the odd-offset vertices in each path, exactly k/2 vertices total. Singletons carry no sign change. This resolves every even degree at odd n.

There is a more informative exact read before putting z=−1. Let L_i denote the sizes of the other blocks. Then for each surviving even support,
    D̂_v(z)[F]/Ĥ[F] =
    ((z^a + z^(L−1−a))/2) ·
    Σ_(J subset of other blocks) |J|!(b−1−|J|)!/b! · z^(Σ_(i in J)L_i).
The factorials count the actual orders with exactly J before the marked block. Evaluating at 1 gives the ordinary coefficient; evaluating at −1 forgets the sizes precisely because they are all odd. In contrast, intermediate coefficients generally require the named block sizes, not merely total k.

The peer’s fixed-feedback extremal argument also separates consecutive and disjoint edge-pair terms; here that distinction is exact at every Walsh degree. [The marked endpoint forest formula](archive-mar06-opus-s23-endpoint-forest-coefficients.md) separates a different pair of marked paths and should not be identified with this shared-vertex statistic.
