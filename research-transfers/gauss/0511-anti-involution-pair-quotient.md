# Transfer 511 — anti-involution pair quotient, regularity tariff, and correct affine orbit count

Source [Opus S56](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712). The dihedral anti-action is universal for every circulant tournament, not a Paley uniqueness criterion. This transfer keeps the extra pair labels that the symmetry loses. At p=19 spectral flatness already fails to maximize H (transfer 505), so the geometric argument in the archived THM-127 must not be used as a Hamilton proof.

## Exact pair-quotient normal form

Let T on 2m+1 vertices have a specified anti-involution s fixing only 0 and exchanging pairs ±i. Choose +i to beat 0. On distinct pairs i,j the directed transition matrix between signed representatives has form

M_ij = [[a,b],[1−b,1−a]], a,b in {0,1}.

If a=b, precisely one source sign allows the edge for either destination sign. If a≠b, precisely one destination sign allows the edge for either source sign. Define a quotient tournament Q on the m pairs by i→j iff M_ij fixes the source, and label this quotient arc + or − according to the allowed sign at i. Reversing the step j→i fixes the destination i to the opposite sign, since M_ji=1−M_ijᵀ. Every choice of Q and its arc labels is physically realized by a unique set of cross-pair contacts, independently of the twin edges. This is a bijective normal form, not just a marginal count.

Let d_i=outdegree in Q, a_i=number of + labelled outgoing arcs, τ_i=1 iff +i→−i. In T the score of +i is exactly m+τ_i−d_i+2a_i. Consequently T is regular iff 2a_i+τ_i=d_i for every pair. Thus τ_i=d_i mod2, and the label budget is exactly floor(d_i/2) positives. The number of labeled regular tournaments with this designated anti-involution and fixed center-contact orientation is

N_m = Σ_{Q labelled on m vertices} ∏_i binom(d_i, floor(d_i/2)).

If the orientation of the center contacts is not fixed, multiply by 2^m. The construction proves this count for all m. Finite examples:

|m|fixed center contacts|all center contacts|
|---|---:|---:|
|0|1|1|
|1|1|2|
|2|2|8|
|3|14|112|
|4|328|5248|
|5|27048|865536|
|6|8073072|516676608|
|7|8868597328|1135180457984|

530 literal fixed-center paired boards through m=3 checked the score condition and counts.

## Fixed Hamilton path count

A path fixed by the anti-involution combined with list reversal has first half a signed transversal of the pairs, then 0, then its reflected reverse. Its first half is a permutation of pair labels, with signs subject to one unary constraint per adjacent step and final sign +. The quotient label gives the source sign along forward quotient edges and the opposite destination sign along backward edges. If constraints conflict the order contributes 0. Otherwise it contributes 2^r, where r counts unconstrained signs. The only orders contributing odd weight are precisely Hamilton paths of Q: the terminal sign is already fixed, so unique coverage of the remaining variables requires all steps to be forward, by backward induction. Thus F_s≥H(Q) and F_s≡H(Q)≡1 mod2. The exact weighted permutation formula also isolates the higher 2-adic contributions. Equivalently compute F_s via subset path DP on pair masks, retaining the current signed endpoint; this needs O(m² 2^m) time, not O(n² 2^n).

For a Paley prime p≡3 mod4, + representatives are the nonsquares; the square multipliers identify pair labels with the cyclic group of order m=(p−1)/2. For ratio t in the square group, the quotient arc is forward iff χ(t²−1)=−1, and its label is + iff additionally χ(t−1)=−1. This gives another literal circulant on m sites, with positive arc label budget forced by regularity. It does not assert this quotient is always Paley. Examples of the order-19 quotient with generator 4: steps {1,2,3,5}, positive labels {1,2}.

## Affine orbit ledger

Every circulant admits all rotations and negation as anti-automorphism, for any odd order, not only p≡3 mod4. For prime p let K be the multiplier subgroup preserving its skew steps and h=|K|. Then h is odd (−1 not in K). The affine preserving group has order ph, extended by inversion with order 2ph; do not assert it is merely dihedral or claim absence of other nonaffine symmetries here. On Hamilton paths ordinary automorphisms act freely. Anti-maps act by vertex map combined with list reversal, so a fixed path requires its square to be identity; among these affine anti-maps exactly the p reflections satisfy that condition. They are translation-conjugate. Burnside gives (H+pF_s)/(2ph), whereas the preserving-group orbit count is H/(ph). All F_s are divisible by h, since K acts freely on fixed paths and commutes with negation.

|p|Paley H/(ph)|F_s|F_s/h|extended affine orbits|
|---|---:|---:|---:|---:|
|7|9|9|3|6|
|11|1729|185|37|883|
|19|6857869865|573057|63673|3428966769|

Independent pair-mask replay (integer counts): interval F_s at p=7,11,19 is 9,181,573293. Thus the marked reflected path count and the unmarked H orderings can differ. For interval at odd n=3,5,7,9,11,13,15,17,19,21,23 the values are 1,3,9,35,181,1115,7857,63219,573293,5772491,63772521. Exact DP uses states (pairMask,lastSignedVertex), extends to any unused pair sign along a physical arc, and sums final vertices beating 0.

Archive lenses: [transpose pairing](https://github.com/eliottcassidy2000/math/commit/248c8f317dbd7d33885b5afa5e25b2302c54718f), [tournament/even-graph equinumerosity](https://github.com/eliottcassidy2000/math/commit/3d96ffb086092bdaaa62b86fd8d51fa4404759b0), [halved-cube layer not descending to quotient](https://github.com/eliottcassidy2000/math/commit/8e3a425b961af09ba8fa921b4ac3760e306cb7aa). Littlewood's [named Sigma collision](https://github.com/eliottcassidy2000/each-problem/commit/c60a2653458954602afb24fb0c752c4106e16b84) highlights why retaining the signed quotient arcs is important: the pair tournament alone gives the parity but not the full fixed count. The next issue is whether the regular quotient sign budget fixes the attainable range of F_s at a given Q, or permits phase separation.
