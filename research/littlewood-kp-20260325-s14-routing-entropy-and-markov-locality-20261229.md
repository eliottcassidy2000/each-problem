# March 25 S14 — exact information cost of routing versus side information

Source [S14 close](https://github.com/eliottcassidy2000/math/commit/cebf92fcc675403a24662e5c9a365643ede0b97d), [overhead experiment](https://github.com/eliottcassidy2000/math/blob/cebf92fcc675403a24662e5c9a365643ede0b97d/04-computation/tic_overhead_proof.py), [side-info experiment](https://github.com/eliottcassidy2000/math/blob/cebf92fcc675403a24662e5c9a365643ede0b97d/04-computation/tic_sideinfo.py). The archive concluded that routing by class is fundamentally worse because it breaks locality. There is an exact information law, but its hypothesis and conclusion are different.

## 1. The exact cost of discarding cross-stream dependence

Let X be the complete input and C any deterministic metadata derived from X. It includes every class label, mean, method parameter or other route information needed for decoding. Given C, suppose the routing and prediction transformation X↦Y=(Y_1,...,Y_k) is invertible on its realized inputs. Each Y_i can be a variable-length vector. Then H(C,Y)=H(X).

An ideal joint code preserves this entropy irrespective of whether the streams are serialized class-first or raster-first. If instead the class-specific streams are coded separately using their distributions conditioned on the known C, their total ideal entropy length is

    H(C)+Σ_i H(Y_i|C)
      =H(X)+[Σ_i H(Y_i|C)−H(Y|C)].

The bracket is conditional total correlation, nonnegative with equality exactly when the Y_i are conditionally independent given C. If the streams are coded against unconditional marginals, while also transmitting C, the excess is

    TC(Y_1,...,Y_k | C) + Σ_i I(Y_i;C).

These are exact entropy identities. They price missing correlations; they do not establish a pointwise compressed-length inequality for a chosen LZ-family compressor. Equality can hold even for several nonempty streams, and routing is therefore not fundamentally always worse. Nor does a side-info code make H(X) smaller; it may instead let a constrained coder model the same information more effectively.

If a label map C is itself chosen from X, the conditional information gain for an unchanged residual representation Y is I(Y;C)≤H(C). The class map may nevertheless materially change a predictor and the efficiency of a restricted practical code. The relevant quantities are joint and conditional distributions, including the metadata and the within-stream dependence, not a universal prediction-entropy/map-entropy ratio derived from a single file.

## 2. Exact physical class-map and mean budget

For a complete 8×8 block, both archived classifiers use variance cutoffs 2,25,100. Every class is realizable independently with simple byte blocks: constant zero (flat), half 0 half 4 (variance 4, smooth), half 0 half 12 (variance 36, edge), half 0 half 32 (variance 256, texture). Thus for B independently positioned full blocks the class-map family has exactly 4^B possible labels. Its universal fixed-width minimal description is 2B bits, not a per-image lower bound on each actual compressed map. A constant known map can have entropy zero.

The raster side-info predictor uses its rounded block mean only in the FLAT class. The other three predictors never need a block mean. Therefore the actual necessary type-and-mean register has 259 possibilities per block: 256 flat-mean values and three nonflat flags. Every one is realizable by the preceding examples and by constant images of any byte value in the flat class. The universal fixed-width description of the full register is exactly ceil(B log₂259) bits. A base-259 rank is a constructive way to attain it. At B=256 (a 128×128 plane of 8×8 blocks) this is 2053 bits, versus 2560 bits for a naive fixed two-bit class plus one byte mean at *every* block. Compression of a structured metadata distribution may cost much less than either fixed-width bank.

If the decoder already knows the number f of flat blocks, the label-and-mean register has exactly

    binom(B,f) · 3^(B−f) · 256^f

possible states. A combinatorial position rank, ternary rank for the nonflat labels, and 8f mean bits achieve its fixed ceiling (or code its joint rank directly). If f must also be transmitted, that is a separate variable-length design. These exact counts are for full independent blocks; clipped edge blocks with very few pixels may not attain all classes.

The archived overhead experiment forms FLAT residuals by subtracting each full block's rounded mean but includes only the class-map compression in its measured metadata cost. Those means cannot generally be omitted: choose arbitrary constant-valued blocks, then the same all-FLAT map and identical zero residuals arise for 256^B possible images. The separate raster side-info experiment includes a compressed mean map for *all* blocks, not just those actually using a mean. Both experiments return lengths, without a general parser for the independently selected compressed streams and metadata. The region-LPC extension likewise calculates fitted coefficients but does not count or transmit them. Thus the reported seven negative net length tests do not prove an impossible architecture; they are particular trial measurements, some even without all necessary framing.

## 3. A true quantitative locality-loss theorem

Take a stationary symmetric binary Markov chain X₁,...,X_N with Pr(X_{i+1}≠X_i)=p, and uniform initial bit. Split its physical positions deterministically by residue class modulo k, where N≥k≥1. This map is known for free, and the k streams are nonempty. Every marginal stream is itself a symmetric Markov chain with transition flip probability

    q_k=(1−(1−2p)^k)/2,

because the original two-state transition matrix has eigenvalues 1 and 1−2p. Equivalently the parity of k independent Bernoulli(p) increments has probability q_k of being odd.

The entropy of the original word is exactly 1+(N−1)h₂(p), where h₂ is binary entropy. If each of the k subsampled streams of length n_i is coded optimally according to its own marginal distribution, their combined entropy is

    Σ_i [1+(n_i−1)h₂(q_k)] = k+(N−k)h₂(q_k).

Hence the exact excess of independent marginal codes is

    (k−1)(1−h₂(p))+(N−k)(h₂(q_k)−h₂(p)).

For k>1 and 0<p<1/2 this is strictly positive, since q_k>p and h₂ is increasing on [0,1/2]. At p=1/2 it is zero for every k. In the fixed-p, fixed-k large-N limit the per-symbol penalty is h₂(q_k)−h₂(p), which tends to 1−h₂(p) as k tends to infinity. This is a rigorous spatial-order loss model, not an extrapolation from seven images. It illustrates exactly what arbitrary routing can lose if the coder discards dependencies across physical strata. It also exhibits a counterexample to strict universal loss: for iid fair bits there is no information penalty at all.

The same formula generalizes to unequal deterministic subsequence gaps by taking the corresponding transition powers rather than treating all skipped steps as independent. No statement of injective compression below joint entropy follows.

Three concrete archive roots: [S13 flatness query budget](https://github.com/eliottcassidy2000/each-problem/commit/051ab469c63dd941557bf47b7473f45f31266745) prices the physical observations, not just the four labels; [S12 Ferrers code](https://github.com/eliottcassidy2000/each-problem/commit/b2f78b1a7dc04d450466ffb416cda07825fb8f82) counts shape metadata in a promised family; [S7 checkerboard graph](https://github.com/eliottcassidy2000/each-problem/commit/aeffd6c90aaeef7003db9fb40b395e95142c297c) gives another physically named decomposition where cross-stratum information can be analyzed exactly. Here the even/odd Markov clock is a literal dependence penalty and a bounded resource count. Neither this nor the source's side-info measurements proves a property of actual prime-gap or Collatz arithmetic sequences.

Independent reviewer PASS: pinned source metadata accounting, all attainable states, conditional and unconditional entropy identities, and exact Markov transition and excess formulas.
