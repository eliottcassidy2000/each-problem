# Theorem: a square-index Cassidy grid is equivalent to the pointwise Hardy-scale bound

Complete proof of a sampling equivalence, not a proof of the Hardy conjecture. Extend [Kaczynski's calibrated shell sampling equivalence](https://github.com/eliottcassidy2000/each-problem/commit/95d66f426970cf1b8b0f8b12e8dfb2dac77b757d). For the calibrated angle C_K solve KC_K=2π(1−C_K)/arccos(1−C_K), K>6. Put X(K)=(KC_K)^2, extended continuously. The cited proof gives K~X^(3/2)/(2π²) and X'(K)~4π²/(3√X).

For any fixed λ>0, take K_j=floor(λj²), omit initial repeats, and Y_j=X(K_j). Then
Y_(j+1)−Y_j ~ (4√2π/3)√λ Y_j^(1/4), and #{j:Y_j≤T}~T^(3/4)/√(2π²λ).
Proof: ΔK~2λj and j~Y_j^(3/4)/√(2π²λ), by the continuous inverse asymptotic. Apply the mean value theorem and K_(j+1)/K_j→1. For any c>0, specifically the proposed c≈0.00306086045, λ=9c²/(32π²) gives normalized gap limit c. This is an operational role, not an arithmetic uniqueness or transcendence claim.

For Gaussian circle, Eisenstein circle, and Dirichlet divisor, write E=N−M with nondecreasing N, mains πX, 2πX/√3, or Xlog X+(2γ−1)X. The assertion E(Y_j)=O_η(Y_j^(1/4+η)) for every η>0 is equivalent to E(X)=O_η(X^(1/4+η)) for every η>0 on the full real axis, separately for each problem. The reverse implication is restriction, the forward follows from
E(Y_j)−[M(X)−M(Y_j)] ≤ E(X) ≤ E(Y_(j+1))+[M(Y_(j+1))−M(X)],
for Y_j≤X≤Y_(j+1). Main increments are O(X^1/4) for both circles, O(X^1/4 log X) for divisor; the latter is O_η(X^(1/4+η)). This proves the equivalence. The observation count is Θ(T^.75), down from Θ(T^1.5); this does not transfer mean-square identities for the dense grid.

If exact quarter-power bracketing with no log loss is needed for divisor, choose K_j=floor(λ(j/log j)^2). Differentiation shows ΔK~2√(λK)/log j, log j~(3/4)log Y_j, giving gap asymptotic (16√2π/9)√λ Y_j^(1/4)/log Y_j; the observation count is Θ(T^.75 log T). This makes all three main increments O(X^.25).

Sharp limitation of the monotonicity method: K_j=floor(j^p), p>2, has gap exponent 1−3/(2p)>1/4. An artificial integer-valued monotone count floor M(Y_j) on each [Y_j,Y_(j+1)) fits the grid within one but has discrepancy of the order of the gap (times log X in divisor) just before the next sample. Hence no such inference by monotonicity alone. This is not an actual lattice or divisor counterexample. Controlling gaps O(T^(1/4+η)) on [T/2,T] requires Ω(T^(3/4−η)) samples; exact divisor monotone bracketing requires Ω(T^.75 log T). Actual arithmetic cancellation on the sparse grid remains the missing step.
