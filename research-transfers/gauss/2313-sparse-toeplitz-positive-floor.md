# Transfer 2313 — Fixed safe Toeplitz floor fails exponentially, except on genuinely sparse frequency supports

Source https://github.com/eliottcassidy2000/math/commit/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93 (HYP-2609). For threshold α=1/14 the safe symbol f(t)=1[||t||≥α] gives Toeplitz Gram T_N=[hat f(i−j)]_{0≤i,j≤N}. The lack of a uniform positive minimum eigenvalue has an explicit exponential upper bound:
[
λ_{min}(T_N)≤(2N+1)\cos^{2N}(πα).
]
Use the test polynomial P(z)=(1+z)^N. Its full circle L² norm squared is binom(2N,N)≥4^N/(2N+1), since the central binomial is the largest summand of 4^N. On the safe band, |P(e^{2πit})|²=4^N|cos πt|^{2N}≤4^N cos^{2N}(πα). The Rayleigh ratio gives the result. This is a concrete rapid obstruction to a dense consecutive-frequency minimum-eigenvalue certificate, not just ess-inf symbolism.

But the stronger archived statement that every fixed-kernel Gram has floor zero is too broad without specifying its frequency set. For the arithmetic-progression subspace of frequencies {0,q,2q,...}, the true effective symbol is
[
f_q(u)=\frac1q\sum_{j=0}^{q-1} f((u+j)/q)
]
by change of variables. The danger band has length 1/7, so for almost every u the number of danger points is floor(q/7) or ceil(q/7). Thus the exact uniform lower spectral floor of this growing sampled-frequency Gram is 1−ceil(q/7)/q. It is attained as an infimum across sizes by concentrating translated Fejér kernels in a positive-measure region where f_q takes its smaller value (if constant, equality immediate). All q≥2 give positive floor, and q divisible by7 gives exactly (6/7)I at every size. This gives a real 7-vanishing orthogonality mechanism and a specific counterexample to unrestricted principal-submatrix extrapolation.

The difficulty for lonely measure is to prove that the physical multi-runner safe indicator can be certified in such a separated frequency subspace, not merely that a sparse Gram is well conditioned. A positive Gram bound on sampled frequencies does not imply the joint safe window exists. The exact-period valuation seam and source's signed kernel explain why the sampling register must be retained. No unrestricted LRC14 proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f2bcba104d04c08488d71e70e1ea7b975a07f744 — death-star-2026-07-17-S51: THM-972 relation lock by coefficient weight + mediant triple count (kernel-pure x6)
- https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e — kind-pasteur-2026-03-21-S18w: CD Tower as Architecture — five levels, 16x savings, each innovation matches a CD level
- https://github.com/eliottcassidy2000/math/commit/ff518c4991277244c6ed9a45da632049238aad44 — klein-2026-07-02-S109: session letter (concrete endgame surface)
