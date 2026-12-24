# Plasma short intervals: an explicit growing grid with vanishing missed-class probability

**Source-dependent quantitative improvement.** Read the full [short_intervals.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/short_intervals.tex), blob 2b88d3aef590b7847fe214980c5292a177087180, actual consecutive L1–2500 (2501+ empty). Covers interval threshold, exceptional fraction, uniform count families, biased whole-block coupling, rare relative count frequencies, grid and stability, charges and run length. The source grid argument first sends n→∞ at fixed grid size then lets the size grow, without a rate. We make a deterministic growing grid and quantitative error using our [common-bit integral-intercept uniform rate](https://github.com/eliottcassidy2000/each-problem/commit/b75eeea2d2434e84652a71351f3812feff05a709) (the source's underlying results remain dependencies).

## Statement
Use the source family of affine starts 3^j v+floor(3^j ζ)+w with adjusted counts j, 0≤j≤d, |w|≤B, ζ∈[0,1). Suppose d≤C√n and log(2+B)≤C n^(1/2−η) for fixed η>0 (one may restrict η≤1/2), with n common fair bits. Let the grid take w=0 and j_i=floor(id/k), i=0,…,k where k=ceil(n^(1/42)). Write N_n and N_(n,k) for numbers of distinct adjusted states of the whole family and grid. For every ε>0,
    0≤E(N_n−N_(n,k))=O_(C,η,ε)(n^(−min(η,1/21)+ε)).
In particular P(a genuine class is missed) obeys the same bound. Uniform in ζ and all allowed d,B. This is about the actual shared-Haar low-digit family, not independent draws of endpoints or fixed-integer convergence.

## Upper bound for the whole family
The source's family estimate gives deterministic burn-in i0=O(log(2+N0+Σ0))=O_C(log n+n^(1/2−η)); A0=1+R0+i0=O_C(√n). Take l=floor(n^(17/21)), so i0=o(l), l=o(n), and l−i0 is comparable to l. The source range and number estimates, and the first contraction applied again starting at floor(l/2), give
    E N_l = O_C(1+sqrt(n/l))=O_C(n^(2/21)),
    E Σ_l = O_C(n^(2/21)),
    E R_l ≤ d+O_C(log n+n^(1/2−η)+√l+n^(.25)l^(.25))
         ≤ d+O_C(log n+n^(1/2−η)+n^(1/2−1/21)).
Sort the representatives by adjusted count. An adjacent pair of gap g and normalized Γ≤n² has conditional survival probability after n−l bits at most
    2g/√(π(n−l)) + O_ε(n^(−1/7+ε)).
For g≤√(n−l) this uses the earlier uniform integer-intercept erf bound with polynomial normalized height; for larger g the main term exceeds one. The number of excluded adjacent pairs is ≤2Σ_l/n², using the source bound Γ≤√|w1|+√|w2|. The adjacent gaps sum to R_l as in source, and the final number of states is at most one plus surviving adjacent pairs. Thus
    E N_n≤1+2 E R_l/√(π(n−l))+O(n^(−1/7+ε) E N_l+n^−2 E Σ_l)
          ≤1+2d/√(π n)+O(n^(−min(η,1/21)+ε)).
Here 1/7−2/21=1/21; replacing n−l by n costs O(l/n)=O(n^−4/21). This balances range inflation and the number of pair errors, not the number of original starts, which can be exponentially large.

## Lower bound on the growing grid
For each adjacent pair on the grid, normalized height is ≤1 because its intercept is floor(3^g {3^j ζ}). If g=0 the states coincide identically, so discard repeats or leave their zero transition. For g>0 apply the earlier quantitative fair law; its survivor wrong-order event is O_ε(n^−1/7+ε). With probability at least 1−O(k n^−1/7+ε), every adjacent pair of distinct states at date n has strictly increasing adjusted counts. This implies all distinct blocks on the grid occur in their natural order: any repeated state must have all intervening counts equal and adjacent equal-count states identical. Hence on this event N_(n,k) is exactly 1+ sum of adjacent disagreements. On its complement the absolute error is at most k. Taking expectations and using the quantitative pair survival error gives
    E N_(n,k)≥1+Σ_i erf((j_(i+1)−j_i)/√n) − O(k² n^−1/7+ε).
The g_i sum exactly to d and each g_i≤d/k+1. On the compact range g_i/√n≤C, erf(z)=2z/√π+O_C(z³). The sum of cubic errors is O_C(k^−2+1/n), since Σg_i³≤(d/k+1)²d. It follows that
    E N_(n,k)≥1+2d/√(πn)−O_C(k^−2+1/n+k² n^−1/7+ε).
For k=ceil(n^(1/42)), k^−2=O(n^−1/21) and k²n^−1/7=O(n^−2/21). Subtract from the whole-family upper bound. Since the grid is a subset of the family, N_n−N_(n,k) is a nonnegative integer, and its expectation bounds the missed-class probability. This proves the statement.

If additionally using Lagrange's [one-sixth refinement](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/research/lagrange-common-bit-one-sixth-and-ternary-restart.md) as a verified input, replacing exponent 1/7 by 1/6 throughout yields l=n^(7/9), k=n^(1/36), and n^(−min(η,1/18)+ε) error. More generally a pair bound O(n^-β+ε) with 0<β<1/2 gives l=n^(1−4β/3), k=n^(β/6), probability error n^(−min(η,β/3)+ε). This is an algebraic transfer conditional on the pair estimate in both signed directions, not a new independent proof of that stronger pair estimate.

## Interpretation
The grid represents all *classes*, not all positions nor their exact masses. By persistence it remains representative at any subsequent common date for the same trajectories. To turn this into a full quantitative simultaneous comparison of true short-integer window fractions, the rare conditional digit mixing and quantitative late-label comparison must still be paid for; this note does not silently infer those from Haar class coverage.

Archive roots actually inspected at c14ece24b56cb8db2768c0d11f9216a796bf4d64: [one off-grid Rule30 59-read repair](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/research/rule30-dyadic-one-off-grid-59-reads.md), which distinguishes actual close pairs from mask representatives; [twisted joint dyadic LRC seam](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/research/lonely-runner-joint-dyadic-grid-twisted-trace-and-sharp-budget.md), preserving the shared residue between fine and coarse grids; [S177 grid-invisible pinch census](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/05-knowledge/results/lrc14_grid_invisible_pinches_opus_S177.out), warning that an apparently complete coarse grid can over-merge. Here the *nonnegative integer deficit* certifies the actual absence of missed classes with high probability, not just convergence of a pooled mean. The user's previous six-start result is an example of literal class identity requiring both counts and sites.
