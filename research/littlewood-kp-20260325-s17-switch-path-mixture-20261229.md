# Causal expert-mixture ledger: exact switch budget and loss calibration (S17)

Transfer 1408, [pinned archive S17](https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949), `04-computation/tic_oracle.py`.

## 1. The exact guarantee belongs to probability mixtures

Let K≥2 experts issue normalized causal distributions p_{i,t}(x|history) over byte values. A word of expert labels i=(i_1,...,i_T) defines a joint likelihood L_i(x)=∏_t p_{i_t,t}(x_t|x_{<t}); the past symbol history is shared. With an initial prior π(i), Q(x)=Σ_i π(i)L_i(x) is a probability distribution. Its causal conditionals are obtained by posterior reweighting. For any label word with positive prior,
`−log₂ Q(x) ≤ −log₂ L_i(x) − log₂ π(i)`.
This follows from the single summand inequality and holds even with zero probabilities (in the extended sense). Fixed experts with uniform prior cost log₂K bits relative to the best fixed expert. It is not a regret statement for an arithmetic mean point prediction followed by a general-purpose residual compressor.

Exactly s switches among T labels gives
`M_s = K(K−1)^s binom(T−1,s)`
possible label words. Uniform prior on this bank gives its exact worst-case logarithmic penalty log₂ M_s; a realizable lossless ideal code can add less than two bits beyond ideal self-information through a prefix-code construction. To avoid knowing s, mix uniformly across the T possible switch counts. The penalty becomes
`log₂(KT) + s log₂(K−1) + log₂ binom(T−1,s)`.
An equivalent single causal prior samples α uniformly on [0,1], starts with a uniform expert, then holds with probability 1−α and otherwise picks one of K−1 alternatives. Integration yields ∫α^s(1−α)^(T−1−s)dα=1/[T binom(T−1,s)]. Thus the exact joint weight is recovered without preselecting an adaptation rate. This prior prices the named switch locations, not merely the endpoint expert.

The overhead bound is tight as a prior mass minimax statement: in the finite bank some word has weight at most 1/M_s; no claim is made that all paths have distinguishable predictions for a given family of experts.

## 2. The source's squared-loss mean is a different object

For normalized byte predictions p_i∈[0,1], outcome y∈[0,1], and learning rate η, the source updates weights by exp(−η(y−p_i)^2). If 0<η≤1/2, the function g(p)=exp(−η(y−p)^2) is concave on [0,1]:
g''(p)=2ηg(p)(2η(y−p)^2−1)≤0.
Therefore the unrounded posterior mean p obeys exp(−η(y−p)^2)≥Σ_i w_i exp(−η(y−p_i)^2). Telescoping the total weights gives total squared loss at most the cumulative comparator loss plus ln M_s/η for the path prior restricted to s switches, or ln(TM_s)/η for the adaptive prior above. This is normalized squared loss in natural-log units, not bits. For the fixed-expert source, M_0=K.

The cutoff η=1/2 is sharp for this pointwise concavity mechanism: for η>1/2 choose y=0 and p sufficiently close to 1; g''(p)>0, so Jensen can reverse. This does not say all alternative aggregation rules fail above 1/2.

Rounding a normalized arithmetic mean to the nearest byte changes p by ≤1/510. The squared loss can increase by at most 1/255+1/(4·255²) per sample, by expansion and |p−y|≤1. The bound is loose but uniform. Thus the source's printed log(8)/T “bits/pixel” does not follow from its weight update, even if the mean predictor has small normalized square regret. Its residuals are compressed by zlib/Brotli; that is a separate coding objective. Its reported spectral-flatness numbers also cannot prove optimality.

## 3. Exact failure of switching for a single global expert history

Take two fixed experts predicting 0 and 1 and outcomes m zeros followed by m ones. After the zeros the ratio of the weight of expert 1 to expert 0 is e^(−ηm). Before the (s+1)st one it is e^(−η(m−s)); for 0≤s<m the mean prediction is at most 1/2. Consequently the second half alone incurs squared loss at least m/4 for every fixed η>0, while the one-switch comparator has total loss zero. This is a linear regret lower bound against switch paths, not against fixed experts. The switching prior in Section 1 retains exactly the missing label-history register. The example concerns abstract causal experts rather than an assertion of that pattern for eight particular image features.

## 4. The archived gradient blend is not a universal optimum

The source uses α=min(1,(|a-d|+|b-d|)/1000) for interior byte context, so 0≤α≤0.51. Its blend is not a hard edge/smooth switch and never assigns all weight to MED. A one-row image [0,64,128] gives identical first two predictions for linear_h and blend (128,0). The last linear_h prediction is 128, while the blend prediction is round((4·64+0)/5)=51 (α=0 in first row). Hence squared error is strictly larger by 77² and absolute error by 77, compared to this single causal expert. This explicitly disproves universal optimality for squared or absolute point loss, not necessarily optimal residual bit length on this three-byte sample.

The broader design is a probability model with a named switching clock, as in the earlier marked transport and signed phase ledgers. The constant-size feature span from S16 and the finite blend chambers from S337 clarify two different costs: model expressivity and the bit budget for selecting between models. The prior S14 routing identity likewise distinguishes joint coding from separate marginal codes. The archive's six test images do not settle any global codec optimality claim. Independent reviewer confirmed all identities, the lower bound, and the literal source counterexample. The source reports absolute expert errors despite squared-loss weight updates, and the rate sweep charges one byte but supplies no decoder or actual packet.
