# Transfer 2386 — shared-translation cap, from a doublet to six coherent far clocks

Actual distinct named S27 checkpoint [source commit](https://github.com/eliottcassidy2000/math/commit/cf757e0802d113404bea7fb87ee8d3843e7ea947) centers the doublet at its frozen plateau; the earlier [transfer 2380](https://github.com/eliottcassidy2000/each-problem/commit/e5f07871ea95a0796e4230863f79c226d5f33ea8) treated the actual bounded-gap doublet tail. We now extend the *frozen* mechanism to any six correlated far offsets, with a rigorous finite-height sufficient ratio.

Let B⊆[0,14], 0∈B, |B|=k−r, 8≤k≤13, 1≤r≤6. At a fixed x let M⊆Z/7 be the missing sectors of B. Add r phases of ANY specified relative positions and a common uniform translate y. Their relative positions may depend on x. For y=t+s/7, t∈[0,1/7), s∈Z/7, let H_t be the r marks' occupied-sector set before the discrete shift. If M is nonempty, successful shifts T satisfy M−T⊆H_t. By Cauchy–Davenport, |M|+|T|−1≤|H_t|≤r (since r<7). Consequently the fraction of successful translations is at most (r−|M|+1)/7 when 1≤|M|≤r, and zero when |M|>r; if M is empty it is one. The bound is sharp for consecutive M and consecutive H_t with exactly r occupied sectors. No independence of the relative phases is used. Equally, for this fixed small prime, the cardinality claim can be checked over every pair of seven-bit masks directly.

If q_m(B) is the exact probability of m missed sectors, the frozen plateau is thus bounded by

    U_r(B)=q_0 + (1/7) Σ_{m=1}^r (r−m+1) q_m.

This uniform common-translation envelope for r=2 is q0+2q1/7+q2/7. It requires no tail series, no assumption of a tight pair as maximizer and no bound on relative gaps. Exhaustive exact wall sweep over bounded B (448 rational cells over D=2522520) gives the following maxima of U_r, with r columns 1,...,6:

| k | r1 | r2 | r3 | r4 | r5 | r6 |
|---|---|---|---|---|---|---|
|8|289/1470|25/196|1/6|59/294|23/98|13/49|
|9|621/1715|803/2940|71/294|57/196|33/98|37/98|
|10|1229/2744|289/686|181/490|109/294|3/7|47/98|
|11|65599/123480|20551/41160|170/343|352/735|25/49|4/7|
|12|14873/24696|7081/12348|7779/13720|2992/5145|439/735|32/49|
|13|27247/41160|5239/8232|25931/41160|8867/13720|6943/10290|121/168|

All 70864 B,r,k rows strictly clear the corresponding caps 2243/5880,1979/4004,55/91,66/91,6/7,1. The common minimum cap-minus-envelope slack is 683/5880 (k8,r6); for r≥7 the unrestricted relative-phase envelope cannot improve one, because seven marks can occupy all sectors.

Actual height bridge: let E=B∪{M+e_i:1≤i≤r} with M>14 and 0≤e_i≤W. Partition x∈[0,1) into M equal cells; at most 448 of these contain an interior base wall. On a cell with fixed base mask, freeze offsets at the left endpoint x0. The fast uniform phase {Mx} traverses the full circle. Each offset phase changes from e_i x0 by at most W/M, so a sector label can change only if its frozen phase is within W/M of one of seven sector boundaries. The union of these exceptional fast phases has measure at most 14rW/M. Bad base-wall cells contribute at most 448/M. Therefore

    p0(E) ≤ U_r(B)+(448+14rW)/M.

In particular M>(448+14rW)·5880/683 implies p0(E)<cap for all the above bounded B and r≤6 at arbitrary offsets of span W. This is an explicit sufficient ratio, not an all-height theorem; it is distinct from [transfer 2383's](https://github.com/eliottcassidy2000/each-problem/commit/bcb6b9a66e1ea7c234195385c69adf5ad8318d72) physical branch by number of large speeds and [transfer 2384's](https://github.com/eliottcassidy2000/each-problem/commit/d540403496bea3e771810f6258829c9465a94f2c) exact single-far cyclic fibre. Here the pointwise common-shift Cauchy–Davenport budget controls coherent but arbitrarily correlated far labels.

Replay: Node replay.js gives the full bounded frozen bank and a literal seven-sector mask cardinality check. The cap is a sector probability, not a proof of unrestricted LRC14.
