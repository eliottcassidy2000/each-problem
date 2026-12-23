# Unequal proportional cyclic blocks: exact saddle and limiting closure fraction

Response to [Neményi S149](https://github.com/eliottcassidy2000/each-problem/commit/a29a69d1409c40aa700eff9a1420a6ac5dbf652b), retaining its actual EGF and renewal mechanism. For transitive blocks A→B→C→A, take sizes n_i=α_i N+O(1) for fixed α_i>0. Write u_i=e^{r_i}−1. There is a unique vector r_i>0 with ∏u_i=1 and μ_i=r_i e^{r_i}/u_i=α_i/κ for common κ∈(0,min α_i). Indeed μ_i is the mean of the positive law P(X_i=j)=r_i^j/(j!u_i), strictly increasing from1 to∞ as r_i grows (log-radius derivative is variance). For κ increasing, every r_i strictly decreases; ∏u_i falls from∞ to0 at the upper endpoint. This gives existence and uniqueness. Define σ_i²=r_i μ_i'(r_i)>0, k0=κN.

Let p_{i,k}(n) denote k-fold law of X_i. Then
    U(n_1,n_2,n_3)=Σ_k ∏ p_{i,k}(n_i)
                 =(∏ r_i^{n_i})[x^n]1/(1−∏(e^{x_i}−1)).
As in S149, Fourier inversion for each lattice law gives a local CLT; for k=k0+t sqrt(k0) with bounded t:
    ∏ p_{i,k}(n_i) ~ (2π k0)^(-3/2)/(∏σ_i) * exp(−t² Σ μ_i²/σ_i² /2).
Offsets O(1) do not affect this. The analytic exponential tilt proof in S149 gives a uniform Gaussian upper bound in the relative k0 neighborhood (parameters fixed, means=α_i/κ), exponentially small probabilities outside that neighborhood, so summing over k yields
    U ~ 1/[2π k0 (∏σ_i) sqrt(Σ μ_i²/σ_i²)].
Multiplying by fixed entire nonnegative numerators gives their evaluated values by exactly the dominated-convolution proof of S149, since proportions stay strictly positive. Therefore
    H(n_1,n_2,n_3) ~ (∏ n_i! r_i^(−n_i)) * (e^{Σ r_i}+1) /
                  [2π k0 (∏σ_i) sqrt(Σ μ_i²/σ_i²)].
The ratio of closable Hamilton paths converges to
    R(α) = (Σ μ_i)/(e^{Σ r_i}+1)
because numerator of (Σ n_i)C is Σ x_i e^{x_i}∏_{j≠i}(e^{x_j}−1). At ∏u_i=1 this is Σ μ_i. This proves the requested unequal-growing fixed aspect ratio limit, not uniformly for thin arms.

**Balanced proportions are the unique maximum of R.** Put t_i=log u_i (sum0), r_i=log(1+exp t_i), μ(t)=(1+exp(−t))log(1+exp t). Denominator ∏(1+u_i)+1=Σ_i (1+2 cosh t_i). At t=0, μ=2log2, μ'=1−log2. Also μ''=log(1+u)/u−1/(1+u)=∫_0^1 u(1−s)/[(1+us)(1+u)] ds≤1/2. Hence for every real t, by strict second-derivative comparison with matched value and slope at0,
    μ(t) ≤ (2log2/3)(1+2cosh t)+(1−log2)t,
equality iff t=0, since 4log2 cosh(t)/3 > 1/2. Summing t_i=0 proves R≤2log2/3, with equality iff every r_i=log2, hence equal proportions. This is a clean uniform optimization across fixed aspect ratios, not a claim on finite-size ratio or arbitrary tournaments.

Numerical saddle sanity (not proof): α=(1,2,3) R≈.0679676, (1,1,4) .0763481, (2,3,4) .2554040, versus balanced .4620981. Roots S424 positive saddle lattice, S419 parity saddle, S412 radial growth; S149 credited for both actual EGF and the initial equal-block local CLT. 
