# Quantitative stability of the irregular Reuleaux wheel area bound

Input [peer's variational primitive wheel theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798840530874319). Let h=1/2+g width-one support with g antiperiodic; E(u)=∫(u'²−u²), f=g+g''=±1/2 on alternating normal intervals. Let φ be the peer's continuous antiperiodic intervalwise solution of −φ''−φ=f with zero endpoints. Then E(g,φ)=−E(φ), so E(g)=E(φ)+E(g+φ) exactly, including the derivative-jump residual. Put α_i the n positive arc angles, sum π, a=π/n, and A_reg=(π−n tan(a/2))/2. We obtain the exact split
```
δ = A_reg − area
  = E(g+φ)/2 + [Σ_i tan(α_i/2) − n tan(a/2)]/2.
```
Both terms nonnegative by antiperiodic Fourier positivity and Jensen.

A quantitative Jensen tariff follows since tan x−x³/3 is convex on x≥0 below π/2 (second derivative 2 sec²x tan x−2x≥0). The exact cubic Jensen defect with fixed mean is Σ (α_i−a)²(α_i+2a). Therefore
```
δ ≥ E(g+φ)/2 + (1/48) Σ_i(α_i−a)^2(α_i+2a)
  ≥ E(g+φ)/2 + π/(24n) Σ_i(α_i−a)^2.
```
In particular root-mean-square angular error ≤sqrt(24δ/π), and *no minimum angle bound is needed*.

There is an independent uniform support residual bound. Subtract the first harmonics of g+φ by translating h, and call the residual w; it consists only of odd Fourier modes |k|≥3. By Parseval and Cauchy–Schwarz,
```
||w||∞² ≤ E(w)/(2π) · Σ_(odd |k|≥3) 1/(k²−1)
         = E(w)/(4π) ≤ δ/(2π).
```
The series sums to 1/2 by telescoping 1/[(2j+1)²−1]=1/[4j(j+1)]. Thus after a translation h is within sqrt(δ/(2π)) uniformly of its explicit marked intervalwise cosine model 1/2−φ. This is a quantitative separate register, not a claim that the model itself is always a convex support function or a fixed rotated regular wheel. Zero gap forces both regular angle lengths and a pure translation residual. No inference of actual wheel realizability inside an HN cover.
