# Critical random-address shell occupation: constant and Gaussian-scale tail

Chronological transfer 290/5415, manifest index4935. Source: [archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3110-from-opus-2026-09-26-opus-s9-collatz-oscillation-2.md).

The S9 calibration conjectures sqrt(L) shell revisits for a random critical address, not an established actual-orbit property. Make this toy law quantitative. Put a=log₂3, p=1/a, v=a−1, and S_t=a B_t−t for iid Bernoulli(p) increments. For a fixed bounded real interval I of width W>0, let V_L=Σ_{t=1}^L 1[S_t∈I]. Then

 E V_L ~ (2W/√(2πv))√L.

Proof: S_t takes lattice values a j−t, j∈Z. For j with a j−t∈I, j−pt=O_I(1). The binomial local central limit estimate gives probability (1+o(1))/√(2πtp(1−p)), uniformly over these values. Their count c_t is the number of integers in (t+I)/a; this bounded periodic function of {t/a} has mean W/a. Since a is irrational, rotation equidistribution gives Σ_{t≤L}c_t=(W/a)L+o(L); summation by parts yields Σ_{t≤L}c_t/√t=(2W/a+o(1))√L. The formula follows using a²p(1−p)=v. Endpoints do not affect the mean.

Uniform tail: for ANY starting height, any interval of width W, and t≥1, the hit probability at time t is ≤A(W+1)/√t with an absolute A for this fixed p. By independence of future increments at each marked time, the rth binomial moment satisfies

 E binom(V_L,r) ≤ [A(W+1)]^r Σ_{g_i≥1, Σg_i≤L} ∏g_i^(−1/2)
 ≤ [A(W+1)√π]^r L^(r/2)/Γ(1+r/2).

For the second inequality use g^(−1/2)≤∫_{g−1}^g s^(−1/2)ds and integrate over the simplex. With B=A(W+1)√π, Stirling's lower bound on Γ implies P(V_L≥z)≤C exp(−c z²/(B²L)) for z≤L, by choosing r=floor(c' z²/(B²L)) and using binom(z,r)≥(z/r)^r (for small z enlarge C). Explicitly Γ(1+r/2)≥(r/(2e))^(r/2) for even r; choose an even r at most z²/(8e B² L) and at most z, so the ratio is ≤2^(−r). This worked with a fixed interval; to choose one of N marked shells adaptively, union bound costs N. For a random zero-drift height path there is no hidden independent-trial model for visits; the ordered gap convolution supplies the dependence correction.

This proves the sqrt(L) calibration with the exact coefficient and useful upper tail, not HYP-9161 for real Collatz orbits, nor the landing multiplicity (which further requires a named terminal hit), nor an equivalence with Gilbreath. The archived defect-clearing finite chain and the present return count use different kernels.
