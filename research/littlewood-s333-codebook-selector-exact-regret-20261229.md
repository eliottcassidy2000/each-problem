# S333 — exact selector regret for reversible codec banks, source closure audit

Source [S333 broadcast](https://github.com/eliottcassidy2000/math/commit/a1091fff7af2a592b0e16010f682c31a8d519e0c). This is the closing packet for a series of compression prototypes. The earlier transfers supplied actual code and bounds. Here we isolate the one genuinely universal claim available to a *portfolio of existing reversible codecs*, namely an additive selector price, and audit the pinned portfolio's advertised implementation.

## 1. Exact minimum-over-codebooks price

Fix a common finite source alphabet X, and K binary prefix-free reversible codecs with lengths l_i(x). Write
 m(x)=min_i l_i(x), Z=sum_(x∈X) 2^(−m(x)).
By Kraft, Z≤sum_i sum_x 2^(−l_i(x))≤K. Assume all source words are represented by each candidate. For a complete candidate one also has Z≥1; completeness is not needed below.

The sharp nonnegative integer uniform additive regret for any prefix-free metacode relative to pointwise best candidate is
 r*=max(0,ceil(log₂ Z)).
Proof: if l(x)≤m(x)+r then Kraft gives 1≥sum_x2^−l(x)≥2^−r Z, forcing r≥log₂ Z. Conversely the integer lengths m(x)+r* satisfy Kraft, so a prefix-free code with these lengths exists. This is an exact information-theoretic formula on the common finite domain, not a claim that precomputing all m(x) or the associated canonical codebook is cheap. If all candidates are complete, the maximum with zero is unnecessary.

Therefore a universal additive upper price of ceil(log₂ K) bits is sufficient. It can also be achieved algorithmically without inspecting the source domain by prefixing a fixed selector of ceil(log₂ K) bits to the chosen shortest candidate payload (assuming each candidate is self-delimiting and its decoder is shared). Choose by total transmitted length if headers differ. The selector cannot be ignored in comparisons and an additive bit/byte bound is not a uniform factor improvement. An explicit raw candidate on a known fixed-length source alphabet ensures the same additive bound relative to raw input.

**Sharp worst-case K dependence.** For K≥2 partition a source alphabet into K disjoint groups, each of size q=2^r−1. For candidate i assign the q group-i words the r-bit codewords other than the all-ones word. Encode everything outside group i by the reserved all-ones prefix followed by a fixed-length index among the remaining (K−1)q words. This is a prefix code over the entire common source alphabet. Every source word has best length exactly r, so Z=K(1−2^−r). Taking r large gives ceil(log₂ Z)=ceil(log₂ K), proving the worst-case selector price cannot universally be reduced without using special structure of the specific codebooks. K=1 has selector price zero.

A probabilistic formulation (optional shared model) has the same scale: if P_i are K probability assignments, their uniform mixture P=(sum_i P_i)/K has ideal self-information −log₂ P(x)≤min_i[−log₂ P_i(x)]+log₂ K. This depends on model probabilities, not on which transform happens to create many zeros. The two formulations distinguish an implementable mode label from a mixture or an optimal finite-domain code.

## 2. Audit of the highlighted tpress v4 portfolio

Pinned source [tpress_v4.py](https://github.com/eliottcassidy2000/math/blob/a1091fff7af2a592b0e16010f682c31a8d519e0c/04-computation/tpress_v4.py). The docstring says eight preprocessors and three possible backends, but the actual implemented candidates are:
- eight reversible preprocessors tested with zlib level 9 only, then keep its best output and put a five-byte predictor/length header on it;
- raw zlib9, raw bz2(9), and raw lzma, each with one-byte mode tag.
Thus it is not an 8×3 cross product. For every successfully compressed nonempty input for which raw baselines succeed and the format accepts the input length, it has the rigorous upper bound
  len(tpress output) ≤ 1 + min(len(raw zlib9),len(raw bz2(9)),len(raw standard lzma)).
This is a useful additive one-byte comparison to precisely those baselines. It is not a guarantee to match bytes exactly or to beat arbitrary industry compressors, nor does it include every compression level (for example zlib1 appears in the benchmark but not the candidate bank). Invertible delta, Gray, XOR and stride transforms do not reduce the full source entropy; they can improve a particular backend's fit.

Two deterministic code-audit failures:
- compress(b'') returns four zero bytes. The decoder interprets pid=0 and attempts to unpack a four-byte length starting at offset1, requiring five bytes. It cannot decode its own empty representation. The 17 listed tests do not include empty input.
- benchmark() puts tpress4 itself into results before computing best_name=min(results,key=len). Hence best_size≤results['tpress4'] always, the condition declaring a strict WIN is impossible, and a genuine improvement over all *other* candidates is labeled TIE. Compute best_other over the baseline-only dictionary. This is a measurement correction, not a new compression result.

A robust portfolio packet should give each successful decoder a distinct mode, explicitly validate length and reject unknown modes, omit failed backend candidates (instead of labeling raw bytes as a failed compressed stream), include an actual raw mode and correct empty-input handling. The decoder must enforce bounded output and payload sizes where the model permits untrusted inputs. The exact selector bound then refers to successful candidates plus complete packet metadata. We did not execute arbitrary external input or claim a production security audit.

## 3. TC NEXT estimator versus actual emitted codec

Pinned [tc_next_s332.py](https://github.com/eliottcassidy2000/math/blob/a1091fff7af2a592b0e16010f682c31a8d519e0c/04-computation/tc_next_s332.py) is a collection of numerical rate estimates, not a complete independently framed bitstream. In its initial inter-plane test, an all-one residual (weight M) is charged M bits of conditional rank length, whereas the alphabet size binom(M,M)=1 implies rank cost zero; the count/header still must be paid. The claim that inter-plane XOR is sparse for smooth spatial images is not a theorem: even constant sample value 0xAA has alternating adjacent binary planes and their XOR everywhere equals one. Such a constant residual is cheap under a good weight code but not sparse in the claimed direction. Uniform source data is another direct counterexample to universal entropy loss by Gray relabeling.

The exact Gray/adjacent transform is I+S² on B-bit words, already proved in [S332](https://github.com/eliottcassidy2000/each-problem/commit/42cc81a1a21e79b1324384a1da05d94d36d9fd4d). Its replacement [BRC1 integer codec](https://github.com/eliottcassidy2000/each-problem/commit/26806ce8dea53cb0892bf1f2197302b2c40cecbf) actually transmits all integer headers and ranks, uses a raw fallback and passed 686 roundtrips. The [S330 colliding global splice](https://github.com/eliottcassidy2000/each-problem/commit/f3f6bd67a9f7b93e0a53e643d7185d10c4c2653f) similarly shows why individual reversible preprocessors cannot be combined by a local score-only choice without a global decoder proof.

The closing session's correct reusable principle is a portfolio inequality with explicit additive metadata and a verified inverse per chosen mode. The sharp Kraft correction above specifies exactly how much may be paid to switch between complete codebooks; it is not a universal lossless compression ratio or a number-theory conjecture proof.

Independent review: PASS, including the sharp Kraft construction and historical-source audit. The reviewed source is also present at its original implementation commit ee3ea48661ae13976fa5209fdaeaca4031ca3603.