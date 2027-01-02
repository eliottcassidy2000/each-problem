# Sharp cellwise sector total variation and exact clock independence

Archive transfer 2487. Source [KPS S31c](https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70) and original [message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-244-from-kind-pasteur-2026-06-22-kps-s31c-your-ly-route--my.md); actual [LRCMarginalUniform.lean](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lean/TournamentH7/TournamentH7/LRCMarginalUniform.lean) read through EOF. It proves the upper marginal atom on the unit period via a w-fold cover. The remaining joint decorrelation is not entailed by that marginal. Here is a sharp vector (all events at once) interval bound, the exact grid criterion for cellwise independence, and a multi-clock scale-separation test. No Lean build.

## Sharp single interval

Fix q>=2 equal sectors, an integer w>0 and a base interval I of length L. The unnormalized mass vector m_j(I)=length of {x in I: frac(wx) in sector j} has total mass L. Let r=frac(wL), K=floor(qr), u=qr-K (u=0 if r=0). Then

    (1/2) sum_j |m_j(I)-L/q| <= [K(1-r)+max(0,u-r)]/(q w).

To see this, remove complete phase periods. The remaining arc of length r has sector-intersection lengths whose sum is r. As its initial phase rotates, these lengths are piecewise affine, with breakpoints exactly when either endpoint meets a sector boundary. The absolute-deviation sum is convex on each affine piece and is maximized at a breakpoint. At a boundary-aligned endpoint the arc contains K full sectors and at most one partial sector of length u/q; the remaining sectors are empty. Summing positive deviations gives the displayed formula. This maximum is attained for every r by a boundary-aligned starting phase.

On each r segment [K/q,(K+1)/q], the numerator is the maximum of two affine functions and hence convex. The maximum over r is attained at a gridpoint, yielding the sharp uniform error

    C_q/w,  C_q=floor(q^2/4)/q^2.

For q=7 this is 12/(49w), not 1/(4w). The estimate holds simultaneously for ANY payoff in [0,1] on the q sector labels by the dual characterization of total variation; no separate q-fold union bound. It is an unnormalized mass error; conditional probability error is obtained by dividing by L.

## Cellwise exact independence

If q>=3, all m_j(I) equal L/q iff wL is an integer. Necessity: a nonempty remainder arc of length r<1 either misses some sector (which has positive target r/q), or meets every sector in positive length. In the latter case at most two sectors are partially covered (the endpoint sectors), hence at least one full sector has mass 1/q>r/q. Both contradict equal masses. Sufficiency follows by complete periods. The statement fails for q=2: the residual arc [1/4,3/4] is equally split.

For a finite nonempty bank E of positive integer speeds, the literal common phase cells are consecutive intervals cut by every boundary j/(q e), e in E, 0<=j<=qe. Because these cells partition [0,1], a new clock w is uniform on EACH of them iff q*lcm(E) divides w for q>=3: all cell lengths must be integer multiples of 1/w, equivalently all cumulative boundary positions are integer multiples of 1/w, in particular 1/(qe) for each e. This is both necessary and sufficient for independence of the new q-sector label from the FULL CELL INDEX. It is stronger than independence from the grouped sector word, since disconnected cells may have the same word and their errors may cancel. No claim that the divisibility is necessary for that weaker observer.

## All-event multi-clock tariff

Retain the exact base cell index of E and append positive speeds w_1,...,w_k. For any measurable event on the base cell index and all appended sector labels, the difference between its actual probability (one physical x uniform on [0,1)) and the model with the same base index distribution but independent uniform appended labels is <=

    min(1,C_q sum_i W(E union {w_1,...,w_(i-1)})/w_i),

where W(F) is the number of distinct phase walls modulo one:

    W(F)=q*sum_{nonempty J subset F} (-1)^(|J|+1) gcd(J).

Indeed W(F) is exactly the cardinality of the union of the finite grids of order qe; grid intersections have order q*gcd. These walls partition the circle into W cells. Condition on the literal previous cell index; the sharp interval bound on each cell gives a total variation cost at most C_q W/w for this one append. Marginalizing to any coarser previous recorded label cannot increase TV. Telescope by replacing appended clocks in reverse order, using that tensoring with an independent uniform label preserves the TV distance. This proves the bound across all events, including occupancy tests p0, without a Fourier lattice sum or an independence assumption about arbitrary comparable speeds.

The simpler bound W(F)<=q sum e is the older archive's switching tariff. In the associated upper estimate

    q C_q [sum_i (sum E)/w_i + sum_(j<i) w_j/w_i],

ascending order of appended speeds is optimal: the first sum is fixed and each unordered pair contributes the smaller of w_j/w_i and its reciprocal exactly when its smaller speed is inserted first. For the exact W form (with common grid overlaps) no sorting optimality is asserted. Choosing successive w as multiples of q*lcm(earlier speeds) makes every conditional cell law exactly uniform, so actual independence then holds with zero error, not just asymptotically.

## Replay

Integer-grid check for q=2..13, arcs with endpoints on a 12q grid: all residual lengths and starting grid phases compared to the sharp formula and maximizer. Also checked that equal masses for q>=3 occur only at length zero/full; q=2 exceptional. There were 117,792 exact grid comparisons. The proof does not depend on finite sampling.

This is a usable geometric transfer for deliberately separated speeds, not a uniform L_y rearrangement bound or arbitrary multi-far decorrelation. It keeps the cell marks that a Vitali disjoint-cover count or marginal atom alone discards.
