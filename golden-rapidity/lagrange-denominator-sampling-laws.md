# How a random denominator budget samples the golden rapidity frontier

Use [Hardy's exact Fibonacci plateau law](https://github.com/eliottcassidy2000/each-problem/commit/62008583145603c195e80828131452715fc4f350). Let φ be the golden ratio, ε(Q) the best rapidity error at denominator budget Q, a=1/(2φ√5), and Z(Q)=Q² ε(Q). Write F_N≤X<F_(N+1), θ=X/F_N. For a test ordinate z put r=clip(√(max(z,0)/a),1,φ).

## Uniform integer budgets

For Q uniform on {1,…,X}, the CDF of Z(Q), uniformly in z, is
```
Pr(Z≤z) = [(r−1)/(φ−1) + min(r,θ)−1]/θ + O(log(2X)/X).
```
In particular this has no single limiting distribution: each phase limit θ₀∈[1,φ] gives that formula with θ₀, and interior phases differ from the endpoint law. The endpoints 1 and φ agree, as required for a repeated clock. Equivalently in the coordinate r, the phase law is piecewise uniform with a jump of the density at θ₀.

Proof: on plateau j the rescaled quantity F_j² ε(Q) is a+O(F_j^(−2)) by Binet and the logarithm expansion. Its upper normalized endpoint F_(j+1)/F_j is φ+O(F_j^(−2)). Thus a completed plateau contributes F_j(r−1)+O(1) eligible integers, uniformly in z (clip the threshold and use the integer-endpoint error). The final plateau contributes F_N(min(r,θ)−1)+O(1), including the possible O(F_N^(−2)) endpoint overshoot of θ past φ. The sum of complete F_j for 2≤j<N is F_(N+1)−2=F_N/(φ−1)+O(1). Summation gives the claimed error. Along X=F_N the limiting r-law is uniform on [1,φ]; along X≈θ₀F_N, its CDF at θ₀ exceeds that endpoint law for every 1<θ₀<φ, proving nonconvergence.

## Logarithmic budgets

For Q sampled with probability proportional to 1/Q, the CDF converges uniformly to
```
Pr(Z≤z) = log(r)/log(φ) + O(1/log(2X)).
```
In Z coordinates this means density 1/[2 z log φ] on [a,aφ²]. Indeed each completed plateau contributes log(r)+O(1/F_j) in harmonic weight below the test threshold, and log φ+O(1/F_j) in all harmonic weight. Both error series converge and the last partial plateau is O(1). Furthermore the sign of the optimal ratio minus φ is the alternating sign of its Fibonacci plateau; among harmonic budgets this sign tends to a fair bit independent of Z, since each parity contributes half of the full plateaus up to O(1). Neither law asserts any Gauss circle discrepancy estimate.
