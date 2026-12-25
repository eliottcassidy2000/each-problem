# The finite Gaussian window in the Collatz late-visit spectrum

Retain the [Plasma late-visit setup](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/component_spectrum.tex#L704-L839): uniform positive starts through N, v=log_2 N, t=floor(cv) with c>1/gamma, and entries 1/N for visits to T^t z from T^t x within L steps. Instead of L/sqrt(v) tending to infinity, set
```
L -> infinity,   L/(sigma sqrt(v/gamma)) -> lambda in [0,infinity).
```
Here sigma is the landing-time scale in the source conditional CLT. With gamma_0 standard normal measure, let K_lambda on L^2(gamma_0) have kernel 1{0<=u-w<=lambda} (transposition makes no difference to singular values). Then the singular list converges in ell^s for every s>1 to the sorted union of:

* one d_C for each cyclic component;
* d_C times the singular list of K_lambda for each escaping component.

At lambda=0 the escaping contribution vanishes. The limiting hit probability is
```
sum_cyclic d_C^2 + (Phi(lambda/sqrt(2))-1/2) sum_escaping d_C^2.
```
Thus two distinct finite windows recover the squared-mass sums separately. They do not by themselves give total escaping mass.

## Proof

Retain finitely many components and landing labels up to a fixed cutoff B as in the source late-visit proof. For a retained component the finite label paths join at a fixed site u0 after delays k_y. With probability tending to one the observation at t is past this join. On a cycle it then visits the full cycle within L for large N. On an escaping orbit the forward sites are all distinct; on the good labels the moment-scaled landing time plus bounded k_y gives a scalar coordinate for each start, and a hit is exactly the oriented interval comparison of the two coordinates, at width L/(sigma sqrt(v/gamma)).

For precision about the cutoff, define that scalar on **all** starts of the component by adding k_y for y<=2^B and zero otherwise. The scaled correction is uniformly o(1) for fixed B, so the full conditional coordinate distribution still converges weakly to standard normal by the source conditional landing-time CLT. Replacing the true block by the scalar comparison after extension to all starts costs in squared Hilbert--Schmidt norm at most the total mass of pairs involving a discarded or not-yet-joined start. By the source tightness and late observation this has limsup O(2^(-epsilon B)) on finitely many components. Similarly cyclic blocks may be replaced by all ones. This formulation does not assume a normal law conditional on a particular landing label.

Represent the scalar comparison by its empirical generalized quantile on [0,1], constant on intervals with the associated start masses. The discrete block and that integral kernel have the same nonzero singular values, by the corresponding normalized indicator embedding. The quantiles converge almost everywhere to Phi^{-1}; all comparison-boundary pairs have Lebesgue measure zero because the normal law has no atoms. The kernels converge in Hilbert--Schmidt norm by dominated convergence, including at lambda=0. Multiplying by the limiting component mass yields the block claimed above. Discarding the other components costs arbitrarily little in squared Hilbert--Schmidt norm by component-mass tightness. Now let B and the finite component list expand. Fixed-index convergence follows from the operator norm bound, and the source uniform O(1/j) weighted-visit singular bound (valid for every L) gives ell^s convergence by dominated tails. Finally the squared Hilbert--Schmidt norm of K_lambda is the stated probability for the difference of two independent standard normals; in the empirical indicator matrix its squared Hilbert--Schmidt norm is exactly the hit probability.

This extends the unbounded-window spectrum by retaining the Gaussian observation time difference. The [carousel endpoint deficit law](https://github.com/eliottcassidy2000/each-problem/commit/c7650865d835ef4a993a0c01b176899f8d8dcb7f) has a different, discrete geometric cutoff law; it is a parallel about keeping a marked displacement, not an input. The proof does not establish finite-lambda trace-norm or moving-index asymptotics, nor the existence of any escaping component.
