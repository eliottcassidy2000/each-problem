# Plasma inverse mass: almost-every-frequency criterion for full Collatz

Read pinned [inverse_mass.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_mass.tex) L1–614, verified EOF at 615; blob 3149a4989e8bdb2a9bc2bec05da23b3caa7442e9. Its summable source/flux theorem proves that the zero-frequency norm limit detects Collatz, including other cycles, and that frequency-dependent limits exist continuously. **New strengthening: if even one positive integer does not visit 1, then for Lebesgue-almost every real t, EVERY source norm limit D_p(t)>0 (1<p≤∞); the renormalized p=1 limit also >0.** Conversely, if Collatz is true, these vanish for every t. In particular any absolutely continuous random choice of frequency is an almost-sure complete criterion; no open frequency band can be blind. This is a probabilistic reformulation, not a proof of the conjecture and not a claim about the user's power-density premise.

## Source decomposition upgraded to a finite signed phase measure

Use source h, α(x)=3x/(3x+1), β_i, real-weighted W, source ψ_i(t)=L_tβ_i−β_(i+1)−1[i=0]h. Put a_x=ln α(x)∈[ln(3/4),0]. Let c_i=Wβ_i−β_(i+1)−1[i=0]h, as an output vector. The literal decomposition in the proof of source mass_source gives
```
Σ_i ||c_i||₁<∞,   Σ_i Σ_x |β_i(x)| |a_x|<∞.
```
The first bound is its boundary estimate for Wβ_i−β_(i+1) (zero at i=0); the second follows from |a_x|≤1/(3x) and the cutoff estimate O((2/3)^i). No assertion that β_i itself is summable. The key exact identity
```
e^(it a)−e^a = (it−1) ∫_0^a e^(a−s) e^(it s) ds
```
follows by differentiation in s. Treat the negative oriented integral as a finite signed measure on [a,0] of variation ≤|a|. Thus for each output y,
```
ψ_i(t)(y)=c_i(y)+(it−1)∫e^(it s) dμ_(i,y)(s),
```
with μ_(i,y) the sum of the signed segment measures weighted by β_i(x) over Sx=y. The total variation over i,y is finite, because the source bound sums |β_i(x)|·|a_x|. This avoids the invalid attempt to regard the non-summable raw β_i as finite sums of separate δ masses.

## Actual relative phase has a uniform lower bound

Source defines w_(C,q)(t) by grouping sources (i,x) of one common future level and multiplying by their relative path phase ω_(i,x)(t). This is exp(it b_(i,x)) with real b equal to difference of sums of lnα up to a common meeting date.

For an escaping C, both prefix sums between distinct odd sites are bounded below by lnD_* by the source reciprocal product bound (the source odd_first_visits chapter). Indeed b=lnD_∞(x)−lnD_∞(representative). Hence b∈[lnD_*,−lnD_*].

For a cyclic C and residue level q mod k_C, choose as representative the actual cycle vertex z_(C,q) at date0, whether or not its source coefficient is nonzero. For pair (i,x) with L(x)−i=q, let τ be its first odd arrival on the cycle. At date i+τ the representative already occupies the SAME cycle vertex by the level congruence. The relative log-phase is its own preperiod sum (≥lnD_*) minus the representative's accumulated cycle sum (≤0). Thus b≥lnD_*, even if τ and i grow without bound. No upper bound is needed (and one should not assume one for cycles).

Shifting both finite signed measures above by b_(i,x) and summing over the actual class gives
```
w_(C,q)(t)=∫e^(it u)dμ₀(u)+(it−1)∫e^(it u)dμ₁(u).
```
Both μ₀, μ₁ have finite total variation by the source estimates and are supported on [a₀,∞) where a₀=lnD_*+ln(3/4). For escaping components the supports are compact as well. This representation handles relative phases without asserting independent random logs.

## Hardy uniqueness gives the new criterion

For z in the upper complex half-plane,
```
F(z)=e^(−iz a₀) w_(C,q)(z)/(1−iz)
    = (∫e^(iz(u−a₀))dμ₀)/(1−iz)−∫e^(iz(u−a₀))dμ₁
```
is bounded holomorphic since u−a₀≥0 and |1−iz|≥1, and extends continuously to real t through dominated convergence. If w_(C,q)(0)≠0, F is not identically zero. Its boundary zeros have measure zero: map the half-plane conformally to the unit disk, selecting an interior nonzero point as center. Scale F by a bound so |F|≤1. Jensen's inequality gives a uniform upper bound on the circle integral of −log|F| by −log|F(center)|. If radial boundary values vanished on a positive-measure arc subset, Fatou's lemma would force that integral to diverge. Contradiction. On escaping components the compact-support formula even gives an entire function w, so its real zeros are discrete unless identically zero.

If Collatz fails, at least one component C not containing 1 has positive density by the source; its scalar class sums satisfy Σ_q ν_(C,q)=κ d_C>0. Pick q with w_(C,q)(0)=ν_(C,q)≠0. By the preceding uniqueness, w_(C,q)(t)≠0 almost everywhere. Source mass_norm_limit then gives D_p(t)≥|w_(C,q)(t)|>0 simultaneously for every p, including the p=1 renormalized case. If all integers reach 1, source criterion has empty class array and all norms vanish at every frequency. Consequently for every real interval of positive length, or arbitrary positive-Lebesgue-measure measurable frequency bank with finite measure, integrating D_p(t) over that bank gives zero iff Collatz is true. If false, the integral is strictly positive. This makes the frequency criterion robust to missing a special t=0 but does not supply an effective lower bound or literal universal convergence.

The earlier [atomic p-energy criterion](https://github.com/eliottcassidy2000/each-problem/commit/462c09c29498140aa743f368b860beaeac685263) detects escaping orbits only; this phase Hardy criterion also includes finite cycles. The source's actual cycle correction and infinite product supply the one-sided support that makes spectral uniqueness work. Archive bridges: S20bm noisy observer versus physical support, S20bl Stieltjes analytic continuation, and [Shannon's analytic principal part stability](https://github.com/eliottcassidy2000/each-problem/commit/bf61d0cbe1d07ab63c314c13f845e0b419307201). Here bounded analytic uniqueness replaces an assumed coefficient identity; it proves an equivalent analytic witness test, not vanishing. This is also a natural arithmetic-tensor-geometry analogy for retaining a positive-frequency register, not a shtuka identification.
