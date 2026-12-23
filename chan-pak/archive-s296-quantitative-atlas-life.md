# S296: a quantitative lifetime bound for finite dyadic atlases

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/cores/FINITE_ATLAS.md).

Take B charts H_i(k)=a_i2^k+b_i, a_i positive integers, k≥0, and target step H↦3H+2. Put V=max_i v₃(a_i)−min_i v₃(a_i). For each ordered chart pair set C_ij=3b_i+2−b_j. If C_ij≠0, every handoff solves a_j2^l=3a_i2^k+C_ij. Both k and l cannot exceed v₂(|C_ij|), since both terms on the opposite-side difference would then be divisible by 2^(v₂(C_ij)+1). Thus every accidental handoff uses k≤v₂(|C_ij|) or l≤that bound. Each individual k or l gives at most one other exponent. The exact finite accidental bank is found by checking those two short lists and validating that the remaining quotient is a nonnegative power of two. If C_ij=0, all possible handoffs are the archive's exact offset-compatible edges.

Let A be the number of distinct positive input counts of accidental handoffs in the entire bank. Then any positive trajectory staying in the bank has at most
```
A+(A+1)V
```
steps. A trajectory is strictly increasing, so can use each listed accidental input at most once, regardless of chart relabeling. The segments between accidents consist entirely of exact offset-compatible handoffs, which raise the coefficient's 3-adic valuation one unit at a time and hence have length at most V. In particular one can certify a finite numerical upper bound on the lifetime without following any trajectory or using an S-unit theorem.

This is still a scalar upper bound: physical guards can remove edges, never enlarge this bank. It prices the finite exceptions left qualitative by the original argument. The decisive retained read is the 2-adic valuation of the intercept mismatch; the 3-adic grade then pays for the repeating part. Compare the S289 sharp mixed modular guards and S280's distinction between a single carry and the entire physical itinerary.
