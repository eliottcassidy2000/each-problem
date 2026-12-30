# The square-orbit Green filter has a quadratic threshold

A refinement of the [bounded-error square Green formula](https://github.com/eliottcassidy2000/each-problem/commit/e899b9d6c6bf69badea8ce04ac531a66c2d17d8d) for [Erdős #142, issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). This is a conditional analytic transfer, not a bound on actual progression-free maxima.

Let g_j>0, g_j/A^j → c>0, A>1, and E_j=g_(j+2)−g_(j+1)^2/g_j. Suppose |E_j|=O(A^(j/2)). Define
`
r_j = g_j − c A^j,
R_j = Σ_(k≥0) (k+1) A^(-k-2) E_(j+k),
z_j = A^(-j/2) R_j.
`
Then z is bounded and
`
r_j = R_j + (1/c) Σ_(k≥0) (k+1) A^(-k)
           (A^(-1/2) z_(j+k+1) − z_(j+k))² + O(A^(-j/2)).
`
In particular at this critical threshold the correction is one-sided and can remain strictly positive. More precisely, r_j−R_j→0 iff E_j=o(A^(j/2)). Thus precisely at the level where signed errors are square-root sized, a linear cancellation certificate misses a nonnegative bounded term.

Proof: w_j=log(g_j/(c A^j)) tends to zero and its second difference equals −log(1−E_j/g_(j+2))=O(A^(−j/2)). Summing twice from infinity gives w_j=O(A^(−j/2)), hence r_j=O(A^(j/2)). Set u_j=g_j/A^j. The exact identity is
`
Δ²u_j = A^(-j-2) E_j + (u_(j+1)−u_j)²/u_j.
`
Both terms decay geometrically. Summing again with the same boundary condition u_j→c yields r_j=R_j+Q_j exactly, with
`
Q_j = A^j Σ_(k≥0) (k+1)(u_(j+k+1)−u_(j+k))²/u_(j+k).
`
It follows that Q_j=O(1), so in Q_j replace r by R and u in the denominator by c. The error in the rescaled square and reciprocal at j+k is O(A^(−(j+k)/2)); the remaining weight (k+1)A^(−k) is summable. This gives the stated estimate.

If E_j=o(A^(j/2)), dominated geometric summation gives z_j→0, which kills the quadratic term. Conversely if r_j−R_j→0, nonnegativity of that term forces A^(−1/2) z_(j+1)−z_j→0. Solve backwards using the contraction A^(−1/2) and bounded z to conclude z_j→0. The exact inverse linear filter E_j=R_(j+2)−2A R_(j+1)+A²R_j then gives E_j=o(A^(j/2)).

Sharp example: g_j=cA^j+bA^(j/2) on a positive tail, b≠0. Here r_j=bA^(j/2), E_j/A^(j/2)→b(A−√A)² and z_j→b, so the quadratic correction tends to (b²/c)/(1+A^(−1/2))². This is a scalar control, not a progression-free extremizer. At p=2 or p=3 the same orbit formula holds if there is a geometric normalization along that power orbit; it does not supply either normalization or a signed arithmetic mean.

Archive parallels: [fugacity-axis projections](https://github.com/eliottcassidy2000/math/blob/4f35d18bb29f9272ba48009d0aa536ae0acf7847/07-reflections/fugacity-axis-five-points.md) keep the quadratic coefficient separate from the lower-order ones; [hourglass completion](https://github.com/eliottcassidy2000/math/blob/a44ded09a9f0281a35f8e566205075abb6a85f3d/05-knowledge/results/session58_hourglass_complement_geometry_20261025/SYNTHESIS.md) keeps the extra overlap term instead of assuming it from compatible boundaries; [first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests summing a local defect with the correct tail kernel, not by unweighted counting.
