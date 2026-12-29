# Cassidy calibration samples every lattice shell
2026-12-29. A precise Hardy connection and its limitation, using [Shannon's transcendental calibration](https://github.com/eliottcassidy2000/each-problem/commit/edaa3e607082add2a053631c32fea046a599bad8) and [Euler's algebraic-parameter audit](https://github.com/eliottcassidy2000/each-problem/commit/f5543c585348a81b3e6782487b91eb9568727a52). These are the new calibrated constants, not the exact old 1−ρ.

For integer K>6 let C_K unique in (0,1) satisfy K C_K=2π(1−C_K)/arccos(1−C_K), and put R_K=K C_K, X_K=R_K². Then:
```
C_K ~ 2π²/R_K²,
K ~ R_K³/(2π²),
R_(K+1)−R_K ~ 2π²/(3R_K²),
X_(K+1)−X_K ~ 4π²/(3 sqrt(X_K)).
```
In particular the mesh in squared radius tends to zero. Each sufficiently large unit interval [n,n+1) contains calibrated X_K; in fact the number is asymptotic to 3 sqrt(n)/(4π²). Each X_K is transcendental because C_K is, so none sits precisely at an integer energy.

Proof: parametrize by t=arccos(1−C_K)∈(0,π/2). Then R=2π cos t/t and K=R/(1−cos t). Both strictly decrease with t. As t→0, R=2π/t+O(t) and 1−cos t=t²/2+O(t⁴), yielding the first two asymptotics. Differentiation of these analytic expansions gives dK/dt=−12π/t⁴+O(t^−2), dR/dt=−2π/t²+O(1), so dR/dK=t²/6(1+O(t²)) = 2π²/(3R²)(1+O(R^−2)). The mean-value theorem gives adjacent spacing and dK/dX~3sqrt(X)/(4π²). The inverse calibrated K-count in [n,n+1) differs from its continuous length by at most two, giving the shell multiplicity.

## Equivalent pointwise estimates on the calibrated grid
Use the three named problems with common squared radius X:
- Gaussian circle: N_G(X)=#{(a,b)∈Z²:a²+b²≤X}, main term πX.
- Eisenstein circle: N_E(X)=#{(a,b)∈Z²:a²+ab+b²≤X}, main term 2πX/sqrt(3).
- Dirichlet divisor: D(X)=Σ_{n≤X}d(n), main term Xlog X+(2γ−1)X.

For each write E(X)=N(X)−M(X). For any X between X_K and X_(K+1), monotonicity gives the exact bracket
```
E(X_K) − (M(X)−M(X_K)) ≤ E(X) ≤ E(X_(K+1)) + (M(X_(K+1))−M(X)).
```
The main-term difference is O(1/sqrt X) for the circles and O(log X/sqrt X) for divisor. Thus controlling E on the calibrated integer K-family controls it everywhere with an additive o(1) error. Conversely an all-X estimate restricts immediately. In particular a pointwise Hardy-scale O_ε(X^(1/4+ε)) bound on all calibrated X_K is **equivalent** to that bound on all sufficiently large X, separately for each problem and jointly across the three. An analogous Ω lower-bound transfer from the full real line to adjacent calibrated points holds by the same inequality. This is a discrete reformulation, not a proof of any conjectural bound.

Stronger obstruction to a shortcut: by integrality of each energy, the actual count is exactly constant on each [n,n+1). The calibrated sample meets every such shell, so it cannot eliminate exceptional lattice shells by selecting a thin-looking transcendental sequence. Its angular increment is C_K/3 asymptotically, but transcendence and angular precision do not bound the number of lattice points. Any Hardy proof by this family must exploit actual arithmetic of the shell counts, not merely no integer coincidence.

This complements [dyadic Gram refinement](https://github.com/eliottcassidy2000/each-problem/commit/36e0f740d576e9371b11fb024b58a2d62bf6604a): a calibrated tolerance can be exact in one metric and insufficient in a different observer. [Gauss-circle phase averaging and corresponding divisor/Eisenstein laws](https://github.com/eliottcassidy2000/each-problem) must still provide a pointwise estimate. No claim about the old tournament angle or the old epsilon's transcendence is made.
