# S21: the codec portfolio's exact uniform regret

Historical source: [Opus 2026-04-02 S21](https://github.com/eliottcassidy2000/math/commit/177f4ed83c6cfafb5c86b4e4bcdc1f9572251db8). The report gives ten decoded-image comparisons: JPEG XL wins six overall, WebP two, and TIC two; the headline says JXL beats TIC on seven of ten, but the body describes eight non-TIC overall wins, which alone does not certify the pairwise tally. There is no per-image size table in this packet, so do not infer an aggregate oracle saving. Source HEIC versus lossless decoded RGB is not a matched information comparison.

## Exact regret for an unrestricted replacement prefix code

Let X be a finite common alphabet, and let K candidate binary prefix codes have lengths l_i(x). Put m(x)=min_i l_i(x) and Z=sum_x 2^{-m(x)}. The least nonnegative integer r for which some binary prefix code has L(x)<=m(x)+r everywhere is exactly

    r=max(0,ceil(log2 Z)).

Necessity: Kraft's inequality gives 1>=sum 2^{-L(x)}>=2^{-r} Z. Sufficiency: prescribe the integer lengths L=m+r and apply Kraft's constructive converse. Since 2^{-m}=max_i 2^{-l_i},  Z<=sum_i sum_x 2^{-l_i(x)}<=K. The normalized fractional-length optimum is the distribution Q(x)=2^{-m(x)}/Z. The statement is about a newly designed code, not a claim that an existing decoder can infer the winning codec with fewer header bits.

Sharp worst case: K>=2 alphabet symbols, each codec gives one different symbol length 1 and all others length M>=1+ceil(log2(K-1)). Then m(x)=1 for each symbol, Z=K/2. To obtain the full ceil(log2 K) for arbitrary K, choose K disjoint groups of J symbols (J a sufficiently large power of two); each code assigns its own group near unit Kraft mass (e.g. J-1 words of length log2 J, one substantially longer, and the other groups longer still). Then Z>=K(1-1/J)>2^{ceil(log2 K)-1}. Thus the familiar fixed selector ceiling is worst-case sharp, while shared mass can make the unrestricted optimum smaller. K=1 is trivial.

If the payloads must be kept verbatim and decoded through a selector, a prefix header of length h_i contributes h_i before the payload; choose i minimizing l_i(x)+h_i, not necessarily minimizing l_i(x). For three codecs, a two-bit fixed header costs 2 per object; on the reported empirical winning tags 6:2:2 a 1,2,2 prefix header costs 1.4 bits per object. This latter figure assumes exactly those tags, no ties, and does not predict future images.

## Cross-index lenses

- [Finite context decoder](https://github.com/eliottcassidy2000/each-problem/commit/8a842b9e55b2c306e6f0abcb630d09dbd0447c15): code regret is not reconstruction of an earlier lossy preimage.
- [Archive visibility lattice](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93): a hidden selector has a measurable information tariff.
- [Archive partial bit codewords](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e): a partial observer cannot be promoted to a literal decoder.
- [Archive two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): retain per-object values, not aggregate winner counts.
- [Archive finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md): no universal dominance follows from this finite sample.

No claim of codec engineering superiority, an actual app benchmark, or a number-theory conjecture proof.
