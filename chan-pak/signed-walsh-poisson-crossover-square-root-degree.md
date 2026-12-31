# Square-root-degree crossover in the signed Hamilton Walsh ledger

Start from the [exact tanh support imbalance](https://github.com/eliottcassidy2000/each-problem/commit/8821b0ea98959d70961ed363b05a37d7fdf1a28d). In degree 2k, a surviving support is a disjoint union of r nonempty even paths. Count supports in the ascending-label reference gauge, optionally weighing each by gamma^r for fixed gamma>0. Let T_gamma be the total weight and B_gamma the positive minus negative total weight. The cases gamma=1,2,4 count supports, weight by Walsh magnitude, or weight by squared magnitude, respectively (any common degree factor cancels).

If k/sqrt(n)->alpha in [0,infinity) then

    (B_gamma/T_gamma) / (-1/3)^k -> exp(2 alpha^2/(5 gamma)).

This extends the fixed-degree answer and isolates the first nontrivial scaling correction. For alpha>0, under normalized ordinary support weights the deficit k−r converges in total variation to Poisson(2 alpha^2/gamma). Under the *positive measure on bins proportional to absolute signed imbalance*, it instead converges to Poisson(12 alpha^2/(5 gamma)). This latter measure is not a distribution obtained by drawing a support and looking at its sign. No statement is made for an orbit-conditioned tournament law or a different labeling gauge.

## Proof

Divide weighted component-deficit j=k−r by the all-wedge weight. The unsigned ratio is exactly

    U_j = (2/gamma)^j (k)_j binom(k−1,j) / [(n−3k+1)…(n−3k+j)].

In the regime k=O(sqrt(n)), for every fixed j, U_j -> (2 alpha^2/gamma)^j/j!; all ratios are bounded by C^j/j! for a fixed C. If k is bounded, all j>=1 ratios vanish and the claim is immediate. In the growing case, the normalized signed ratio is U_j times the mean of product w_(l_i), over uniform positive length compositions l_1+...+l_r=k, where w_l=3^l T_(2l+1)/(2l+1)! and T_m is the positive tangent number. The signs all agree and have already been divided out. Here w_1=1 and w_2=6/5. For fixed j, placing the j excess units in j distinct components has probability binom(r,j)/binom(r+j−1,j)->1. Exactly j components are then four-edge paths and the rest are two-edge wedges, so the sign multiplier tends to (6/5)^j.

For uniform domination, w_l<=3^l<=9^(l−1) when l>=2, since the Eulerian alternating sum has magnitude at most the number of permutations. Therefore the product is at most 9^j. The same factorial majorant is summable and justifies summing the limiting ratios as exponentials, or normalizing to the two Poisson laws in total variation. Taking the ratio of exponentials gives the claimed sign correction.

Archive comparisons: [Eulerian equal-sum transversal defects](https://github.com/eliottcassidy2000/math/commit/8fe6fc5c037f810b26f7c8a614a6734e7c0b0f54) retain a sparse non-Gaussian correction after common entries cancel; [mod-three marked occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e) distinguishes the number and distribution of lost registers; [twisted Pollock birthdays](https://github.com/eliottcassidy2000/math/commit/c8a5a4a807c4f747dcee0e37907f156c3e1afad0) exhibit different Poisson intensities under another change of measurement. The present defect is component coalescence in a signed support count, not a collision of actual integer or tournament trajectories.
