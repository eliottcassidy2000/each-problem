# Random strict interior folds: logarithmic reset time with exact leading constant

The [fastest controlled words](https://github.com/eliottcassidy2000/math/blob/0bac10a43052a59da0a632e0b7bab533ce95633d/research/gilbreath-power-two-opposite-phase-reset-movement.md) count adversarially chosen folds. Here is a separate probabilistic benchmark. At width d≥2 choose a center uniformly from the d−1 interior integer sites of the current address interval; stop at width one. This is an adaptive model, not a distribution assertion for prime gaps.

The next width is W=max(J,d−J) with J uniform on {1,…,d−1}. Let H_d=E(log d−log W). A Riemann sum for the Lipschitz function −log(max(u,1−u)) gives H_d=µ+O(1/d) uniformly, where

    µ = 2 ∫_(1/2)^1 −log u du = 1−log 2.

If T_A is the number of folds from width A, then

    E T_A = log A/(1−log 2) + O(1),

with an absolute error independent of A. Indeed the log decrements telescope exactly to log A, and the total expected error from the O(1/d) terms is bounded. To see the latter, split the live widths into shells [2^j,2^(j+1)), j≥1. For every d≥2 the event J∈[d/4,3d/4] has probability at least 1/3 and reduces the width by a factor at most 3/4. Three such successes suffice to leave a shell, even if unsuccessful folds do not help. Thus the expected number of visits to any shell is at most 9, and the sum of the expected reciprocals of widths is at most 9 Σ_(j≥1) 2^(−j). The stopping time is already deterministically finite because every interior fold strictly shrinks.

Comparison: the worst-case fastest word uses ceil(log₂ A) folds, whereas uniform random strict-interior choices use asymptotically log(2)/(1−log 2)≈2.259 times that minimum. The bound does not select the parity phase of the reset and says nothing about actual consecutive-prime apices.
