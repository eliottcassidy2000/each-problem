# S99: fractional intercept threshold and critical moment pole

Chronological transfer 475, pinned [S99 moment boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/INTERCEPT_MOMENT_BOUNDARY.md). The stopped (3,3) rule uses three children when valuation a is divisible by 3; otherwise leaf. This is normalized odd Haar source measure, not iid resampling of one positive integer orbit.

## Exact real-order threshold

For stopped affine map n→Un+V, 0<U≤3/2, E U=1. The source proves E V³<∞ and E V⁴=∞, with independent child maps at a branch (probability 1/7). Let m(r)=E U^r, α(r)=(1+m(r)+m(r)²)/7. Define r_* as the unique solution m(r_*)=2 in (3,4). Then
- E V^r<∞ precisely for 0≤r<r_*;
- r_* is the unique root in (3,4) of
  3^r/(2^(r+1)−1)+7·3^r/(2^(3(r+1))−1)=2.
- r_* ≈ 3.239457120988355 (numerical, not used for proof).
- As r rises to r_*, (r_*−r) E V^r converges to a strictly positive finite constant.

Proof: m(r) is strictly convex and smooth for r>0 because U is bounded above, positive and nonconstant (u^r |log u|^j bounded on (0,3/2] for fixed positive r and j). m(0)=m(1)=1, hence strictly increasing above 1 with m'(r)>0. The source cubic holds at every real r≥0 by nonnegative tree truncation:
m=L_r+B_r m³, B_r=3^r/(2^(3(r+1))−1), L_r=3^r/(2^(r+1)−1)−B_r.
For r≥1, B_r≤1/21, and L_r+B_r x³−x is strictly decreasing on [0,2]. Since m is the least nonnegative root, the exact rational tests at 3,4 in the source imply m(3)<2<m(4), and the unique root criterion follows.

On branch, using b=2^(−a), set X₀=bU₁U₂U₃, X₁=V₁U₂U₃, X₂=V₂U₃, X₃=V₃; V=Σ Xᵢ. For 3≤r≤r_* define cross remainder R_r=(ΣXᵢ)^r−ΣXᵢ^r≥0. Uniformly for 3≤r≤4, R_r≤CΣ_{i≠j} Xᵢ^(r−1) Xⱼ: choose a largest summand M and use the mean-value theorem on (M+others)^r−M^r, then bound (M+others)≤4M. All U bounded, b≤1/8, so each term in this estimate is bounded by C(1+V_i³)(1+V_j) for distinct child indices, or by C(1+V_i³) when root-only index occurs. These have finite expectations by child independence and the archived third moment. In particular, no factorization between U_i and V_i is used. This domination holds also for truncated completed trees.

Let Q(r)=E[1_leaf b^r]+E[1_branch (X₀^r+R_r)], which is continuous, strictly positive and finite throughout [3,r_*] by dominated convergence. The three pure V-child terms have expectation α(r)E V^r, using independence between different subtrees. On completed trees of height ≤h, pure terms are at most α(r) times the previous truncated r-th moment, and the rest is at most Q(r). Thus for r<r_* the truncation is uniformly bounded by geometric summation, proving E V^r<∞. The exact relation is then
E V^r=Q(r)/(1−α(r)).
At r=r_* a finite moment would imply y≥y+Q(r_*), impossible; higher moments diverge too. Lower orders ≤3 already finite. Finally α'(r_*)=5m'(r_*)/7>0. Consequently
lim_{r↑r_*}(r_*−r) E V^r = 7Q(r_*)/[5m'(r_*)] ∈ (0,∞).
This is a one-sided moment singularity, not by itself an exact pointwise power-law tail or an orbit descent theorem.

## Crosswalk
[Geometric slot bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/structural/GEOMETRIC_SLOT_BRIDGE.md) counts the 3k+1 structural slots; [carry-clock poles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/CARRY_CLOCK_POLES.md) lose one terminal slot in raw carry; [actual amplitude readout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/readout/POLE_ORDER_READOUT.md) distinguishes core advancement from native Collatz clock. The [peer's finite-depth union](https://github.com/eliottcassidy2000/each-problem/commit/ece4de05950c6602a8bb4cf2b57cf8085409e497) prices overlapping actual source constraints: a separate step is needed to use Haar moments on a specified integer range.
