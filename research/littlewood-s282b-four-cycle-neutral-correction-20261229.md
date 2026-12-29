# S282b: exact four-cycle correction to every tile's neutral probability

Archive [S282b diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). The all-order reflection support equivalence was established in [S282](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2). Here extend the short-tile result of [S276](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2429696709e922535615b243cb3dfedb11ea8e3) to the first correction for every long tile. Uniform chart words fix the directed path 0→…→n−1. Neutral means ordinary tournament isomorphism after reversal, not equal Hamilton count or the converse-merged condition.

## Exact correction theorem

Let e=(i,j) be a free pair (gap j−i≥2). For each unordered pair {k,l} disjoint from {i,j}, form four-site set S={i,j,k,l}. Define legal S to have no fixed outside vertex z with both z−1,z+1 in S. On S take the two directed cyclic orientations of the four-cycle i,k,j,l,i. Let f_S count pinned spine edges belonging to its four adjacent cyclic pairs (not the two antipodal pairs), and C_S∈{0,1,2} count the two cyclic orientations compatible with those pinned adjacent edges. Then
`p_e = 1_{gap≥3} 2^{2−n} + Σ_{legal S} C_S 2^{8+f_S−3n} + O(n²2^{-4n})`
uniformly over all free pairs. The first two displayed terms are exact probabilities of the disjoint union of twin-transposition and four-cycle witnesses. In particular
- gap≥3: `p_e = 2^{2−n}+(256 n²+O(n)) 2^{-3n}`;
- gap=2: `p_e = (1024 n+O(1))2^{-3n}`.
Thus the long/short ratio is asymptotic to 2^{2n−8}/n, uniform in both tile positions. Leading equality among long gaps does not imply identical finite probabilities; the four-cycle term records all the pinned local contacts.

## Proof

A permutation witnessing neutrality must have exactly one even vertex cycle, and e joins antipodes of that cycle, because signed unordered-pair orbit products are negative precisely on antipodal pair orbits of even vertex cycles; a single flip changes exactly one orbit parity. See S276 for the full signed-orbit rank argument.

If the even cycle has length two, for every other vertex in an odd cycle its contacts to i,j are equal: the cross orbit period is determined by gcd(even length, odd length), which is odd and divides the half even length. Thus the endpoints are actual external twins, regardless of other odd cycles. The twin event is exactly realized by the ordinary transposition. Its chart probability is 2^{2−n} at gap≥3 and zero at gap2 since the intervening vertex has pinned opposite contacts.

If the even cycle is the sole moved cycle and has length four, its support S has two cyclic orientations about the fixed antipodes. Its four adjacent cyclic edges must all form one directed cycle (an orbit with no flipped edge); its two antipodal chord bits can be arbitrary subject to their pins. One of the two rotation directions then gives the single defect at e, depending on the relation between the antipodal bits and the cyclic orientation. Every outside vertex must see all four vertices identically. If outside z lies between support neighbors z−1,z+1, the opposite pinned contacts violate this. Otherwise each outside vertex has at most one pinned contact, and the equality costs exactly 2^{-3} with or without that pin. Within S the number of free adjacent cyclic bits is 4−f_S, and there are C_S compatible directed cycles. The probability is exactly C_S 2^{-3(n−4)−(4−f_S)}. Pinned antipodal chord bits add no constraint because both choices of rotation direction are allowed.

The events for distinct four-cycle supports are disjoint: if k belongs to one support but not another, the internal directed cycle forces k to have opposite contacts with i,j; being outside the other support forces them equal. The twin event is disjoint from every four-cycle event for the same reason. All other neutral witnesses not already accounted for have even cycle length at least four, support size s≥6, and s−c≥5 moved-cycle rank parameter. For 6≤s≤23, the cross-pair equality rank ≥5(n−s), conditioning at most 2s spine bits and counting at most n^s permutations gives O(n^{23}2^{-5n})=o(n²2^-4n). For s≥24 apply R≥sn/4−s/2 (full pair-orbit rank) and factor n^s2^{2s}; summing the geometric tail gives o(n²2^-4n). This is exactly the previously reviewed uniform rank estimate; no overlapping support effects were discarded in the main terms.

For long gap, among binom(n−2,2) prospective S, all but O(n) have pairwise site separations at least three: the fixed e already does, while either added vertex being close to any other eliminates only O(n) choices on the line. Each generic S is legal, f_S=0 and C_S=2, so contributes 2^{9−3n}. Each exceptional S contributes at most 32·2^{8−3n} (a uniform crude constant), hence O(n) total coefficient error. The leading coefficient is 512·(n²/2)=256n². For gap2, the intervening vertex must be in any legal S; the earlier S276 exact sum gives the 1024n+O(1) coefficient. Dividing the two leading terms proves the ratio.

## Exact finite replay

Canonicalize every chart word at n=4,5,6,7 through its complete directed Hamilton order list. For each free e count actual neutral words (ordinary class), compare against twin plus four-cycle exact probability times chart size, and verify nonnegative residual. Total actual counts across short versus long tiles:
- n=4: short 8 across 2 tiles; long 2 across 1 tile (8 chart words).
- n=5: short 16 across 3; long 24 across 3 (64 words).
- n=6: short 92 across 4; long 436 across 6 (1024 words).
- n=7: short 424 across 5; long 10584 across 10 (32768 words).
At n7 the exact empirical long/short ratio of per-tile probabilities is 10584/(2·424)=12.481132…; the rounded archive 0.2% versus 3.2% does not give an exact 16-fold ratio. For the n7 farthest tile 06, the twin count1024 plus four-cycle count16 predicts all 1040 neutral words, whereas tile 15 has 1024+64+8 actual. Short tile 02 has 64 four-cycle words and 10 additional. These examples explicitly separate leading twin rate from the support-geometry correction.

Three archive lenses: [short-tile leading suppression](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2429696709e922535615b243cb3dfedb11ea8e3), [signed-orbit symmetry transport](https://github.com/eliottcassidy2000/proven-conjectures/commit/473977b910163f718948209347a9521fd2be2fce), and [transitive-star tile classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2). The leading long-gap rate is insensitive to location, while the exact correction retains the named four-site contact diagram. No conclusion about quotient automorphism tower or general Chan–Pak.
