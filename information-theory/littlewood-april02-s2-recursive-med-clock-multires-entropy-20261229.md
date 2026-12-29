# April 2 S2 transfer: exact recursive MED clock and a corrected multiresolution entropy comparison

Source [Opus April 2 S2](https://github.com/eliottcassidy2000/math/commit/3de780ec155c490463654b5cd644a7b256228c43), pinned [investigate.py](https://github.com/eliottcassidy2000/math/blob/3de780ec155c490463654b5cd644a7b256228c43/04-computation/tic/investigate.py). The archive observed increasing empirical residual entropy on one photo and called recursive compression destructive. This is not a universal phenomenon. The separate reported +.031 bpp multiresolution gain uses an incorrect mixture tariff.

## A full causal residual chart is invertible

For any raster order in which the MED neighbors are already known, mapping each byte to its difference from the predictor modulo 256 is bijective: decode in the same order, adding the reconstructed predictor. It preserves joint entropy of any probability distribution on complete arrays, not necessarily the pooled marginal entropy of a randomly selected pixel. Repeating the bijection likewise preserves joint entropy; coding gains or losses can arise from the chosen statistical model.

The archive's entropy helper wraps the signed residual then zigzags, and retains both +128 and −128 as distinct symbols. These are one modular class. Its overcount relative to the canonical modular alphabet is exactly p_128 h₂(Pr(+128 | |wrapped residual|=128)), by the entropy chain rule. This matters when comparing a modular iteration to its signed presentation; the bounds below use the archive's reported marginal alphabet consistently.

## Exact row clock

On a one-row plane the upper and upper-left values vanish, so MED(a,0,0)=a. Over Z/(2^b), b≥1, with left shift L sending (x0,...,x_(n−1)) to (0,x0,...,x_(n−2)), the recursive residual map is R=I−L. For n≥2 its exact operator order is

2^(b+floor(log₂(n−1))).

Proof: put ℓ=floor(log₂(n−1)). The binomial expansion R^(2^a)=Σ_j (−1)^j binom(2^a,j)L^j gives v₂(binom(2^a,j))=a−v₂(j) for 1≤j≤2^a. Indeed binom(2^a−1,j−1) is odd by the binary binomial identity. For a=b+ℓ, all j≤n−1 have valuation≥b, so the operator is identity. At half that power a=b+ℓ−1, the coefficient at j=2^ℓ has valuation b−1 and every smaller positive j has valuation≥b. The operator is not identity; its order is a power of two dividing the proven full period, so exactly that full period. Moreover any row starting at an odd x0 attains this full order, by reading coordinate 2^ℓ at half period. At n=1 it is identity. This one-dimensional law is independent of the input statistics and is not a claimed order of the nonlinear 2D MED map. Exact replay checked the full period on basis row e0 for 75 (b,n) combinations, b=1..5, n=2..16; independent review verified the all-order proof.

In mod2 the coefficients are Pascal mod2, the one-sided XOR/Sierpinski stencil. On the row (1,3,6,10), one pass produces (1,2,3,4), a second gives (1,1,1,1), and a third (1,0,0,0). Empirical marginal entropy therefore goes 2 → 0 → h₂(1/4) bits, an exact counterexample to universal destructive recursion. There are no wrap ties in this example.

## Multiresolution mixture correction reverses the reported gain

Let A=1 at the even-even downsampled anchors (fraction α=ceil(h/2)ceil(w/2)/(hw), exactly1/4 for even dimensions), and A=0 elsewhere. Nearest-neighbor reconstruction has deterministic zero detail at anchors. Let D be the pooled detail symbol and Q its conditional distribution on nonanchors; write β=1−α. The entropy identity is

β H(Q) = H(D|A) = H(D)−I(D;A).

Thus the actual marginal per-original-pixel detail charge when omitting the anchors is βH(Q), not βH(D). If p0=Pr(D=0), its exact value is H(D)−h₂(1−p0)+β h₂((1−p0)/β), since the nonzero conditional law is unchanged. The discrepancy between βH(D) and βH(Q) can have either sign in general.

Here the archived even-dimension figures alone settle the sign of the reported gain in the SAME marginal accounting model, without needing p0. H(D)=4.345, half-resolution entropy5.319, single MED4.620. Since I(D;A)≤h₂(1/4)=0.8112781245..., the corrected charge satisfies

5.319/4 + βH(Q) ≥ 5.319/4 + 4.345 − h₂(1/4)
=4.8634718755... bpp.

This exceeds single MED by at least .24347 bpp, whereas the archived calculation 5.319/4 + .75·4.345 =4.5885 incorrectly reports .031 bpp gain. The reversal is robust to three-decimal rounding. This lower bound concerns the exact same pooled marginal entropy model as the source; it is not a lower bound on arbitrary context-adaptive or joint encoders for these images.

## Benchmark and source scope

The ten archived comparisons on two photos (four crops and full size each) are actual logged GR2 wins; they do not establish all-image superiority. The full-photo reductions are approximately1.76% and22.99%, with approximately25% on the second photo's 2048-pixel crop. The ablation is on one photo's green plane and uses a bit-count simulator, not a causal proof of the entire source claim. The new production format still stores dimensions in two bytes, and accepts caller-supplied dimensions on decode. Safety for all image sizes does not follow from size_t allocation or these benchmarks. No new benchmark on the original photos was performed.

## Archive connections

- [S341 directional line-sum kernel](https://github.com/eliottcassidy2000/each-problem/commit/63e334034b06b70b483605d891f79a0bb29c52f2): polynomial factorization records exact spatial stencil information, not pooled entropy.
- [S350b keyframe factorization](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33): the fixed anchor register changes the charge when pooling with a detail distribution.
- [S32 odd dyadic Rice threshold](https://github.com/eliottcassidy2000/each-problem/commit/d64bd1af2e481d6efa153fdb023f20f30a8e24b1): the iterative Pascal clock and the code threshold both involve powers of two, but they are different observers. The exact periodicity is particularly relevant to separating finite-skeleton Rule90 behavior from Collatz integer dynamics.

Independent review confirmed the full row clock, entropy counterexample and mixture identity. The numeric lower bound uses only the archived logged entropy values and that identity.
