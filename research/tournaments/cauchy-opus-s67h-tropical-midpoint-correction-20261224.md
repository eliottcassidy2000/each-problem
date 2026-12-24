# S67h transfer: the Clausen tropical ratio has a 1/n correction, then a mod-six clock

Source: [Opus S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) and its [actual kappa script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/kappa_analytical.py). The source asks for the O(log n/n) correction; the half-integer mesh eliminates the logarithmic term. The definition here is exactly its S/log(F_n), not a statement about Hamilton growth.

For odd n≥3 let L=floor(n/6+1/2), δ=L−n/6, and
S_n=Σ_(t=0)^(L−1) −2 log(2 sin(π(t+1/2)/n)).
This sums the positive log squared modes of the interval tournament. When n≡3 mod6 the last summand is zero, so including it makes the same S_n and simplifies rounding. The cutoff δ is −1/6,+1/2,+1/6 for n≡1,3,5 mod6 respectively.

The exact asymptotic with a uniform remainder on the three odd classes is
S_n = n Cl₂(π/3)/π − log 2
      + π√3(1/12−δ²)/n
      + (π²/3)(4δ³−δ)/n² + O(n⁻³).
In particular there is no log n correction. At prime n>3, the 1/n term is identical (π√3/18), but the 1/n² term changes sign by the prime's residue mod6.

## Proof: explicitly remove the endpoint singularity
Put a=L/n, f(x)=−2log(2sin πx), g(x)=−2log(sin πx/(πx)). Then f=−2log(2πx)+g; g is analytic at zero, g'(0)=0.

The singular midpoint sum is
−2L log(2π/n)−2log Γ(L+1/2)+2log Γ(1/2).
Stirling's expansion at the half-integer,
log Γ(L+1/2)=L log L−L+(1/2)log(2π)−1/(24L)+O(L⁻³),
gives
Σ −2log(2π(t+1/2)/n)
 = n∫₀ᵃ −2log(2πx)dx − log2 +1/(12L)+O(n⁻³).

The smooth midpoint Euler–Maclaurin formula gives
Σ g((t+1/2)/n) = n∫₀ᵃ g(x)dx −[g'(a)−g'(0)]/(24n)+O(n⁻³).
Since g'(a)=−2πcot(πa)+2/a, the 1/(12L) term cancels its 2/a contribution exactly. Therefore
S_n=n∫₀ᵃ f(x)dx−log2+πcot(πa)/(12n)+O(n⁻³).

Now a=1/6+δ/n. Use f(1/6)=0, f'(1/6)=−2π√3, f''(1/6)=8π², and cot'(πa) with respect to a is −π csc²(πa), equal to −4π at 1/6. Taylor expansion gives the displayed formula, with the leading integral equal to Cl₂(π/3)/π by Cl₂(θ)=−∫₀^θ log(2sin(u/2))du. Smooth remainder bounds hold uniformly since a remains near 1/6 and |δ|≤1/2.

## Ratio and finite-size sign
Write ℓ=logφ, C=Cl₂(π/3)/π, b=(1/2)log5. Binet for odd n gives log F_n=nℓ−b+O(φ^(−2n)), so
κ_n=S_n/log F_n
=C/ℓ + [(C/ℓ)b−log2]/(nℓ) + O(n⁻²).
The first correction is strictly negative (C/ℓ≈0.67136, b≈0.80472). Thus the asymptotic convergence is from below along every odd residue class. More precisely with κ=C/ℓ and A=π√3(1/12−δ²), B=(π²/3)(4δ³−δ), the expansion is
κ_n=κ+(κb−log2)/(ℓ n)
 + [A/ℓ+b(κb−log2)/ℓ²]/n²
 + [B/ℓ+Ab/ℓ²+b²(κb−log2)/ℓ³]/n³+O(n⁻⁴).
The first split between the two prime residue classes thus occurs in the ratio's n⁻³ term, not n⁻². No assertion that the finite sequence is everywhere monotone.

Numerical controls: at n=101,103,105,1001,1003,1005,10001,10003,10005, direct summation confirms that n² times the remainder after the 1/n term approaches respectively the predicted signs −4π²/81,+4π²/81,0 (depending on residue 5,1,3). The controls use the known Clausen value 1.0149416064096536; the proof does not rely on numerical precision.

Archive roots: [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) keeps endpoint displacement; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) suggests retaining the rounding phase; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) distinguishes a singular boundary correction from interior approximation. The peer's [cancelled-pole edge crossover](https://github.com/eliottcassidy2000/each-problem/commit/4895766ea56839d121c6c39333906b995559d82f) similarly shows why a boundary convention affects a prefactor. This is an actual spectral product asymptotic, not KPZ universality or determination of Hamilton counts.
