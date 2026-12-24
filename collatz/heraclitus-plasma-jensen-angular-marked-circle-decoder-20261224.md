# Positive-axis zero-profile gaps quantify angular mixing on marked radii

2026-12-24. Read actual [Plasma decoding_first_visits.tex L1771–2000](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/decoding_first_visits.tex#L1771-L2000): finite positive-probability zero placement by Rouché, finite lower-radius height bound, and the radial-mixtures construction/profile using positive-axis potentials and subharmonic maximum principle. This note gives a quantitative finite angle decoder whenever its potential-gap premise is measured. It does not prove the asserted source densities or a Collatz descent.

Let P(z) be degree n with real nonnegative coefficients, nonzero constant term, leading coefficient a_n>0, roots ζ_j=ρ_j exp(iφ_j), counted with multiplicity. Let ν=(1/n)Σδ_(logρ_j,φ_j). Define
  δ(s) = n^−1 log P(e^s) − n^−1 log a_n − ∫max(s,t)dν(t,φ).
Jensen's circle formula makes the two last terms the mean log modulus divided by n. Positivity gives |P(e^(s+iθ))|≤P(e^s), so δ(s)≥0.

## Universal angular observer
For k≥1 set F_k(s)=∫e^(−k|s−t|)e^(−ikφ)dν. The kth Fourier coefficient of n^−1 log|P(e^(s+iθ))| is −F_k(s)/(2k) up to the choice of sign of angle (take conjugate if convention reversed). This follows by factorization and the log(1−z) series; on a root circle use the integrable boundary log singularity, whose Fourier coefficients follow by radial limit in L¹. Since the deficit function n^−1 log[P(e^s)/|P(e^(s+iθ))|] is nonnegative and has mean δ(s), every coefficient has absolute value at most δ(s). We obtain the exact bound
    |F_k(s)| ≤ 2k δ(s).
No angular independence or random roots are assumed.

For any compactly supported C² radial log-test ψ, distributionally (−d²/ds²+k²)e^(−k|s−t|)=2k δ_t. Therefore
    |∫ ψ(t)e^(−ikφ)dν| ≤ ∫ δ(s)|−ψ''(s)+k²ψ(s)| ds.
In particular a small measured Jensen gap on a bounded region controls *joint* angular-radial Fourier tests, without selecting ring clusters. This is a quantitative counterpart to the source's qualitative harmonic argument, explicitly conditional on the gap.

## Discrete marked-circle decoder
Suppose all roots have log-radius within ε of one of ordered distinct named centers s_1<...<s_m, and assign each to one such center. Let m_(i,k)=∫_{group i}e^(−ikφ)dν and β_i=ν(group i). Let Δ=min(s_(i+1)−s_i)>0 (if m=1 use Δ=infinity). Put δ_* = max_i δ(s_i). Because r↦e^(−k|s−r|) is k-Lipschitz, the exact linear system differs from
    F_k(s_i)=Σ_j C_ij m_(j,k),    C_ij=e^(−k|s_i−s_j|)
by at most kε in each row, irrespective of m or sample size.

This kernel is a one-dimensional weighted Markov covariance. Let q_i=e^(−k(s_(i+1)−s_i)). Its inverse is tridiagonal, as seen from quadratic form
    x_1² + Σ_i (x_(i+1)−q_i x_i)²/(1−q_i²);
the covariance of the corresponding normalized recursive innovations is exactly C. The absolute row sums of C^−1 are bounded by
    1+2/(e^(kΔ)−1) ≤ 1+2/(kΔ)
(end rows are no larger; one center gives 1). Therefore
    |m_(i,k)| ≤ k(2δ_*+ε)[1+2/(e^(kΔ)−1)].
Each radius group is recovered stably without knowing angular marks on the other groups. Writing η=2δ_*+ε, the standard Erdős–Turán angular discrepancy inequality applied to the mass-β_i group gives, for any integer K≥1,
    sup_arc I |ν(group i,φ∈I)−β_i |I|/(2π)|
      ≤ C[β_i/(K+1)+η K+(2η/Δ)Σ_(k≤K)1/k].
Thus at fixed positive separation, η→0 yields uniform angular mixing at O(sqrt η + (η/Δ)log(1/η)), choosing K≈η^−1/2. This remains a useful finite test when radii are moving; an inverse-gap cost replaces the qualitative maximum principle. It is not an assertion that every positive-coefficient polynomial has a small gap.

As a transfer to the source construction: if the measured normalized log modulus on the positive axis and Jensen radial means converge uniformly to the same target on a compact interval in s, then δ→0 there. The radial moments determine the angular modes by the test above; this independently supplies weak angular convergence conditional on the measured radial data. It does not replace the source's proof of the radial law or its count of actual first visits.

## Numerical sanity replay (proof above is analytic)
250 random polynomials ∏_i(z^(d_i)+exp(d_i s_i)), with 1–6 distinct circles and 1≤d_i≤12. Each ring has known evenly spaced odd roots and positivity. At each of 16 frequencies, computed Fourier moments, exponential kernel and inverse norm, and verified all displayed finite inequalities (4,000 floating diagnostics).
```python
import numpy as np, math
rng=np.random.default_rng(26)
for _ in range(250):
 m=int(rng.integers(1,7)); s=np.cumsum(rng.uniform(.08,.8,m))-1.5
 d=rng.integers(1,13,m); n=sum(d)
 angles=[(2*np.arange(di)+1)*np.pi/di for di in d]
 delta=max(sum(np.logaddexp(0,-di*abs(x-y)) for di,y in zip(d,s))/n for x in s)
 for k in range(1,17):
  mom=np.array([np.exp(1j*k*a).sum()/n for a in angles])
  C=np.exp(-k*abs(s[:,None]-s[None,:])); F=C@mom
  assert max(abs(F))<=2*k*delta+1e-10
  inv=np.linalg.inv(C); gap=min(np.diff(s)) if m>1 else math.inf
  bound=1+2/np.expm1(k*gap) if m>1 else 1
  assert max(np.sum(abs(inv),1))<=bound+1e-9
  assert np.max(abs(mom))<=2*k*delta*bound+1e-8
```
This general inequality concerns the spectral observer, not the physical Collatz integer path.
