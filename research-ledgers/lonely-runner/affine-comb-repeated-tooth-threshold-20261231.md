# Exact repeated-tooth threshold for affine bad combs
Transfer July 5 S7 (HYP-4115), [actual LRCGapLadder.lean](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCGapLadder.lean), 264 lines read through EOF. The archive uses one density-plus-fee estimate for each peeled runner. Here the repeated-tooth obstruction gives a different, sharp geometric regime and stronger conditional ratio rungs.

Let 0<h<1/2, W finite multiset of positive distinct speeds, arbitrary offsets alpha_w. The open bad comb of w is {t:||wt+alpha_w||<h}. Each component (tooth) has width ell_w=2h/w, two consecutive teeth separated by closed gap of length G_w=(1-2h)/w. Let T=sum ell_w, V=max W.

## Exact universal no-repeat criterion
For EVERY choice of offsets, no connected component of the union contains two teeth of the same named color iff
V sum_{w in W} 1/w <= 1/(2h), equivalently T<=1/V.

Sufficiency by induction on number of colors. Condition is hereditary. If a union component contains two teeth of some i it must contain the full closed gap between two consecutive i-teeth; no i-tooth can cover that gap, including endpoints. The union of all other colors must contain the gap in a single open component. By induction its length is <=T-ell_i, and must strictly exceed G_i because the whole closed gap lies in an open interval. But T<=1/V<=1/w_i yields T-ell_i<=G_i. Contradiction. Thus each component uses at most one tooth per color, length <=T.

Necessity for the universal-offset assertion: if T>1/V, the sum of other tooth widths exceeds G_V. Prescribe one tooth of each other color as an open interval, choosing its center by its independent offset. They can be arranged end to end with tiny overlaps to cover the entire closed gap between two consecutive V-teeth. The union component then contains both V-teeth. This is a constructive sharp threshold for possible repeated colors, not a claim that the unshifted bank must realize the repeating configuration.

In the compact regime the supremum over offsets of longest component length is exactly T: place one tooth per color nearly end to end with arbitrarily small overlaps. Induction supplies the upper bound. If at least two colors are present, equality cannot occur for a connected union of open teeth, since intervals must overlap by positive length to join. The criterion is also valid for real positive speeds.

## Gap ladder application (conditional on smaller-runner citation)
At h=2/25 compactness reads V sum 1/w <=25/4. For f>=2 a sufficient speed-ratio gate is V/min W <=21/[4(f-1)], since V sum 1/w <=1+(f-1)V/min W.

If f largest speeds satisfy the compactness test, and the complementary 12-f speeds (largest B) have threshold-beta=1/(13-f) witness, their safe closed window length L>=2(beta-h)/B must fit in one bad union component. Therefore in a no-2/25-point family
sum_{peeled w} 1/w > (beta-h)/(hB).
In particular min W < [hf/(beta-h)]B.
The conditional compact block ratios for f=1..6 are 24,44/3,12,72/7,80/9,84/11. Compare the old density-plus-fee bounds about 65,69,86,133,573 for f2..6. For f4,5,6 the easy within-block ratio gates are 7/4,21/16,21/20. The harmonic compactness test can succeed beyond those gates, since it uses the full reciprocal sum. Nothing here closes seven arbitrary fast runners (compactness then fails even for equal speeds), nor noncompact tails; the other density and overlap tools remain needed.

## Exact replay
476 random compact affine integer speed banks tested, 56574 connected components intersecting [0,1], 253605 tooth intervals generated on a larger window to include wrap. All had at most one tooth per color and length <=T. Intervals represented on integer denominator lcm(25*w), offsets in (1/25)Z mod1, merged ONLY on strict overlap (not merely touching open endpoints). 8 noncompact banks skipped; repeated colors within a bank deduplicated before testing. The all-offset theorem is proved above, not inferred from this sampling.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). [Peer strong-pair forest](https://github.com/eliottcassidy2000/each-problem/commit/57f4c92558006121e88a2f9ad034e2c6e38e410c) exploits pair overlap in a different, noncompact regime. The no-repeat threshold is an exact arbitrary-offset statement, not a global lonely-runner or gap proof.