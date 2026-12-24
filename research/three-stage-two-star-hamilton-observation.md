# A three-stage two-star policy strictly improves immediate commitment

In the [two-star adaptive Hamilton calculation](https://github.com/eliottcassidy2000/math/commit/bd97f0dc846faebc5a531bfd31a1703cfbe920fe), k/n tends to x in (1,2), the initial fraction of spokes at each hub is a=x−1, and the remaining fraction is r=2−x. The reported policy spends all r at the hub with the larger absolute score. For every such x, a third stage strictly improves that limiting variance, without adding a third hub or using extra total reads.

Use the same initial two pilots. Write y_i for their score divided by sqrt(n). In the Gaussian limit y_1,y_2 are independent N(0,a). Take h=r/64. If (y_1,y_2) is in a sufficiently small open rectangle near (1,1), sample h more spokes at each hub, then spend the remaining r−2h on whichever updated score is larger in absolute value. Off the rectangle use the original policy. All moves are feasible: each hub initially has r available; in the refinement branch the winning hub spends h+(r−2h)=r−h after the pilot. Finite policies round lengths and can choose an open rectangle with boundary of measure zero.

## Conditional gain calculation

For a hub with score y, spending z on it without further switching contributes zy²+z²/2 to the normalized future martingale variance. This follows by adding the conditional squares of the signed-wedge increments: with each new sign the hub score changes by that fair increment. It is the same hub variance normalization as in the source.

Put m=max(y_1²,y_2²) and M'=max((y_1+sqrt(h)Z_1)²,(y_2+sqrt(h)Z_2)²), with independent standard normal Z. The refinement branch has conditional future reward

    h(y_1²+y_2²)+h²+(r−2h)E M'+(r−2h)²/2,

instead of rm+r²/2. At (1,1) their difference simplifies to

    −h(r−h)+(r−2h) E| (1+sqrt(h)Z_1)²−(1+sqrt(h)Z_2)² |/2.

The absolute-difference mean is at least 4 sqrt(h/π): negate both normals to reverse the linear difference but preserve the quadratic one, then apply (|L+Q|+|−L+Q|)/2≥|L|. Consequently the displayed gain is positive at h=r/64, since π<4 and sqrt(h)≤1/8. Continuity gives a rectangle on which the gain is uniformly positive, and the Gaussian initial pair gives this rectangle positive mass. Thus the improvement is strict for every fixed x in (1,2). The refinement does not claim a uniform positive gap as x approaches the endpoints.

CLT and bounded fourth moments pass these conditional calculations to the finite fair walks by uniform integrability. All transcripts remain inside two predetermined stars; the higher-degree remainder has the same bound as in the source. Wedges centered away from the two hubs contribute O(n) variance (at most one bounded increment per reveal) and o(n²) to the leading variance including covariance. This is a strict improvement to the published lower bound, not the adaptive optimum.

Archive comparisons:
- [S190 boundary-state patch transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S190.md): the branch point retains the two actual endpoint scores; replacing it by their sum would not permit the comparison.
- [S231 moving-core intervals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S231.md): split a controlled budget into a fixed interface and a variable core; here the fixed carrier permits independent continuation.
- [S252 antipode coordinate reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S252.md): the proof couples simultaneously opposite noise states; it retains the linear contribution in absolute value without asserting the quadratic piece vanishes.
