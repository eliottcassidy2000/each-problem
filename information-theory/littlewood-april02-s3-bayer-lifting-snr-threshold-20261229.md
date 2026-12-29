# April2 S3 transfer: exact Bayer lifting and a Gaussian signal-to-noise threshold

Source [Opus April2 S3](https://github.com/eliottcassidy2000/math/commit/93180689d6cf6454b8831597c2c48bcd837dad04). The new archived results compare 8-bit processed RGB from two raw camera files with PNG, plus a Bayer residual-entropy experiment. The following real mathematical threshold uses an idealized Gaussian model, not a fit to those photographs.

## Exact integer four-coordinate chart

For tile (R,G1,G2,B), let D=G1−G2, A=G2+floor(D/2)=floor((G1+G2)/2), U=R−A, V=B−A. The inverse is
G2=A−floor(D/2), G1=G2+D, R=A+U, B=A+V.
Thus it is a bijection on integer tiles (and the floor handles negative D without dropping green parity). More generally A=G2+f(D) with ANY integer-valued f is a reversible lifting chart by the same inverse. It preserves joint entropy exactly. For finite bounded sensor values, the signed contrast fields may need an extra bit; clipping or truncation is a separate noninvertible operation. Actual Bayer labels depend on the recorded CFA and crop parity, whereas the source labels the four parity subarrays in one fixed order.

## What the average actually buys in an ideal noise model

Consider real observations X_j=S+N_j for four channels, where S is independent zero-mean Gaussian common signal of variance τ² and the N_j mutually independent centered Gaussian noises of equal variance σ²>0. This is a deliberately restrictive common-signal model, not a camera calibration. For the unrounded green-average chart:
Var A=τ²+σ²/2, Var D=2σ², Var U=Var V=3σ²/2.
The two outer contrasts have covariance σ²/2, so they are not independent after lifting. In the one-green anchor chart (G1,G1−G2,R−G1,B−G1), the four marginal variance product is (τ²+σ²)(2σ²)^3. The average chart's product is (τ²+σ²/2)(2σ²)(3σ²/2)^2. Their ratio is therefore exactly

(9/16)(τ²+σ²/2)/(τ²+σ²).

Sum of the four Gaussian marginal differential entropies changes by half log₂ of this ratio per tile, or quarter of that per Bayer site. Both real transforms have determinant magnitude1 and preserve joint differential entropy. This is a comparison of separate-marginal models, not loss of information.

There is also a sharp threshold for whether the mean chart beats the FOUR ORIGINAL separate marginals. Put x=τ²/σ². The variance-product ratio to the original is

(9/2)(x+1/2)/(x+1)^4.

Its derivative is strictly negative on x≥0, from log derivative 1/(x+1/2)−4/(x+1)<0. It falls from9/4 to0 and crosses1 at the unique root of (x+1)^4=(9/2)(x+1/2), x=0.4304698293559... . Thus even a reversible average/difference chart can worsen the sum of marginal Gaussian entropies when common signal is weak relative to independent noise. There is no contradiction with joint entropy invariance. This finite signal-to-noise boundary is exact within the stated model.

For unequal independent noise variances v1,v2>0 at the green sites, set A_w=wG1+(1−w)G2 and keep D,U,V as above. Let V_w=w²v1+(1−w)²v2. The marginal variance product is
(τ²+V_w)(v1+v2)(v_R+V_w)(v_B+V_w);
it is minimized exactly by w=v2/(v1+v2), the inverse-variance weight. The corresponding integer chart with f(D)=floor(wD) is still bijective, but the Gaussian differential-entropy formula does not apply exactly after rounding. This gives an explicit mathematically motivated model-selection direction rather than assuming the arithmetic midpoint is always optimal.

## Archived numeric audit

The source's two full-size raw-derived 8-bit RGB size ratios imply 13.83952% and16.72300% reductions relative to PNG. These are sizes reported by tic_size, which parses a compressed-size line but does not check returncode or PASS. They are not fresh verified raw-sensor roundtrips. Rawpy postprocess produces 8-bit rendered RGB, not the original 12/14-bit raster; the Bayer entropy analysis subtracts min black and clips, and therefore does not certify preservation of native sensor values. The archived separate-plane entropy numbers give:
- first sensor direct parity-plane MED: (6.26+6.40+6.39+6.00)/4=6.2625 bpp;
- first sensor lifted + MED: (5.95+6.82+6.54+6.36)/4=6.4175, HIGHER by .155;
- second sensor direct: (6.74+6.49+6.48+6.72)/4=6.6075;
- second sensor lifted + MED: (6.22+6.70+7.15+6.79)/4=6.715, HIGHER by .1075.
These are means of printed rounded values; both differences remain positive under rounding. The broadcast's claim that decorrelation helps even on Bayer contradicts these same post-MED figures. Nor do the four reported channel correlations establish that raw means greater correlation than JPEG, since the images and sensors are unmatched. Any real improvement requires held-out sensor data and an exact raw roundtrip, rather than causal conclusions from the reported sizes.

## Connections

- [S340 symmetric modular luminance](https://github.com/eliottcassidy2000/each-problem/commit/feb681c84c11a811f14427c34198d7e0e6303fd1) gives separate modular reversibility conditions; retaining D here makes arbitrary integer f invertible.
- [S347 normalized discrete logloss](https://github.com/eliottcassidy2000/each-problem/commit/63026569f2d2fb6c5da8b7d4d03c3f03673d38ca) distinguishes an ideal probability model from actual code length; the Gaussian threshold makes that distinction explicit.
- [S2b domain mixture](https://github.com/eliottcassidy2000/each-problem/commit/e2c46156509b2193e75691950a0f2d40a844eb5d) requires matched domain comparisons. Here an exact 1 signal + 3 contrast chart resembles the archive's tetrahedral decomposition, but the contrasts do not generally become independent.

Independent review confirmed the integer inverse, Gaussian variance products, inverse-variance weight and numeric archive discrepancies. No original camera data were accessed or reproduced in this transfer.
