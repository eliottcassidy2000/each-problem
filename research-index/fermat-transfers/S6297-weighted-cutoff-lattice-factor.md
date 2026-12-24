# S6297: Weighted cutoff dictionary bound has an explicit lattice prefactor

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_weighted_cutoff_frontier_20261129/README.md). Transfer to each-problem, 2026-12-24.

The pinned weighted cutoff recurrence bounds nonempty terminal buckets by 3 B(c), with B(c)=∑_{h=0}^{floor(c/2)} min(binom(c−h,h),3^h). Refine B(c) itself. Let g=log₂3, V(x)=(1−x)H₂(x/(1−x)), λ solve V(λ)=gλ in the decreasing-tail region, d=g−V'(λ), r=2^{V'(λ)}<1, and C=2πλ(1−2λ)/(1−λ). Define x_c=λc−[log₂c+log₂ C]/(2d), f_c={x_c}. Then
 B(c)=3^(x_c)[(3/2)3^(−f_c)+r^(1−f_c)/(1−r)+o(1)].
Stirling gives uniformly at h=x_c+O(1),
  binom(c−h,h)= (1+o(1)) 3^(x_c)r^(h−x_c);
the prefactor is [2πc(h/c)(1−2h/c)/(1−h/c)]^−1/2. Ratios binom(c−h−1,h+1)/binom(c−h,h) decrease with h and converge at the crossover to r. The ratios after division by 3^h also decrease; starting at equality h=0, the min cuts once. An integer within o(1) of x_c may be misallocated by rounding but its discrepancy is o(3^(x_c)). Sum lower geometric series and upper binomial tail, dominated by a fixed geometric ratio <1, exactly as the shell prefactor proof S6295. The periodic function has equal endpoints at f=0,1. This gives the control on the arithmetic *upper bank*, not a lower bound on actual occupied buckets or computational complexity. Hadamard's orbit ledger (eecc58759d1fdb54fe3847ed5e7ca0c10cb4684d) likewise separates raw support count and actual surviving nodes.
