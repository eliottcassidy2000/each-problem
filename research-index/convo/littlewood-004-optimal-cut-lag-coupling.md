# Convo passage 4 (lines 729–1092): derive a privileged displacement from a declared coupling budget

The passage combines a pointed circle, 2/3/8 clocks, nonuniform widths and four adjacent windows among five domains. The request is to *derive* a strong three-position interaction. An exact variational model is available, provided we specify the conserved family means and the coupling budget. This is not a derivation from Bott periodicity, and it makes no empirical developmental claim.

## Optimal weighted path coupling
Consider a path with n vertices, positive edge conductances w_i (i=1,...,n−1), total W. The symmetric graph Laplacian has smallest positive eigenvalue λ_2, the slowest relaxation rate after removing the constant mode. Then
```
max λ_2 = 12W/[n(n²−1)],
w_i = 6W i(n−i)/[n(n²−1)]
```
is the unique maximizing weight assignment for n≥2.

Proof. The centered linear test x_i=i−(n+1)/2 has all differences 1, so by Rayleigh quotient λ_2≤W/Σx_i²=12W/[n(n²−1)]. To attain it put w_i=c i(n−i), c=6W/[n(n²−1)]. On functions of integer site i, L acts by
```
(Lf)(i)=c[(i−1)(n−i+1)(f(i)−f(i−1)) + i(n−i)(f(i)−f(i+1))].
```
The absent-boundary terms vanish. On polynomials of degree j this is upper triangular in the degree filtration with diagonal c j(j+1): expand each difference by the binomial formula, the degree-j+1 terms cancel, and the leading term is c j(j+1)i^j. Polynomials of degrees 0,...,n−1 give a basis of all functions on the n sites. Thus the entire spectrum is {c j(j+1):0≤j<n}, attaining 2c. At equality x must be the first positive eigenvector. Its equation gives w_{i−1}−w_i=λ_2 x_i, w_0=0, uniquely yielding the claimed weights.

For the four consecutive windows of the source, regarded as edges of the five-domain path, n=5, so the unique optimal allocation is W·(2,3,3,2)/10. The exact relaxation rates are W/20 times {0,2,6,12,20}. Uniform weights would not optimize the weakest mode.

## Compare the lag on the eight-position cut
On [0,N) retain only links i↔i+d if both endpoints lie in the interval. This gives d path families of lengths n_i∈{floor(N/d),ceil(N/d)}. On singleton families there is no nonconstant mode. Declare their separate means conserved and optimize the slowest positive rate subject to a *single* edge-weight budget W. Put V_i=n_i(n_i²−1)/12. The exact optimum is
```
Λ_d = W/(Σ_i V_i)
```
with budget W_i=WV_i/ΣV_j and the path weights above within each family. Proof: each family's rate ≤W_i/V_i, hence if all rates are ≥λ, total budget ≥λΣV_i. The specified allocation attains equality simultaneously. 

For N=8 the path families and optima are:
| displacement d | family lengths | conserved dimension | denominator ΣV_i |
|---|---|---|---|
|1|8|1|42|
|2|4,4|2|10|
|3|3,3,2|3|9/2|
|4|2,2,2,2|4|2|

Among strict half-cycle displacements that reverse parity, only 1 and 3 are eligible; the optimal three-position rate is exactly (28/3) times the optimal one-position rate. In the three-rail case, the two 3-site paths each get 4W/9, split evenly over their two edges; the 2-site path gets W/9. This strength is *derived*, rather than assigned as a large arbitrary lag coefficient. Its price is two extra conserved directions. If the objective is convergence to a single global equilibrium, d=3 alone has zero ordinary global gap, so the conclusion reverses. A cyclic closure removes those two conserved directions and no longer obeys this same cut formula. The stated restrictions are essential; displacement 5 beyond the half-cycle is not an admissible competitor in this model.

## Metric versus grading
The joint clock n mod 8 and n mod 3 has period 24 by CRT, but it is one phase indexed by n, not independent stochastic registers. Its full orbit of 24 sites is uniform in the pair of residues only when n is sampled uniformly over a complete period. With nonuniform geometric weights that independence fails. To model widths by a power-law density x^(−s) under x=e^(λt), the pushed-forward density includes the Jacobian and is proportional to e^{−(s−1)λt}, while the pointwise rank weight alone is e^{−sλt}. Those are different measures. None of these facts identifies nilpotence η³=0 with a three-period clock.

Three links: [cut three-rail Egyptian group](https://github.com/eliottcassidy2000/each-problem/commit/4c41af1405c6adedbd5aee810b5f1cdb31f34dfb), [signed-clock shore decomposition](https://github.com/eliottcassidy2000/each-problem/commit/dffc9bcd2aa5c630e4765a0a4dcb7a6523a7fef0), and [Gauss delayed-feedback threshold](https://github.com/eliottcassidy2000/each-problem/commit/73283b0f4af09a20bf209787101ee490c368d436). The present exact path-budget theorem is a distinct dynamics, not an equality of these systems or a proof of Collatz.
