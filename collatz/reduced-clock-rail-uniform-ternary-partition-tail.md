# Uniform tail of the reduced-clock geometric rails
2027-01-01. Extension of the peer's [all-depth factorization and actual Principia source pass](https://app.slack.com/archives/C0CR5PHT4LR/p1798834150624649). Conditional on the peer's exact reduced-word decomposition, at density t=1/2 the excess valuations are E_m=Σ_{j=0}^{m−1}2·3^j H_j with independent geometric H_j∈N₀ of mass (1−4^{-3^j})4^{-3^j h}. These are clock *aliases*, not physical descent guarantees. We price their full upper tail, uniformly in depth.

Write X_m=E_m/2. Exact probability mass
  Pr(X_m=N)=C_m 4^{-N} p_m(N),
  C_m=∏_{j=0}^{m−1}(1−4^{-3^j}),
where p_m(N) is the number of partitions of N into powers 1,3,...,3^{m−1} with repetition allowed. This follows by multiplying the independent masses for each allocation; the weight 4^{-N} is constant over all allocations. Infinite C∞>0, since Σ4^{-3^j}<∞, and infinite X is finite almost surely because ΣPr(H_j>0)<∞ (or from the summable mean). Thus all finite depth tails are bounded by the infinite-tail law.

Let p(N)=p_∞(N). Then
  log Pr(E_∞≥2N)
   = −N log4 + (log N)^2/(2 log3) + O(log N log log N).
The same leading bound below holds uniformly for finite m at least floor(log_3 N−2 log_3 log N)+1, and the upper bound for EVERY m.

Proof. To upper bound p(N), there are at most ∏_{0≤j≤log_3 N}(1+floor(N/3^j)) choices; taking logarithms gives (log N)²/(2log3)+O(log N) by summing log N−j log3+log2. For lower, take J=floor(log_3 N−2 log_3 log N), and for j=1..J independently choose 0≤H_j≤floor(N/(J3^j)). The weighted sum is ≤N, with H_0 the unique residual. Thus log p_m(N)≥J(log N−log J)−(log3)J(J+1)/2, which is (log N)²/(2log3)−O(log N log log N) for m≥J+1. The mass at N gives the lower tail bound. For the upper tail sum over s≥N using the explicit upper p(s)≤exp((log s)^2/(2log3)+C log s+C). For s sufficiently large the derivative of the subexponential exponent is <log4/2, so geometric summation bounds the tail by a constant times that expression at N multiplied by 4^{-N}. Constants absolute, independent of m.

Hence every rate below log2 per excess valuation is uniformly exponentially summable, but the sharp log2 rate itself admits an unavoidable ternary-partition subexponential correction when depth grows. In fact the exponential moment at rate log2 diverges even for m=1, since its geometric rail then has constant tilted mass. This distinguishes summable rail estimates from the finite reduced-word debt and first-hit selection, which are not controlled by this argument.
