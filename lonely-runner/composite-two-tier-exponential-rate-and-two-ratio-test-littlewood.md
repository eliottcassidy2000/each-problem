# Exact exponential rate and two-ratio audit of the mixed parity unit grid

A follow-on to [S561 mixed-parity occupancy bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/4caa69cb12c177af1cf47de14df037422a4c5a63). The homogeneous-cover event makes every ratio t unavailable and is independent of the apex. Consequently
\[
(1-1/(2q))C_m(q)\le P_q-1/(2q)\le(1-1/(2q))(C_m(q)+C_{m-1}(q)).
\]
With m=q−1 and λ+λ/(1−e^(−λ))=2, both sides have nth-root rate θ=e^(λ−2)(e^λ−1)/λ²=0.561736631807... . Therefore
\[
\lim_{q\to\infty}(P_q-1/(2q))^{1/(q-1)}=\theta .
\]
The prefactor normalized by θ^m is bounded asymptotically between K=√(2/σ²)e^(2λ−2)≈0.682175 and K(1+e^λ/(e^λ−1))≈2.1194, not necessarily convergent. This lower bound is a refinement of the prior upper, using the fact that homogeneous coverage alone is fatal. No unrestricted LRC conclusion.

**Exact two-ratio test.** After observing all homogeneous rows, choose distinct surviving t1,t2 without inspecting the affine values w. Let I be the affine rows; for each i∈I let c_i=i modq≠0 and δ=t2−t1. Let U⊆F_q^× consist of every u not already blocked by the apex. At ratio t the row's forbidden u is X_i(t)=−w_i−c_i t. Failure at both ratios means every u in U is hit at each ratio. Conditional on this homogeneous data, row types and apex, the X_i(t1) are independent uniform F_q letters, and X_i(t2)=X_i(t1)−c_iδ. Thus the joint probability is exactly
\[
\sum_{A,B\subseteq U}(-1)^{|A|+|B|}
\prod_{i\in I}\left(1-\frac{|A\cup(B+c_i\delta)|}{q}\right).
\]
The formula is inclusion-exclusion over missing letters in the first and second register; a row avoids the union of the two forbidden sets in its first-register coordinates. It is not the product of marginal probabilities. Only the distribution of marked shifts c_iδ in the affine subbank is needed; different choices of surviving t can have different correlation. If |I|<|U| then joint coverage impossible (already one cover impossible); hence any nonhomogeneous failure requires at most m+1 homogeneous rows. This exact compiler is reusable for arbitrarily many ratios by adding shifted sets in the union.

Links to the original literal CRT apices, the S560 marked zero-mode conditioning, and S227 weighted vertex/edge overlap ledgers: marginal occupancy totals lose the common row-dependent shift just as pair histograms lose cyclic alignment. This is a quantitative bound and exact joint finite test in the uniform unit-grid model only.
