# Exact lower envelope at the AP Farey triple-log transition

This sharpens the [triple-log cutoff](https://github.com/eliottcassidy2000/each-problem/commit/5f0cd1c9e92399b3b46f76ff86e6693d3547e584). Fix L>0, take k/logloglog N→L, and normalize the consecutive-speed clearance at 1/(N+k) by (6/π²)(k/N)² log(N/k). The infimum of asymptotic limit inferiors over all such sequences is exactly
[
2 ζ(2) E[min(A,λ)],qquad E[log_+(A/λ)]=1/L.
]
Here A=(1−U)T, U uniform on [0,1], independent of T=∏_p(1−1/p)^{B_p}, with independent B_p of mean 1/p. The cutoff λ is unique in (0,1): A>0 almost surely and its essential supremum is one. The product is positive almost surely since the expected sum of its negative log factors is finite. No claim for arbitrary speed sets.

**Uniform input distribution.** Put a_j=(1−j/k)∏_(p≤k,p|N+j)(1−1/p) for 1≤j≤k, and x_j=Σ_(p>k,p|N+j)−log(1−1/p). The cited Farey harmonic estimate identifies the ratio with (2ζ(2)/k)Σ a_j exp(−x_j)+o(1). The empirical measure of a_j tends to the law of A uniformly in N: for any fixed prime ceiling Y, CRT gives the residue frequencies on every fixed macroscopic subinterval of the j-bank, and the mean error of deleting Y<p≤k is O(Σ_(p>Y)1/p²+(loglog(3k))/k), since p hits at most k/p+1 entries. This proves bounded continuous test convergence, including the two cutoff observables used below.

**Budget gives the lower bound.** Each p>k belongs to only one slot. The sum of all their log losses is at most logloglog N+O(1): split at B=(k log(2N))², use Mertens below B, and bound the rest by O(log ∏_(1≤j≤k)(N+j)/(B log B)). At the stated k-scale, loglog B=logloglog N+O(1). Thus Σ x_j/k ≤1/L+o(1). Pointwise, a exp(−x)+λ x is minimized over x≥0 by x*=log_+(a/λ), with retained mass min(a,λ). Summing and using the uniform empirical law and the equation for λ gives the displayed lower bound for every sequence.

**The CRT realizes the optimizer.** Fix τ<1/L and choose λ_τ so E log_+(A/λ_τ)=τ. Require N≡0 modulo all primes p≤k. This determines a_j before N is chosen. Set Y=exp(exp(k/L)). The available primes k<p≤Y have total log loss (1/L+o(1))k and each costs O(1/k). Allocate disjoint sets greedily so the log loss in slot j is at least log_+(a_j/λ_τ), with O(1/k) overshoot per slot; the empirical convergence makes the demand τk+o(k). Enforce N≡−j on those assigned primes. The total modulus is at most exp(Y log Y), hence an admissible N lies in [exp(Y²),2exp(Y²)] and has k/logloglog N→L. Additional unassigned factors can only reduce the observed mass, so the limsup along that sequence is bounded by 2ζ(2)E[min(A,λ_τ)]. Let τ↑1/L and diagonalize. The uniform lower bound gives equality, regardless of any leftover factors.

The result is a global allocation of shared prime losses: the optimal strategy clips the largest pre-existing weighted totient coefficients, rather than charging each offset equally.
