# Transfer 1761/5412 — oracle S23: sharp Euclidean switch universality radius

Actual [S23 metric-lift session](https://github.com/eliottcassidy2000/math/commit/d2c9a5cc0a84a2feb8f2939264c8759218742f7a) distinguishes scalar rankers from edge-specific metric switches. There is an exact universal perturbation theorem near an equilateral simplex: arbitrary tournaments arise from symmetric Euclidean distances by a fixed threshold switch. Conversely the source's positive numerical tie tolerance can introduce real cycles in an alleged ranker.

## Sharp Euclidean radius
For n>=3 fix the labeled transitive base order. Any tournament corresponds to a symmetric sign matrix A, diagonal zero, off-diagonal ±1, whose sign names the keep/reverse edge bit against the base. Define squared distances Δ_ij=1+eps A_ij for i!=j, Δ_ii=0, eps>0. A threshold at squared distance 1 exactly reads the tournament.

Let J=I−11^T/n. The centered candidate Euclidean Gram matrix is
    B=−J Δ J/2 = (J−eps J A J)/2.
By the usual squared-distance Gram equivalence, Δ is realizable in Euclidean dimension <=n−1 iff B is positive semidefinite. For the universal eps bound define
    L_n = 4 floor(n²/4)/n−1
        = n−1 for even n, n−1−1/n for odd n.
Then every sign matrix has z^T A z<=L_n ||z||² for z⊥1. To see this, let z have p positive and q negative coordinates, and let S be its positive sum, equal to minus its negative sum. By Cauchy, ||z||²>=S²(1/p+1/q), while z^T A z<=||z||_1²−||z||²=4S²−||z||². Thus ratio <=4pq/(p+q)−1<=L_n (maximize over p+q<=n with balanced p,q). Equality is attained by balanced signs, A_ij=sgn(z_i z_j), and z constant on each shore with magnitudes balancing the two total sums. Therefore:
- For every 0<eps<1/L_n EVERY tournament has a nondegenerate Euclidean simplex realizing its switch, with Gram rank n−1.
- At eps=1/L_n every sign pattern remains Euclidean, and some have rank n−2.
- For eps>1/L_n at least the displayed extremal sign pattern fails Euclidean realizability (assuming eps<1 for positive distances; larger eps already loses positivity on some patterns).
This is sharp for the universal two-distance prescription, not a lower bound on the best embedding dimension of each individual tournament. Distances can be made arbitrarily close to equilateral while carrying all binom(n,2) tournament bits. The metric comparison alone buys no class-count restriction unless dimension, admissible motion, or comparator structure is constrained.

## Tolerance-based ranker bug
A genuine scalar comparison with tie-break on EXACT equality is always transitive (lexicographic order). The actual S23 program uses abs(score_i−score_j)<=EPS as a tie. Because approximate equality is not transitive, this implementation is NOT universally transitive: let label-ordered scores be (0,3 EPS/4,3 EPS/2). Pairs 1,2 and 2,3 are declared tied and oriented 1→2→3; pair 1,3 is not tied and 3→1 by score. A directed triangle appears from a pure scalar input. This is independent of the chosen positive EPS. To preserve ranking semantics use exact equality, a deterministic quantization assigning a single bucket to each score, or sort by the unrounded score then break true ties. Do not decide approximate pairwise equality independently. This explains the precise premise behind the archive's sampled 316/316 transitive observations.

Three archive lenses: [literal cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [balanced additive kernels](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098), [named class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). Peer bridge: [Weil's exact voltage-gcd packing](https://github.com/eliottcassidy2000/proven-conjectures/commit/551b2fbc04c62579bebbd214dc3c0f8f622b5a8f) studies actual tournament structure, which this Euclidean embedding can preserve without supplying any new restriction. The sharp perturbation radius prices the metric lift's universality and shows why the proof burden lies in genuine physical geometry.
