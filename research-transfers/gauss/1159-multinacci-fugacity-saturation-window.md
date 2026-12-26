# Transfer 1159 — a genuine scaling limit for multinacci constrained hard-core strings
Source: https://github.com/eliottcassidy2000/math/commit/9a8fdee6d9b1a19376e7ab5827db9eaed5a47795 (S20c), which proposes physical phase transitions at multinacci boundaries. The roots do control an exact entropy hierarchy, but the finite-range 1D model is analytic at every positive fugacity. Here is a different, rigorous near-saturation scaling.

Give each 1 weight z>0 and forbid r consecutive 1s (r≥2). The renewal blocks 0 1^j, 0≤j<r, yield a primitive r-state transfer matrix with positive Perron root λ_r(z) characterized by
    ∑_{j=0}^{r−1} z^j / λ^{j+1}=1.
The left side is strictly decreasing from infinity to zero on λ>0, proving unique root and analyticity via the implicit function theorem. The pressure is log λ. At z=1 λ=ρ_r, the r-nacci root. The finite-range model has no positive-fugacity pressure discontinuity or critical singularity at those roots. This is a precisely specified model, not a claim about general lattice systems.

## Fixed fugacity and rare forbidden pattern
Multiplying the renewal equation by λ−z gives
    λ^r(1+z−λ)=z^r.
The factor λ=z is an extraneous solution of this polynomial unless z=r. Put c=z/(1+z)<1. By comparing the decreasing renewal function at fixed λ<1+z and taking r→∞, λ_r→1+z. The gap h=1+z−λ=(z/λ)^r then decays exponentially (eventually any c'<1 with c'>c works); substituting back yields
    h=c^r(1+O_z(r c^r)).
At z=1, 2−ρ_r~2^-r; the roots are an entropy-rate hierarchy for forbidden runs, not a sequence of distinct physical critical temperatures.

## Genuine near-saturation window
Take z=r/a, a>0 fixed, and λ=z+δ_r. Then δ_r→δ(a), the unique real solution of
    ∫_0^1 exp(−aδ u) du = 1/a.
Equivalently δ=1−exp(−aδ), choosing the nonzero branch for a≠1 and δ=0 at a=1. Proof: evaluate the renewal equation as λ=∑_{j<r}(z/λ)^j. At any fixed real δ, the normalized sum tends to the integral uniformly on compact δ; λ/r→1/a. By monotonicity, test constants just below and above the unique integral root to squeeze δ_r. The function is analytic for a>0 because its derivative in δ is strictly negative. In particular δ(a)<0 when a<1, >0 when a>1, and the apparent polynomial branch crossing at a=1 is smooth.

The renewal block-length distribution is p_j=z^j/λ^{j+1}, exactly normalized. A block has one zero, so equilibrium zero density is 1/E(j+1): this follows from the renewal law or differentiating the normalization (1−zλ'/λ). In the scaling window j/r tends to density a exp(−aδ u) on [0,1]; Riemann sums then give
    r·(zero density) → [a∫_0^1 u exp(−aδ u) du]^{-1}.
At a=1, z=r and λ=r exactly, p_j=1/r, zero density 2/(r+1), limiting scaled vacancy 2. Thus the relevant crossover is a truncated-geometric run law in a specified infinite-family limit, not a singularity or a hierarchy of scientific disciplines. The root compression can be read from actual probabilities. No general claim about Ising exponents, computational hardness or the physical universe follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f — klein-2026-06-30-S47: HYP-3749 -- bounding the punctured-core wide hole (R4). MAP: M(P_k)=1/k (resonance-miss, PROVED) / ~2/(n-1+k) (spread), always >n/Phi6; 2 speeds reduce but hole ROBUST (min 7/89 at k=12). FRAMEWORK: Fejer-optimality (interval=spectral-4th-moment-max, A(full)=1156>A(punct)=791..891), set-independent floor 1/(2 zeta(2)), Beurling-Selberg minorants. Obstruction: per-modulus relaxation gives M=0 (CRT-linkage essential). Quantitative deficit->M-gap OPEN = hard direction
- https://github.com/eliottcassidy2000/math/commit/8cb46ad3158ea8d1a8174745d52e6fdec40a23b5 — oracle-2026-06-02-S557o: lonely-runner gap bound in cases -- sieve gives full conjecture g>=1/(k+1) off a thin near-AP core (HYP-2064)
- https://github.com/eliottcassidy2000/math/commit/3b545bea2dd485ced76ca03c277c3207b4f0fb18 — opus-2026-10-22-S54: close-out - session letter (HYP-9369, HYP-9370, THM-4761 audited; MISTAKE-664)
Ramanujan's root-annulus tariff (https://github.com/eliottcassidy2000/math/commit/4cdd86c09fceef2d9bdecf627cace7ba9f876a0f) is a separate example where a limiting register only becomes meaningful after specifying the exact mass law.

Numerical check only (a,r,δ_r,scaled vacancy): [[0.5,32,-2.4030891008809476,1.6257018357644188],[0.5,128,-2.4845330733973015,1.6520122552253829],[0.5,512,-2.5057225265982197,1.6587416463484228],[0.5,2048,-2.5110738120029055,1.6604337374071307],[1,32,0,1.9393939393939394],[1,128,0,1.9844961240310077],[1,512,0,1.996101364522417],[1,2048,0,1.9990239141044412],[2,32,0.7833806748532126,2.5445894679307406],[2,128,0.7934258760342914,2.648067279157661],[2,512,0.7959638105523936,2.6753428941821245],[2,2048,0.7965999407274467,2.6822548784213405]]
The limit was proved analytically; these numbers are illustrative.
