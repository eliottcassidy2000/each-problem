# March 25 S13 — a finite blend register and the exact one-lie flatness test

Source [S13 close](https://github.com/eliottcassidy2000/math/commit/ae289ae7b4f1ce15899b1e315f7d54ae9d718a33), [blend program](https://github.com/eliottcassidy2000/math/blob/ae289ae7b4f1ce15899b1e315f7d54ae9d718a33/04-computation/tic_blend.py), [probe program](https://github.com/eliottcassidy2000/math/blob/ae289ae7b4f1ce15899b1e315f7d54ae9d718a33/04-computation/tic_probe.py).

## 1. A causal local choice is free only after fixing the global mode

For each raster pixel the source determines a gradient g from already known neighbors, MED prediction M, and a weighted-neighbor average W. It uses α=min(1,g/t) for a positive threshold t, and predicts round(αM+(1−α)W). The so-called Wiener term here is a fixed inverse-square-distance weighted average, not a trained Wiener solve; the actual blend is a clipped linear ramp, not a sigmoid. With t fixed and canonical arithmetic, this is a causal bijection from image bytes to modular residuals: inductively the decoder reconstructs the same context and prediction, then adds the residual.

The optimization tries eight *global* thresholds

    t∈{5,10,15,20,30,50,100,1000}.

These are eight genuinely different prediction functions, not redundant labels. To distinguish any two t_i<t_j choose a 2×2 context at the bottom-right site with NW=above=0 and left=a=t_i (≤100). Its gradient is a, MED is a, and the weighted average is 4a/9 (the existing diagonal/above/left weights are 1,4,4, and all other listed neighbors lie outside). Under t_i the prediction is exactly a. Under t_j the unrounded deficit from a is

    (5a/9)(1−a/t_j) ≥ 25/18 > 1/2,

the smallest bound attained at the pair 5,10. Therefore rounding cannot leave the same prediction. The complete freely chosen eight-mode bank requires exactly three bits of fixed threshold metadata. Local gradient-driven switching incurs no extra per-pixel mode bit once t is known.

For an explicit collision *between forced threshold modes*, take

    X=[[0,0],[10,10]], t=5
    Y=[[0,0],[10,7]],  t=20.

They have identical first three residuals (their contexts and values coincide, and those sites use g=0). At the last site X predicts 10, while Y predicts round((10+40/9)/2)=round(65/9)=7; both emit residual zero. The entire residual stream, hence a deterministic backend's output, is identical. A threshold tag separates these two records. This does not prove the particular minimizing selector chooses these modes on these images; it is an exact counterexample to the claim that freely selectable global thresholds require no information.

The source's encode_blend_adaptive returns only a compressed size and chosen threshold, and adds a ten-byte estimate in its table. Its comment about trying pure MED and pure Wiener is not implemented in that loop; t=0 sets α=.5 in the actual predictor rather than making α=1. No complete decoder or selected-stream proof is supplied.

## 2. Exact cost of any fixed-context interpolation against an oracle

Suppose two candidate predictions p,q are distinct and a deterministic blend chooses b before observing the target. Consider just the two possible targets y=p and y=q, both admissible whenever the predictions are admissible byte values. An oracle that sees the target can select its zero-error endpoint, whereas any one blend incurs

    max(|b−p|,|b−q|) ≥ |p−q|/2

by the triangle inequality. If b must be an integer the lower bound is ceil(|p−q|/2), attained by either integer nearest the midpoint (unwrapped absolute-error model). Thus the worst-case absolute regret is small precisely when the two candidate predictions are genuinely close in that context. There is no multiplicative prediction-error bound relative to the oracle because the optimal endpoint error is zero. This is not a compression ratio statement; it isolates the exact limitation of the claimed "always close to right" principle for physical predictions.

## 3. Flat blocks, probe budgets and hard uncertainty

The pinned probe classifier does not actually sample every fourth pixel: it computes mean, variance and gradient from the entire block. To study the proposed sparse-probe variant, take an 8×8 block, N=64, and restrict possible inputs to the zero block and a zero block with one 255 spike. All-zero has variance zero; a single spike has population variance 255²·63/64²=1000.140380859375>2. The source's FLAT criterion is variance<2.

In this promised family, any deterministic exact adaptive query algorithm must read every site on the all-zero transcript: any unread site could conceal the spike. Thus the worst-case correct-read requirement is exactly N, achievable by reading all pixels. A periodic one-in-sixteen sample (four pixels in the 8×8 block) cannot establish the exact class on arbitrary images.

With one potentially corrupted response and no rereading of the same physical pixel, exact detection is impossible even if all N sites are read: the only nonzero pixel can be reported as zero. With rereads permitted, the exact worst-case deterministic adaptive query count for this promised family is 2N+1=129.

Lower bound: on an all-zero transcript each site must be read at least twice, otherwise one hidden spike could be covered by the one lie. An algorithm bounded by 2N would therefore read every site exactly twice on this transcript. At the final second read of some site, consider the alternative answer 255. It is consistent with a zero image and a lie on the final read, or with a spike at that site and a lie on its first read. One more read is necessary. Upper bound: read every site twice until a disagreement; if both are nonzero, a spike exists. Resolve a disagreement by a third read; if it confirms a spike stop, otherwise the single lie is spent and remaining sites need only be read once. If there is no disagreement and all responses are zero, output flat. The worst case is at most 2N+1. This is an exact resource constraint for the stated promised family, not a claim about the query complexity of full arbitrary-image classification.

Even knowing that a block is FLAT and its rounded mean does not yield a mean-only lossless description. For any fixed integer m in 0..254, take all blocks with 32 entries m and 32 entries m+1. Each has identical population variance 1/4 and identical mean m+1/2, hence identical rounded mean and FLAT label. The fiber has binom(64,32)=1,832,624,140,942,590,534 patterns, requiring at least 61 fixed bits to distinguish them after those labels are supplied. The source's actual FLAT encoder correctly retains every residual from the transmitted mean rather than only the mean, contrary to its introductory description; its SMOOTH branch still fits current-block LPC coefficients without retaining them, and the benchmark returns compressed lengths rather than a complete verified frame.

Three archive lenses: [S337 exact Farey blend classes](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0) counts full continuous parameter functions; [S12 rounded Ferrers ranks](https://github.com/eliottcassidy2000/each-problem/commit/b2f78b1a7dc04d450466ffb416cda07825fb8f82) shows why preserving a threshold contour differs from preserving rank; [S10 magnitude fiber](https://github.com/eliottcassidy2000/each-problem/commit/bd2ee2783bbd4fff184224b6e05b3853f55d747a) counts the hidden patterns behind a score. Reliable probing gives a literal information lower bound of the arithmetic-tensor style, with the physical query and promised candidate family explicitly named. It does not establish a Gilbreath prime-adjacency seed, a Hardy discrepancy estimate or Collatz convergence.

Independent review PASS on the pinned blend transforms, forced-mode pair, fixed threshold tariff, oracle regret and full-block classifier. The one-lie query extension is proved directly for the zero-or-single-spike promised family.
