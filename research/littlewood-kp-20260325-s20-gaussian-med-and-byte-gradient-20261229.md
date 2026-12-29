# Exact Gaussian MED risk, circular gradient bias, and color seam (S20)

Transfer 1411, [pinned S20 source](https://github.com/eliottcassidy2000/math/commit/93588ec4df5c33cda0e4ba3fa02749b5689d92dc), `04-computation/tic_real_photo.py` and saved output. We audit the mathematical explanation of its observation without accessing the underlying photograph.

## 1. Flat independent noise: the exact risk law

Assume a constant real signal observed with independent zero-mean finite-variance errors of variance σ², including the target. A linear predictor using independent past noises with normalized weights w_i has residual variance σ²(1+Σ w_i²), so averaging reduces, rather than increases, the noise-only prediction risk relative to selecting a single fixed neighbor. The source's full six-neighbor weights, in order, are (1,4,1,4,1,1)/12; Σw_i²=1/4. The residual variance is exactly 5σ²/4, versus 2σ² for a single fixed neighbor. No Gaussian assumption is needed for this linear calculation.

MED is nonlinear, so its risk is not the single-neighbor risk. For independent standard Gaussian noises A,B,C at the three MED inputs, set S=(A+B)/2, D=(A−B)/2, E=C−S. Then D is independent of (S,E), Var(S)=Var(D)=1/2, Var(E)=3/2, Cov(S,E)=−1/2. From the three cases of MED we obtain the exact predictor
`M = S − clip(E, −|D|, |D|)`.
Let K denote this clipped E. The Gaussian conditional mean E[S|E]=−E/3 gives Cov(S,K)=−E[EK]/3. Gaussian integration by parts conditionally on D yields E[EK]=(3/2)P(|E|<|D|). Write E=√(3/2)Z and D=√(1/2)W with independent standard Gaussians. The rotational angle event |W|>√3|Z| has probability 1/3. Hence E[EK]=1/2.

For the squared clipping term use polar coordinates (Z,W)=R(cos θ,sin θ), E[R²]=2:
`E[K²] = (4/π)( ∫₀^{π/3} ½ sin²θ dθ + ∫_{π/3}^{π/2} 3/2 cos²θ dθ ) = 5/6 − √3/π.`
It follows that Var(M)=1/2 + E[K²] + (2/3)E[EK]=5/3−√3/π. Independent target noise adds one. Restoring scale,
`MSE(MED) = (8/3−√3/π) σ² ≈ 2.115337771 σ².`
Thus, for the specific ideal flat Gaussian model and full stencils, MED has larger squared residual risk than the linear weighted average (5/4)σ², and even than a fixed single neighbor. A real image can have edge bias, correlations, quantization, wrapping, or non-Gaussian noise; none of those effects is included. The archived crop-size advantage for MED therefore does not prove the accompanying explanation that averaging independent sensor noise is itself the cause. Squared error is not zlib length.

Independent review reproduced the Gaussian calculation, unsigned-gradient formula, and crop ratio. This is a precise π-dependent boundary coefficient from a two-dimensional Gaussian quadrant, linking the prior circle wedge and clipped nonlinear observer themes without making a Hardy conjecture claim.

## 2. Unsigned byte gradients are not absolute gradients

The source prints np.mean(np.abs(np.diff(plane,axis=...))) with plane a uint8 array. NumPy differences retain the unsigned dtype, so a negative difference −k becomes 256−k; abs cannot recover the sign. For exchangeable neighboring bytes X,Y and W=(Y−X) mod 256 in {0,...,255}, symmetry implies
`E[W] = 128 P(X≠Y)`.
Indeed W(X,Y)+W(Y,X)=256 on the unequal pairs and zero on equal pairs. For independent uniform bytes E[W]=127.5, whereas E|Y−X|=(256²−1)/(3·256)=85.33203125. This second formula follows by summing 2k(256−k)/256² over k=1,...,255. A descending single-byte ramp produces unsigned gradient 255 but actual gradient 1. Thus the source's displayed 77.2–93.6 figures cannot be interpreted as true mean absolute gradients. The appropriate code subtracts signed or floating point byte values. We do not infer corrected values for an unaccessed photograph.

## 3. Color transformation and predictor do not generally commute

The G,R−G,B−G byte transform is bijective over Z/256: given g,r_g,b_g, recover (g+r_g,g,g+b_g) modulo 256. Applying causal MED independently on all transformed planes is also bijective on a known layout. This is a composition of invertible operations, not evidence for universal decorrelation.

MED is equivariant under ordinary common additive translations when no wrap intervenes, but not under the cyclic byte shift. A concrete stencil is (a,b,c)=(0,1,2): MED=0. Shift by255 modulo256 to (255,0,1): MED=254 rather than expected255. Thus color-transforming before prediction can produce a different residual distribution than transforming after prediction. The discrepancy occurs at a named wrap seam, not in the determinant of the linear color transform.

## 4. What the crop measurements establish

The archived RGB crop reports 46,823 bytes for PNG and 33,175 for G-RG-BG+MED. The ratio 1.411394 is the ratio of sizes, and the actual reduction in encoded bytes is 29.1481%, not 41%. The independent RGB MED result is 62,395. The crop is 256², not the full 3840×2160 frame; the source calculates lengths, not a complete stored packet with reconstruction replay. The source's “M² rank” is the count of Gram eigenvalues above 1% of the largest, not exact algebraic rank or a proof of two-dimensional image structure. No finding here changes that distinction.

## 5. Archive lenses

The circle-wedge integral for clipped MED is a new exact model coefficient. The S19 context classifier and S18 row gradient colors preserve named absolute differences only if evaluated with signed arithmetic; the S2 modular color transform establishes bijection without decorrelation; the S6 MED affine law controls a different (noiseless) regime. These three sources explain why a numerical improvement in a single crop neither determines its causal source nor establishes optimality.
