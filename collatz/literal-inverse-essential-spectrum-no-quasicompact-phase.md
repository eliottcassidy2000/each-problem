# No quasi-compact phase for the literal 3-adic inverse operator

Credit [the high-tilt atomic projector](https://github.com/eliottcassidy2000/each-problem/commit/7473b129f137ae56f85e015b75089711410bbfb8) and [Hadamard's rational-address TV strengthening](https://app.slack.com/archives/C0CR5PHT4LR/p1798866020107469). Even where pointwise or rational-address convergence to a rank-one atomic projector can be proved, the literal transfer operator on C(Z3) has an exact obstruction to a norm spectral gap.

Let L=L_z, z>0, acting on C(Z3) with supremum norm. Write ||.||_ess for distance to compact operators. Then for every M>=1,
    ||L^M||_ess = ||L^M||,
and hence r_ess(L)=r(L). This is true at every tilt, not only in the frozen regime.

Proof. Positivity gives ||L^M||=||L^M 1||, attained on a nonempty clopen cylinder C where the valid M-word bank is constant (it depends on only finitely many ternary digits). Fix y0 in C. Each valid word w acts by an injective affine map phi_w on C, continuous with a nonzero coefficient, and its weight is z^(number of odd letters). The set of their endpoint limits phi_w(y0) is finite.

Construct points y_i tending to y0 and pairwise disjoint clopen sets U_i, each containing all phi_w(y_i) and avoiding the finite limiting endpoint set. Inductively the earlier U_i have finite closed union avoiding all endpoints phi_w(y0); continuity gives a neighborhood of y0 whose images avoid that union. Exclude the finitely many preimages of exact limiting endpoints under the injective maps, choose a new y_i, and take sufficiently small clopen neighborhoods of its finite endpoint set avoiding the previous union and all limiting endpoints. This works because every nonempty ternary cylinder is infinite and perfect.

With f_i=1_(U_i), the functions have norm1 and pairwise disjoint supports. For any finite signed or complex measure, its integrals of f_i tend to zero (sum absolute values bounded by its total variation), so f_i is weakly null. Every compact K on C(Z3) therefore has ||K f_i||->0. Yet L^M f_i(y_i)=L^M1(y_i)=||L^M|| for all i. Hence ||L^M-K||>=||L^M|| for every compact K. Taking K=0 gives equality. The essential spectral radius follows from the spectral-radius formula in the Calkin algebra.

Consequences: the literal norm pressure cannot be approximated by a quasi-compact finite observer merely by showing a stationary law or an atomic eigenmeasure. Even when rational initial addresses converge exponentially in TV to a rank-one limit, there is no uniform compact approximation to the critical normalized powers: their essential norm is at least1. Any separated quasi-compact operator result would need a genuinely stronger function norm or a smaller state space, with its physical scope specified, and would not by itself settle the C(Z3) pressure or integer descent.

This argument also applies to any positive finite sum of continuous injective branch maps on clopen domains of a compact perfect zero-dimensional state space when each fixed word map is injective and the maximal word count is locally constant. The obstruction is the infinitely refinable named endpoints, not a conjecture about a particular numerical exponent.
