# Transfer 1398 — wavefront priority is stale; exact queue and prediction–entropy duality

Read [opus S343](https://github.com/eliottcassidy2000/math/commit/07b7981c5be194926375f89e3678f74c936686ee), including the complete actual wavefront encode/decode and adaptive lifting. Source reports smaller residuals can compress worse, and calls wavefront "highest confidence" based on decoded neighborhood. The following separates three different observations and fixes two exact reproducibility issues. No image benchmark rerun.

## Literal source is first-discovery priority, not current priority

In _wavefront_encode and decode, each pixel gets a priority variance−100*n_known when it first enters the heap. in_queue is never cleared or updated before decoding that pixel. Thus the priority is frozen even after more neighbors become known. On an all-zero 3×3 image, the source starts at center (1,1), then (0,0),(0,1),(0,2) by insertion order. Immediately before the last of those, pixel (1,0) has three known neighbors while (0,2) has two; their actual current priorities are −300 and −200. The frozen queue nevertheless selects (0,2), not the maximally confident frontier pixel. Encoder and decoder share the stale policy, so this distinction is not a roundtrip failure.

For true current-priority expansion, maintain each unknown pixel's statistics m known count, S sum and Q sum of squares. Its exact priority for m>0 is

(mQ−S²−100m³)/m².

When a pixel is decoded, update each of its at most eight unknown neighbors, including queued ones. Use a versioned heap and a permanent first-insertion serial number for tie breaks; obsolete heap entries are ignored. This yields a deterministic O(HW log(HW)) work, O(HW) storage implementation with at most eight neighborhood updates per pixel. Compare priorities as rational pairs by cross multiplication: m<=8 and population variance<=255²/4 imply signed numerator magnitude <1,100,000 and denominators <=64, so even a signed 32-bit comparison product suffices. The source needle "confidence = inverse variance" differs from its actual numerical priority, which the formula above preserves.

Its predictor uses weights 1 and .707. A portable new format can use exact integer weights 1000,707: accumulate A=Σweight·value and B=Σweight, then nearest-even round A/B by integer quotient/remainder. Exact denominator <=6828 and numerator <=1,741,140. Beware backward compatibility: a literal IEEE double accumulation in source neighbor order on eight neighbors [3,3,3,3,2,2,2,2] has ratio 2.5000000000000004 while the intended rational ratio is 2.5; old nearest-even returns 3 in that replay, exact returns 2. Thus it is unsafe to silently change the tie/queue rules in existing files. This is a reproducible arithmetic-format issue, not an assertion of prior observed decoder failure.

## Prediction–entropy duality in a common causal frame

For each past context C, predictor p(C), and symbol Y in Z/q, residual R=Y−p(C) mod q is a conditional bijection. Consequently

H(R|C)=H(Y|C),      H(R)=H(Y|C)+I(R;C).

The source's ideal conditional entropy coding problem is independent of the choice of predictor when the same causal context is used. A context-blind coder, on the other hand, pays the marginal residual entropy, and changing the predictor changes how much information survives about C. For entire known-length source sequences, any deterministic causal, possibly adaptive scan whose next coordinate is determined from decoded past has an invertible residual map; joint entropy is invariant. Its ordering and predictor influence practical coding redundancy and marginal/conditional dependencies, not the fundamental entropy of the original source law.

A fully explicit conflict between magnitude and marginal entropy: two equally likely contexts, with signed target values
- C=0: Y=0 with probability 3/5, Y=1 with 2/5;
- C=1: Y=0 with probability 3/5, Y=−1 with 2/5.
Use a cyclic alphabet q>=5 and circular absolute residual size. The unique conditional medians are both 0, minimizing expected magnitude at 2/5. Their pooled residual is {0:3/5,−1:1/5,+1:1/5}, with entropy about 1.37095 bits. Instead predict 0 in C0 and −1 in C1. Residuals pool to {0:1/2,1:1/2}, entropy 1 bit, while mean magnitude increases to 1/2. Thus prediction optimality can strictly lose marginal coding optimality. The entropy minimum here really is 1 bit: the two conditional supports are adjacent cyclic two-sets. Aligning both support sets requires exchanging high/low masses (gives uniform); aligning exactly one position leaves a three-point mixture, whose smallest entropy occurs on masses (3/5,1/5,1/5)>1 bit. Disjoint supports give a four-point mixture. An ideal coder conditioned on C has the same entropy H(2/5) under both rules. This proves why a best-magnitude predictor and a best context-blind coder need not coincide, without implying an impossibility of a good joint practical model.

## Archive bridges

- [Paley optimization investigation](https://github.com/eliottcassidy2000/math/commit/1e0972affaca5b18d7310773aea41c11e282d2d8): high local cycle density was only a heuristic for global H, not a proof. Here local prediction magnitude is not a global entropy oracle.
- [Dirichlet near-pair and scaling invariance](https://github.com/eliottcassidy2000/math/commit/f8e5b03e962e83b7d3535d0acd1fc4b65c90f6d9): exact normalized states are kept rather than floating approximations; rational priority keys provide the analogous reproducibility.
- [Sturmian joint-cut aggregate obstruction](https://github.com/eliottcassidy2000/math/commit/20704eb6db9d47890ca1865064d0c8ed5d336aed): a pointwise local optimizer does not automatically solve a joint aggregate criterion. Here marginal entropy requires aligning residual distributions across contexts.

Atlas [guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) preserves actual parent marks. Peer [universal source boundary dictionary](https://github.com/eliottcassidy2000/each-problem/commit/031741292261004753b70c99e27780c8f375b877) similarly depends on the exact ordering of causal queries. The new queue and integer coder are mathematical format proposals; a real encoder/decoder implementation and benchmark remain to do.
