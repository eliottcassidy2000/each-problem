# Optimal lane compression for the free strong-bank Gaussian test

[Lagrange's free-bank result](https://github.com/eliottcassidy2000/math/blob/dd36f04956c0aae94ed858bb7fccd0f9eb790309/research/lagrange-free-slot-profile-gaussian-tv-and-parity-lanes.md) compares two limiting experiments. At fixed total-order parity and free rank D≥1 there are L=2^D lanes. Ordinary mass per lane is a=1/L and its whitened density is f=N(0,I). Self-converse lane masses w_i sum to 1, with density g=N(0,2I) in every occupied lane. Reading the radius is sufficient once the lane is retained.

Suppose the radius is still read exactly but the lane itself can be reported using only K symbols. The report is computed from lane alone, before or independently of reading the radius. Below are sharp statements about the limiting TV, not exact finite-n TV.

## Minimum alphabet at full power

Put h=2^(−D/2). The minimum number of symbols that preserves full limiting TV is

    1{some w_i=0} + # distinct w_i in (0,h) + 1{some w_i≥h}.

Indeed, the sign of a f(y)−w_i g(y) is the optimal TV decision at lane i. An empty lane decides ordinary everywhere; a heavy lane of weight at least h decides self-converse almost everywhere; and a lane of weight in (0,h) switches at radius 2 sqrt(log(h/w_i)), strictly decreasing in its weight. A group of lanes loses no TV iff their decisions agree almost everywhere: on any annulus where two disagree with nonzero densities, aggregation gives a strict loss in the triangle inequality. This proves both necessity and sufficiency. For Lagrange's odd singleton/triangle/strong-four example there are three symbols (unused, singleton-center, triangle-center); two symbols cannot preserve full TV. This is not a restriction on reports that are allowed to depend jointly on lane and radius, which can send the final decision in a single bit.

## Every smaller alphabet has an interval optimum

Sort weights w₁≤…≤w_L, including zeros and repeats, and define
     
    G(w)=∫(a f(y)−w g(y))_+ dy .

A group of l lanes with total weight W contributes exactly l G(W/l) to TV, by the positive-part formula. An optimal grouping into at most K groups consists of contiguous intervals in sorted order. To see this, take an optimal grouping and freeze its optimal decision sets E_j (centered balls, with the empty and whole cases allowed). If lane i is assigned to E_j its contribution is the affine function of w_i given by a∫_{E_j} f −w_i∫_{E_j}g. Reassign each lane to an affine maximizer. This cannot reduce the score, and the region where a fixed affine line achieves the upper envelope is an interval. Identical lines can be merged and ties assigned contiguously. Reoptimizing the decision sets can only help, so there is an optimum of the stated form. Randomizing the lane-only report cannot do better: such a channel is a convex combination of deterministic assignments to the same symbols, and TV is convex in the channel.

With prefix sums W_s=Σ_{i≤s}w_i, the exact optimum is the elementary segmentation recurrence
     
    DP[k,s] = max_{0≤t<s} { DP[k−1,t]+(s−t)G((W_s−W_t)/(s−t)) },

using the usual empty initial state and maximizing over k≤K. It takes O(K L²) scalar evaluations. The full-power alphabet is the endpoint of this curve, not a rank estimate.

## Source connections

The [fixed Ferrers sidecar](https://github.com/eliottcassidy2000/math/commit/8854717873e7020ff82e7be09f114ca0ab2304f1) distinguishes a report fixed before seeing the main read from a report specialized afterward. The [median first-overlap calculation](https://github.com/eliottcassidy2000/math/commit/99db42f87bc225b9dd16cffd78c96ec1775d4486) keeps ranks and multiplicities across a sorted boundary, rather than pooling them into a mean. The [odd-square nonzero transcript](https://github.com/eliottcassidy2000/math/commit/152da975103be2697f046d7608cfe7be0a319a34) uses a named form to turn apparent equality into a comparison of distinct admissible tests. Here the exact missing coordinate is the lane's radius threshold, and the needed alphabet depends on distinct tests, not lane count alone.
