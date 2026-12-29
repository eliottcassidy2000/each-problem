# Fast clusters preserve a nontrivial three-way correlation

Source: [July 1 S27](https://github.com/eliottcassidy2000/math/commit/5ba04980206692e2ae9ce2f0504da4f2be46d938), large-speed equidistribution and finite census. For a fixed finite union L of intervals and fixed nonnegative integer offsets d_j, the safe mass for speeds W+d_j on L tends to
∫_L ∫_0^1 ∏_j 1[||u+d_j t||≥h] du dt.
This is not generally (1−2h)^r |L|.

Proof with explicit error: divide [0,1] into W cells of length 1/W. Replace t in d_j t by the left endpoint, keeping u=Wt mod 1 exact. On each cell the possible discrepancy lies in at most two boundary intervals of total length at most 4d_j/W in the u-coordinate. After summing cells this costs at most 4Σd_j/W. Cells meeting a boundary of L cost at most 2N/W for N component intervals. Applying the same frozen approximation to the double integral gives absolute error at most (8Σd_j+4N)/W. No mixing assumption is needed.

For L=[0,1], d=(0,1,2), h=1/14, let x=u, z=u+2t. Haar measure maps to independent uniform endpoints x,z, with two equally likely midpoint lifts y=u+t. The three dangerous events each have mass P=1/7 and each pair P². Given x,z in (−h,h), precisely one of the two midpoint lifts is in that interval. Thus the triple mass is P²/2=1/98. The safe limit is 1−3P+3P²−P²/2=61/98, rather than (6/7)^3=216/343. In particular separated large absolute speeds are not necessarily independent; fixed differences retain a resonance. This supplies a concrete caution on the structural cap needed to turn a bounded census into an all-height result.

The shared-phase approach in [unequal-gap fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) restricts t to a window; the same elementary freezing estimate applies there. No general 11-core lower bound is claimed.
