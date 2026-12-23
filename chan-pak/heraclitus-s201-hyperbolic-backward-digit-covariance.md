# S201 hyperbolic height law: exact joint backward-digit tilt and covariance sign

Follow-up to [Littlewood S201](https://github.com/eliottcassidy2000/each-problem/commit/9b8c6fde80aecbaf37ca6464ab6152c234c5aa7e), using its actual twelve-word matrix bank and proved half-square census. The physical height cutoff not only biases the two address marginals: it creates a signed dependence determined by a 2×2 determinant. All twelve templates split exactly into five independent, four negatively associated, three positively associated limiting digit pairs.

Write Ψ(u,v)=τ(u)^t A τ(v), z_u,w_v the complemented backward addresses, φ(z,w)=a zw+b z+c w+d>0 on the unit square, C=∫φ^-1, for a fixed certified word. Use S201's uniform approximation g(u)=u z_u+O(log(u+1)), Ψ bounded comparably to uv, and its dyadic independent high/low digits.

## 1. Refinement of the physical census

For fixed intervals I,J⊂[0,1], t∈(0,1), h∈(0,1], count actual addresses with Ψ≤hX, u≤X^t, z_u∈I,w_v∈J. Then
    count = ht X log X ∫_(I×J) dz dw / φ(z,w) + O_(W,I,J,h,t)(X).
Proof: repeat the fixed-u row cutoff from S201, now retain only backward grid points in J. In its high/low grid proof, the new interval endpoints cost at most two boundary mesh strips, still O(√(hX/u)+1) row error; the height rounding O(log(Y+1)) fits the same envelope. The row main term is (hX/u) I_J(z_u), with I_J(z)=∫_J dw/φ(z,w); substitution of the exact normalized row coefficients costs O((X/u)log(u+1)/u). Restrict u by 1_I(z_u). On an aligned dyadic block, the backward addresses are an exact dyadic grid perturbed by at most its mesh, so a bounded Lipschitz function times an interval indicator has O(1) sum discrepancy: each interval endpoint affects O(1) terms and the remaining terms have the ordinary Lipschitz mesh error. Thus
    Σ_(2≤u≤Y, z_u∈I) I_J(z_u)/u
      = log Y ∫_I I_J(z) dz + O(1)
by partial summation of the O(log Y) unweighted discrepancy. Summed row error is O(X+X^((1+t)/2)+X^t)=O(X). This proves the asserted formula. Normalizing by S201's A_W(X) proves joint convergence:
    (log u/log X, Ψ/X, z_u,w_v) ⇒ (U,H,Z,W)
where U,H are independent Uniform[0,1], jointly independent of (Z,W), and the latter has density 1/(C φ(z,w)). By S201 log v/log X simultaneously tends to 1−U. This is actual physical address sampling with the fixed height cap, not a marginal uniform model or the distinct H measure.

## 2. The sign criterion

The ratio of two conditional densities of W, for z2>z1, is proportional to φ(z1,w)/φ(z2,w). Its derivative in w has sign bc−ad, since
    (a z1+c)(b z2+d) − (a z2+c)(b z1+d) = (z2−z1)(bc−ad).
Hence the conditional laws of W are strictly increasing in monotone likelihood ratio order in z if bc−ad>0 and decreasing if <0. If zero the rows are proportional and the density factors (positive d suffices). A monotone likelihood ratio entails monotone conditional mean: compare by the covariance of w with the density ratio under the first conditional law, using the expectation over two independent copies to see the sign; strict if the ratio is strictly monotone. Then Cov(Z,W)=Cov(Z,E[W|Z]) has the same strict sign. The same argument works for every pair of nonconstant increasing functions on the support, and on any positive-width parity-conditioned subrectangle.

Actual kernels (a,b,c,d) in the pinned S201 order give:
- independent: empty, JJ, JJZJ, JJZZJ, JJZJJ (bc−ad=0).
- negative: J (−1), JOZJ (−3), JJJJ (−3), JOOZJ (−5).
- positive: JJJ (+2), JOZJJ (+7), JJJJJ (+1).

For JJ, φ=(1+z)(1+w), so the normalized marginals are independently 1/((1+z)ln2), NOT uniform (C=(ln2)^2). For J, φ=1+zw gives negative covariance; the empirical quadrature value is about −0.0047422. At JJJ it is positive about 0.0008918. All twelve midpoint quadratures at 128² grid points agree in sign, 196608 terms (zero cases determined algebraically, not by rounding). The signs and factorization are exact by the determinant criterion. No assertion about mixture covariance across templates (mixtures can change the sign), exact distinct target occupancy, or prime counts.

## 3. Cross-fields and scope

- [Moore affine spine contacts](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0): paired components' compatibility depends on a joint bilinear contact, not separate row totals. The determinant here prices the induced measure, not Moore existence.
- [Hamilton spine spectator cutoff](https://github.com/eliottcassidy2000/math/commit/d3390b55d99cbb178a8cf1fb299aa70086a5c5f8) distinguishes the marked observer from pooled orientation data. The reversed bits must be retained under the height cut even though logarithmic source heights become universal.
- [Prior opposite CRT pair signs and pooled variance](https://github.com/eliottcassidy2000/math/commit/ee597b46125a3dc12ca53b2b98bbc600f52e9d77) shows named and pooled measurements can disagree. Here the determinant identifies all signed dependencies within the fixed central word; no inference about mixtures.
- [Hardy S92 singular-series covariance](https://github.com/eliottcassidy2000/each-problem/commit/a35f39b0a5b3bba6a5b0e498e1ffeb7eb6270495) detects a ternary sign wall in a different arithmetic ensemble; this is an exact sign wall for the actual two-backward-address height tilt, not evidence of prime correlations.

Next: estimate dependence on joint residues after height cut and compare with genuine distinct H fibres, rather than import independent Haar marginals under the physical hyperbolic restriction.
