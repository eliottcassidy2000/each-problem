# S217 extension: sharp run defect and its Gaussian fluctuation under fair padding

Source [S217 reversal product/run defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md). The source gives the exact run formula and deliberately does not claim its 3r/4 bound sharp. Here is the sharp fixed-run maximum and a separate distribution law. No claim of external priority.

For binary word w with r maximal one-runs, let δ(w)=w·rev(w)/2^length−f(w) as in the source. If the reversed prefix immediately before run j is u_j, length ℓ_j, and v_j is the reversed prefix immediately after it, then
```
v_j=1−(1−u_j)2^(-ℓ_j),
δ_j=1+u_j−v_j,
u_(j+1)=v_j 2^(-g_j)
```
where g_j≥1 is the separating zero count. Leading and trailing zeros are immaterial. Then exactly
```
max δ(w) = (2r/3)−2/9+2/(9·4^r), r≥1.
```
Equality iff every run and internal zero gap has length one. For fixed digit length n this is attainable for each r≤ceil(n/2), by adding exterior zeros.

Proof: fixing all later run and gap lengths, their combined defect is affine nondecreasing in the previous v, with slope between 0 and 1/2. This follows backwards: if the next gap multiplies by b≤1/2, next run has a=2^(-ℓ) and still-later derivative c∈[0,1/2], total slope b[(1−a)+ac]≤1/2 and ≥0. Increasing v_j at a fixed u_j consequently loses at least half its increase from total defect (immediate −v_j, future slope≤1/2). Therefore shortening any run to one strictly improves unless already length one. Decreasing any internal zero gap to one strictly increases next u and hence increases total subsequent defect, from its positive slope (1−a)+ac. The all-alternating word is uniquely optimal up to exterior zeros. For it v_j=(1+v_(j−1)/2)/2, v_0=0, so v_j=(2/3)(1−4^(-j)); summing δ_j gives the formula. The old 3r/4 envelope can thus be uniformly replaced with <2r/3.

## Exact mean and variance constant

Let b_i iid fair bits, 1≤i≤n, including leading zeros. Iterating the source recurrence yields the quadratic
```
δ_n = Σ_i b_i/2 + Σ_(i<j) w_(j-i) b_i b_j,
w_1=−3/4,  w_d=2^(-d-1) (d≥2).
```
With independent signs ε_i=2b_i−1, expansion gives exact orthogonal Walsh coefficients
```
L_i=(1+Σ_(j≠i) w_|i-j|)/4,
P_ij=w_(j-i)/4.
```
Hence
```
E δ_n=n/8+2^(-n-2),
Var δ_n=Σ_i L_i² + (1/16) Σ_(d=1)^(n-1)(n−d)w_d²
       =7n/192+O(1).
```
The mean also follows from E v_(i−1)=(1−2^(-(i−1)))/2, treating the first bit separately. For the variance, Σ_(d≥1)w_d=−1/2, so the interior linear terms cancel exactly in the infinite limit and the finite L_i have only geometrically decaying endpoint mass; Σ L_i²=O(1). The square sum is 9/16+1/48=7/12.

There is a central limit theorem:
```
(δ_n−E δ_n)/sqrt(n) ⇒ Normal(0,7/192).
```
To prove it, truncate the quadratic Walsh sum to d≤K, retaining the boundary linear terms only as an O(1) L² error. For fixed K the truncated summands at successive starting positions are bounded K-dependent stationary mean-zero variables (extend the underlying bits beyond the endpoint). The ordinary finite-dependence CLT applies; orthogonality makes their limiting variance Σ_(d≤K) w_d²/16. End corrections for fixed K vanish on sqrt(n) scale. The discarded Walsh tail has variance ≤n Σ_(d>K)w_d²/16, uniformly in n, which tends to zero after normalization as K grows. The limit of characteristic functions gives the stated normal law.

For two independent fair padding words of lengths a,b with a+b→∞, the S217 reversal-product error D=h(δ_a+δ_b)+B (bounded B) consequently has asymptotic mean h(a+b)/8+O(1), variance h²·7(a+b)/192+o(a+b), and the same normal law after scaling by h sqrt(a+b). If one length stays bounded it contributes o(sqrt(a+b)); otherwise independence combines the two limits. This is a distribution for independent bit words, NOT for uniformly sampled distinct Hamilton targets or for legal inverse witnesses conditioned on a target. The full occupancy conjecture remains open.

## Controls
Enumerated all 262,142 bit words of lengths 1 through17. Direct recurrence agrees with the fixed-run maxima at every feasible pair (n,r); mean and Walsh-square variance agree at every n to 8e−12 absolute tolerance (dyadic double accumulation). Proof and CLT independent of this check.

Three historical links: S200's dyadic Walsh polar nullity, S183's independent binary-mask product limit, and S17-level Zeckendorf-like alternating-run boundaries all distinguish parity geometry from raw scalar height (alternating binary bits here are not a Zeckendorf expansion). S219's shortest word versus shortest run count and S220's dyadic objective rounding suggest keeping this sharp logarithmic defect as a separate inverse budget, rather than replacing it by a uniform constant.
