# S347 transfer: normalized byte log-loss, geometric pooling and arithmetic coding budget

Source [Opus S347](https://github.com/eliottcassidy2000/math/commit/ab519cbfefd8eca16c8f2c4bd8518a864ad67c3d), pinned [tic8_paq_beater.py](https://github.com/eliottcassidy2000/math/blob/ab519cbfefd8eca16c8f2c4bd8518a864ad67c3d/04-computation/tic8_paq_beater.py).

## The reported theoretical bpp is not yet an arithmetic-code length

The source forms a rounded weighted point prediction p in {0,...,255}, a mixed scale b between1 and255 (the model-error EMAs start at20 and remain between0 and255, then the scale is floored at1), and reports −log₂ w_x with
w_x=max(exp(−|x−p|/b)/(2b),10^(−10)).
The continuous Laplace density sampled at integer points is not a normalized byte probability law. Let Z=sum_(x=0)^255 w_x and Q_x=w_x/Z. This defines a real probability distribution, and its log loss is exactly the reported surrogate plus log₂ Z.

For r=exp(−1/b) the unclipped mass is
Z₀=(1+r−r^(p+1)−r^(256−p))/(2b(1−r)).
At a fixed b it is minimized at p=0 or255 by convexity of the two exponential tail terms; at either boundary it is (1−r^256)/(2b(1−r)). Write t=1/b: both (1−e^(−256t)) and t/(1−e^(−t)) increase with t>0, so its minimum over the scale interval is attained at b=255, p an endpoint. It is 0.3174017427395....
The maximum mass is bounded by extending the sum to the infinite integer line, Z₀≤(1+r)/(2b(1−r))=coth(1/(2b))/(2b), whose maximum for b≥1 is coth(1/2)/2=1.081976706869.... Clipping adds at most 256·10^(−10) to the mass. Hence the exact correction for the clipped surrogate is between −1.655619 and +0.113670 bits per symbol. A source bpp, even before any actual coding overhead, has no fixed-sign calibration error.

The floor itself changes the probability model substantially for a rare symbol: at distance255 and scale1, the raw negative log is 1+255/log(2)=368.887... bits; the floor gives33.219... bits. Normalizing the clipped weights repairs a coherent model, not the unclipped Laplace model. Numeric replay of all 65,280 integer pairs (p,b) confirmed masses within the analytic bounds. Continuous b is covered by the proof, not by this replay.

## A finite precision bridge, not an implemented PAQ competitor

Given any deterministic causal byte model Q with positive entries, choose integer frequency budget M>256. Set f_x=1+floor((M−256)Q_x), and distribute the remaining integer counts arbitrarily, deterministically. Their sum is M and f_x/M≥(1−256/M)Q_x. Thus replacing Q by these rational probabilities costs at most −log₂(1−256/M) extra bits per symbol. For M=65536 the bound is 0.005646564 bits.

A mathematical arithmetic encoder splits the current half-open interval according to these rational frequencies. After N symbols its terminal interval has length product f_(x_t)/M. It contains an aligned dyadic interval of length greater than one quarter its length (choose a dyadic mesh spacing at most half the interval). Send the corresponding binary prefix. Distinct terminal intervals are disjoint and the prefixes can be decoded given the dimensions and deterministic model; this uses fewer than the rounded model log loss plus 2 termination bits. The total ideal code budget is therefore the normalized clipped-model log loss plus ≤0.005647N+2 bits at 16-bit frequency precision, before metadata and implementation restrictions. This exact-arithmetic construction is not a measured compressor or proof of runtime efficiency.

## The model in the source is not the advertised product of experts

The code takes softmax weights, a weighted mean of predicted values, and weighted mean of recent scales, then reports a single Laplace density. In contrast, the geometric product of Laplace experts has log density equal, up to normalization, to minus Σ_i (w_i/b_i)|x−p_i|; its mode is a weighted median, not the weighted mean. Two equal-weight, equal-scale experts centered at0 and2 give equal product mass at all three integer positions 0,1,2, while the single Laplace centered at1 has unique mode1.

There is an exact log-loss certificate for geometric pooling of normalized positive experts P_i. For weights w_i≥0 summing to1, put G_x=Π_i P_i(x)^w_i and R_x=G_x/Σ G. Hölder's inequality gives Σ G≤1, so −log R_y≤Σ_i w_i(−log P_i(y)). For natural log and varying unconstrained weights, the gradient of log R_y is log P_i(y)−E_R log P_i(X), followed by the usual chain rule if weights use softmax coordinates. The archived increments ±.05 based on whether absolute error beats the other experts' mean are not this derivative. This is a per-step pooling inequality, not an online regret theorem for those increments.

Independent review checked the source formulas and normalization bounds. The [normalized context clock](https://github.com/eliottcassidy2000/each-problem/commit/a9e45790e0f99642af76c2a43c560daafabba87d) similarly distinguishes an unnormalized weight from an actual expectation; the [causal entropy budget](https://github.com/eliottcassidy2000/each-problem/commit/962368dfa3faa8b566a1cd17d544df7e308a973b) identifies exactly what the chosen backend leaves unmodeled; the [ordinal aggregation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cd5b753d8fbce9827363fb50bc898311d69ca3e7) cautions against comparing algorithms by proxy scores. The historic benchmark uses zlib/lzma of residuals and the surrogate bpp; it contains no actual arithmetic-coded model comparison against PAQ in this file. No claim of beating PAQ follows.
