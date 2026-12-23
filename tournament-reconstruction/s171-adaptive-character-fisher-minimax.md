# Adaptive character Fisher budgets on the winding-code carrier (S171 extension)

Source: [S171 Fisher packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/fisher/NOTE.md), plus its winding-code packet. The former gives fixed-bank Fourier projection and adaptive entropy. Here is the exact adaptive *character-wise Fisher* law, including an optimal minimax theorem. All assertions concern a uniform finite binary source and authenticated noiseless linear questions.

Let X be uniform in V=F2^K, K>=1, and use the exponential tilt exp(theta chi_l(X)) for each nonzero character chi_l=(-1)^l. A deterministic adaptive tree of linear binary probes has leaf t with affine solution set x_t+N_t, rank r_t, probability p_t=2^(-r_t), and dual span A_t=N_t^perp. Dependent reads do not change these identities.

The observed scalar Fisher information for character l is exactly
    J_l = sum_t p_t 1[l in A_t].
Indeed the score at zero is chi_l, and its conditional mean is zero on the leaf unless l annihilates N_t, in which case it is the fixed sign chi_l(x_t). The total mean is zero, so its variance equals that displayed sum.

Consequently for arbitrary nonnegative character weights w_l,
    sum_l w_l J_l = E_t sum_(l in A_t minus 0) w_l.
With a hard query cap r, every leaf span is attainable by a *fixed* bank of at most r probes (even if the allowed fixed address set is restricted). Hence the best weighted sum of individual character informations with adaptive probes equals the best fixed bank. With an expected query budget, the information-and-cost vector for this objective lies in the convex hull of fixed banks: choose the leaf's actual probe list externally with probability p_t, then run that list independently of X. It has the same diagonal Fisher ledger and expected cost. This is not a claim about off-diagonal matrix entries or nonlinear task recovery.

If all linear functionals can be queried, the best possible worst-character Fisher information under a hard r<=K cap, allowing independent randomized probe choice whose seed is retained, is exactly
    (2^r-1)/(2^K-1).
The upper bound follows since sum_l J_l=E(2^r_t-1)<=2^r-1. For attainment choose a uniform r-dimensional dual subspace and query a basis; transitivity of invertible linear maps on nonzero characters makes their inclusion probabilities identical. Deterministic adaptive trees also obey the bound but need not attain it. If r=0 the value is zero; if r=K it is one.

More generally the whole Fisher matrix for character tilts has entries
    J_lm = sum_(t: l,m in A_t) p_t chi_(l+m)(x_t).
For a fixed bank off-diagonal entries vanish. For an adaptive bank they can persist: the K=2 tree first reads x1 and reads x2 only if x1=0, giving J_2,2=J_2,1+2=J_1+2,1+2=1/2. A uniform independent source translation before running the tree, retained as part of the experiment, multiplies each off-diagonal by the average of chi_(l+m) over V, hence erases all unequal entries without changing diagonals or cost. Translation of linear replies is implementable by known signs, not an additional source query.

This separates three archive mechanisms: S170 literal antipodal three-flip returns; S171's 17/19 contextual Hamilton read head; and S33's positive-state vs signed-linear dimension gap. The diagonal ledger is exact only for the actual authenticated linear reads; a rich Hamilton count returning a subset weight is not such a read. No new prime spectrum value or knot invariant is claimed. Peer finite Fibonacci/Cantor register work suggests the same distinction between fixed named address distribution and scalar marginal: knowing the marginal is not the joint Fisher ledger.

Finite control: 33537 character/tree tests through K=5, with arbitrary nonzero first and second linear probes, second queried only on a zero first response, agree exactly with the leaf-span law.
