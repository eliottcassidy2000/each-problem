# Erdős #142: the exact dyadic phase envelope allowed by the scalar product inequalities

The [signed-mean dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still needs an estimate for the actual maxima. This note gives a sharp obstruction in the leading scalar phase model, beyond exhibiting merely one oscillating example. It follows the [mesoscopic and scalar-control separation](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md) and is independent of the [conditional diagonal reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/8a23049ecc42c3f65ce3ea4bfb8e7d05b4c5b457): reconstruction says how to read a phase, this says which amplitudes scalar inequalities exclude.

Fix 0<α<1. Let F be nonnegative, nondecreasing, subadditive on [0,∞), with F(1)=1 and F(2t)=2^α F(t). Define the priced cover function
```
U(t)= inf{ Σ_i 2^(α j_i) : Σ_i 2^j_i ≥ t, j_i∈Z, finite lists }.
```
Then, pointwise for every t>0,
```
1/U(1/t) ≤ F(t) ≤ U(t).
```
Both endpoints are attained (the lower extremizer can depend on t). The exact maximal peak/trough ratio for the normalized dyadic phase F(t)/t^α, simultaneously over all such F, is
```
M_α = max_(1≤t≤2) U(t)/t^α.
```
At α=1/2 the result has the certified numerical bracket 1.33202<M_α<1.33204. In particular the phase amplitude need not be zero even at the Behrend exponent and even if one imposes all these scalar inequalities at once.

## Actual scalar inequalities and abstract sharpness

Set g(N)=log(N/r_3(N)). Partitioning gives g(M)≤g(N)+log 2 for M≤N. Two AP-free blocks can be multiplied with radix 2N: the inner three-term defect has absolute value <2N, so any zero defect forces both coordinate defects zero. Thus r_3(2MN)≥r_3(M)r_3(N) and g(2MN)≤g(M)+g(N)+log 2. If there is a leading positive continuous dyadic phase, g(N)=(log N)^α C(log_2 log N)+o((log N)^α), apply these two inequalities at logarithm scales 2^k s and 2^k t. After division by 2^(kα) and normalization by C(0), they give all the axioms on F(t)=t^α C(log_2 t)/C(0). This is conditional on the leading profile, not a claim that the scalar inequalities establish it.

The upper bound holds term by term for each cover by monotonicity and subadditivity. U itself is nondecreasing, subadditive by concatenation, and exactly dyadic homogeneous by shifting every exponent. Concavity of x^α gives Σ_i (2^j_i)^α≥(Σ_i 2^j_i)^α, so U(t)≥t^α and U(1)=1. Also U(h)≤(2h)^α by a one-coin cover. Hence U is continuous by monotonicity and subadditivity. For the lower bound apply the upper bound to s↦F(ts)/F(t) at s=1/t; positivity follows from monotonicity and dyadic scaling. Equality is given by F(s)=U(s/t)/U(1/t). Applying the upper bound to a scaled normalized F between any two phases controls their ratio by M_α, because homogeneity reduces their argument ratio to [1,2]. U itself attains it, its trough being one at t=1.

Moreover the extremal abstract shape is realizable by a real-valued scalar control with global monotonicity of the model maximum. Set G(t)=inf_(0≤s≤t)[U(s)+t−s]. It is nondecreasing and 1-Lipschitz, and subadditive by adding trial s values. Since U(t)=O(t^α), a near-minimizing s has t−s=O(t^α+1); subadditivity gives U(t)−G(t)=O(t^(α²)+1). Consequently R(x)=x exp(−G(log x)) is increasing, R(x)/x is nonincreasing, R is additive-subadditive and multiplicatively supermultiplicative, and its leading normalized phase is still exactly that of U. This control is real-valued, not a construction of extremal AP-free sets.

## Finite dyadic numerical certificate

On mesh h=2^(−k), at t=jh∈[1,2], carry equal denominations in any finite cover (each carry reduces cost). Distinct coins below h then sum to <h, so can be removed without making the remaining integer multiple of h smaller than jh. A coin total above 2 cannot beat the single coin 2, by concavity. Thus U(jh) is exactly the suffix minimum, for integers j≤m≤2/h, of the canonical binary digit cost of m h. Monotonicity bounds every interval [(j−1)h,jh] by U(jh)/((j−1)h)^α, and evaluating at samples bounds the maximum from below. The bracket converges at O(h) because neighboring denominators differ by at most the factor (1+h)^α on [1,2].

For α=1/2 take k=16, n=2^k, S=10^12. At each bit position i≤k+1 bracket its cost sqrt(2^i/n) by [L_i/S,(L_i+1)/S] with L_i=isqrt(floor(2^i S²/n)). Sum the lower and upper costs over set bits to get two integer arrays and take their suffix minima L_j,U_j. Exact square comparisons give, for every n≤j≤2n,
```
U_j² n (100000)² < (133204)² S² max(n,j−1),
```
and the lower comparison
```
L_j² n (100000)² > (133202)² S² j
```
holds at some j (one maximizing sample is near 73873). This yields the stated bracket without treating floating-point output as a proof.

Archive comparisons:
- [Two-prime affine carry cost](https://github.com/eliottcassidy2000/math/blob/6b4c12668cd65b446a94d1ac784fb855d96012dc/05-knowledge/results/shannon_two_prime_affine_mixed_radix_greedy_clock_20261211.md): a carry can replace two marked debts with one, but here it is the monotone cover constraint that makes the resulting suffix minimum exact.
- [Sharp matched-channel envelope](https://github.com/eliottcassidy2000/math/blob/11f3f8dc6b1dcaf43ffde5e667851db6012492b2/research/riemann-broadcast-two-read-shared-channel-tv-stability.md): a pointwise envelope is not sharp until both extremal constructions and the global upper bound are provided.
- [Gilbreath interval-output minimax](https://github.com/eliottcassidy2000/math/blob/583eeb2470554a8cf3d0c6b6ed300503a6769121/research/gilbreath-output-interval-partitions-sharp-minimax.md): the mesh comparison keeps the actual interval denominator; point samples alone miss the continuous extremum.

Neither signed arithmetic mean nor the fixed-length equivalent for the actual r_3 is proved.
