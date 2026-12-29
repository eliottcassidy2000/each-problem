# S21: exact MED noise law and the direction of the adaptive threshold

Source [kind-pasteur S21](https://github.com/eliottcassidy2000/math/commit/ed8f98bd4787dacab43135288144a6ce8f265f50), actual noise adaptive encoder. It uses alpha=min(1,gradient/max(5,3*noise_est)) for MED's weight, Wiener for the complement, and an EMA of the ordinary MED residual. Its prose claims high noise implies more MED; the formula is monotone in the opposite direction at fixed gradient. This is not necessarily an implementation error: in a flat independent-noise model higher Wiener weight is exactly sensible.

## Exact MED law at every alphabet size
Let A,B,C be independent uniform symbols in {0,...,q-1}. MED(A,B,C)=median(A,B,A+B-C); equivalently with a=min(A,B),b=max(A,B), it equals b if C<=a, a if C>=b, otherwise a+b-C. Then MED is itself uniform. Proof: for each x the triples with A=B=x contribute q. Among ordered distinct a<b, count b=x and C<=a, a=x and C>=b, or a<x<b and C=a+b-x (one choice):
```
N_x=q+2[ x(x+1)/2 +(q-1-x)(q-x)/2 +x(q-1-x) ]=q².
```
This is an exact balanced ternary observer, not a bijection of three symbols. It also yields the continuous-uniform analogue by scaling and taking q→infinity. Independently enumerated q=2..40, 672399 triples, no failure.

For an independent uniform actual sample X, the mean normalized prediction is the same and ordinary squared prediction risk of MED is 2σ², σ²=(q²−1)/12. The expected ordinary absolute MED error is (q²−1)/(3q), since MED and X are independent uniform. Thus under this explicit white-noise model, expected EMA after n interior updates with the source's decay is μ+(10−μ)·.99^n for μ=(q²−1)/(3q) (start at 10 or replace with the actual starting average). No independence of successive EMA updates is needed for the expectation.

On an interior pixel the source's six-neighbor Wiener weights are (1,4,1,4,1,1)/12; the squared weights sum to 1/4. Independent uniform neighbors give unbiased unrounded prediction variance σ²/4 and risk 5σ²/4, versus MED's 2σ², a ratio 8/5. Even rounding retains strict superiority at byte depth: the predictor RMS deviation from the mean is at most σ/2+1/2 by Minkowski, so for q>=4 it is less than σ. The target is independent and centered, hence the ordinary risk remains less than 2σ². This establishes a concrete regime where increased averaging under noise is better than switching to MED, consistent with the sign of alpha rather than the source's prose.

## What this does not establish about compression
For independent uniform X_i, a causal predictor (including adaptive EMA and every color plane if modeled as independent uniform) yields exact uniform conditional law of the modular residual R_i=X_i-past_prediction mod q. Because the source-to-residual map is triangular bijective for known predictor state, the entire residual tape is also independent uniform. Lower ordinary risk therefore is not a byte-entropy advantage here. The archived benchmark measured particular crops, not an independent-uniform source; no universal comparison of real photos or zlib ratios follows.

Atlas [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) separates fault model and observation. [Peer two Gaussian scales](https://github.com/eliottcassidy2000/each-problem/commit/fde1be7b14116483f8161f96d1cf3009c7d0df7a) similarly distinguishes a leading variance register from a genuinely different next-scale read.

Three historical lenses:
- [S23 design inequality](https://github.com/eliottcassidy2000/math/commit/615e60b9417c216dd2adfe599c6bc4ffd6d3793a): a trivial monotonic inequality does not settle full optimality; here the sign audit alone isn't a codec result.
- [S4 perspective-class map](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6): a balanced count need not be a bijection; each MED output has q² preimages.
- [S20da feature profiling](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309): separate observable feature loss from the complete object, as ordinary squared error and residual entropy differ.

Scope: exact finite-alphabet noise theorem, sharp source sign audit, and counterexample to conflating prediction risk with residual entropy; not a new universal image compressor.