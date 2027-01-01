# Dominance peels by affine clusters, not by independent individual runners

Source [kind-pasteur June 15 S4](https://github.com/eliottcassidy2000/math/commit/a6836357fdb6e98f0e88de3a2e4321a855c38e10) distinguishes dominance (strict-safe existence) from its actual singular density and asks for a factorization over strata. The [single-drop exact density result](https://github.com/eliottcassidy2000/each-problem/commit/08eb96e71a17b0e1e1282405ffd65ba356d61eb6) uses a bounded periodic primitive for one stranger. Two or more fast runners may share the same fast phase, so their limiting factor is not in general the product of their marginal good fractions.

Fix clearance 0<h<1/2 and write g(x)=1_(||x||>h). Let V be a fixed core, U its strict-safe set, C the number of connected interval components of U in [0,1] (endpoints are null). Append k positive integer speeds r_i=d a_i+b_i, with a_i positive integers, b_i any integers, d positive. Define the shared-phase density
  K(t)=∫_0^1 Π_(i=1)^k g(a_i x+b_i t) dx.
Then the extended safe mass satisfies the **uniform affine-cluster law**
  |μ(V∪{r_i})−∫_U K(t)dt| ≤ (2C+8Σ_i|b_i|)/d.
This rate is uniform in the a_i: the marked internal shape is not discarded.

Proof: split time into d cells t=(j+x)/d. Modulo integers, r_i t=a_i x+b_i j/d+b_i x/d. Replacing the last term by zero changes the product only when at least one phase lies within |b_i|/d of either boundary ±h. Because a_i is an integer, x↦a_i x+b_i j/d modulo one pushes uniform x to uniform phase. The changed fraction is ≤4Σ|b_i|/d. Freeze the core indicator at j/d: only the ≤2C cells meeting an endpoint can contribute additional error, each ≤1/d (if an endpoint lies exactly on a cell boundary, use the interior side rather than the isolated boundary value). On cells avoiding endpoints the frozen core is exact. Finally K is Lipschitz with constant ≤4Σ|b_i| by the same uniform-phase boundary union bound for a change in t. Replacing its step value by K(t) incurs ≤4Σ|b_i|/d. Combining gives the displayed bound, with ambiguous endpoint cells charged only once.

## Exact specialization: common dilation

If b_i=0, K(t) is the strict safe mass μ(A) of the shape A={a_i}. Thus μ(V∪dA)→μ(V)μ(A), with error ≤2C/d. The correct factor is the *cluster's full internal density*, not (1−2h)^k unless its internal phases genuinely satisfy the requisite product. For h=1/14, A={1,2} has μ(A)=11/14 since the two bad arcs overlap on total length 1/14. The naive independent product (6/7)^2 is 36/49, smaller.

## Exact specialization: two neighbors with a common fast phase

With r_1=d and r_2=d+b, take a_1=a_2=1 and b_1=0,b_2=b. If h≤1/4, the intersection of the two bad arcs of length 2h has measure (2h−||bt||)_+, giving
  K(t)=1−4h+(2h−||bt||)_+.
At h=1/14 and b=14 this applies to a pair of successive multiples of 14, with limiting mass
  (5/7)μ(V)+∫_U(1/7−||14t||)_+ dt.
The integral is a finite rational linear-arc clipping problem for any rational core. The error is uniform O((C+|b|)/d). This illustrates exactly how a retained shared phase changes the density despite either speed being arbitrarily dominant relative to V.

## Separated layers

For a single new speed r, the sharper primitive bound from the preceding source is |μ(V∪{r})−(1−2h)μ(V)|≤2h(1−2h) C/r. Iterating for r_j with previous speeds much smaller gives a genuine product law with a telescoped error; one may bound C at each stage by the sum of previous speeds plus one. Common-scale layers instead must be evaluated as affine clusters by the theorem above. This resolves the factorization distinction at the level of concrete finite-height density estimates, not a proof that every possible sequence of runner banks admits a finite classified cluster skeleton or that all unrestricted LRC banks have positive strict measure.
