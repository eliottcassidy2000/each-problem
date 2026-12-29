# S18: recomputing row colors does not recover their physical order

Source [kind-pasteur S18](https://github.com/eliottcassidy2000/math/commit/d6ae84dfa3e047297a6b69acf7ccadecce7efb88) quantizes row mean/std (L1), or mean/std/mean absolute horizontal gradient (L2), and stably sorts rows by these colors. These are descriptive row statistics, not a WL neighbor-refinement algorithm on a graph. Its WL-SORT and WL-ReordLPC candidates actually include a permutation; its prose suggests recomputing colors from decoded rows suffices. We prove the exact missing-order register and a sharp same-color distance obstruction.

## Exact stable-interleaving fiber

For ANY deterministic row coloring f, let the sorted array Y be grouped into k colors, with group sizes n_1,...,n_k and total h. Stable sorting preserves the ordered row list within each color. The original array is determined by its color interleaving word of length h with multiplicities n_i: read each word letter and consume the next row in that color from Y. Conversely every such word yields an original array whose stable sorted array is exactly Y. Different interleaving words produce different arrays, even if some rows repeat within a group, because distinct colors are recovered from their rows. Thus the exact fiber cardinality is
```
h! / prod_i n_i!,
```
and the exact minimum worst-case auxiliary fixed-length bit budget for that particular sorted array is ceil(log2(h!/prod_i n_i!)). Recomputing colors from the decoded sorted rows tells the receiver the group contents and sizes, not their original interleaving. The order can be encoded by a multinomial rank/unrank or by successive enumerative color choices; a general h-entry arbitrary permutation need not be stored.

For any exchangeable row source (including i.i.d. rows), every array in a fixed sorted fiber has equal probability, so its exact conditional entropy given Y is log2(h!/prod_i n_i!) and the unconditional order loss is the expectation of this quantity. For a nonexchangeable source the posterior weights may differ and the loss is the conditional entropy of the interleaving, not the uniform log count. The source's explicit permutation prevents the unmarked sort loss on supported index widths, subject to backend/framing and matching precision. This theorem does not assert that the full tagged source packet loses order.

## Same color, maximally separated rows

At even width w choose the rows
```
A=(0,128,0,128,...),   B=(128,0,128,0,...).
```
They have the same mean 64, standard deviation 64, and mean absolute adjacent gradient 128. Thus the source's exact L1 q=4 and L2 q=3 colors agree (72 and 167 respectively), despite every coordinate being at cyclic byte distance 128, the largest possible value. Both raw and modular componentwise distances and all the retained statistics are exact.

Take h>=2 rows alternating A,B. Stable color sort leaves their order unchanged because all have the same color; the within-knitting row-delta metric cost (excluding the first stored row) is (h-1)*128*w. A different row ordering with all A before all B has cost just 128*w, giving exact ratio h-1, unbounded. This disproves the assertion that color-equal rows are guaranteed similar or that the colored grouping by itself bounds geometry cost. It is the raw cyclic delta magnitude, not the compressed size; actual permutation overhead and compressor behavior must still be accounted for.

The first theorem complements the second in an important way: on this one-color fiber stable sorting itself is injective (fiber size 1), while the color is useless for metric similarity. Information lost by *unmarked interleavings* and information lost by *coarse class descriptions* are different.

## Source scope and connections

WL-LPC uses colors of the CURRENT original row to select fitted per-color coefficients and does not explicitly send its row color map; recovering those colors from rows not yet decoded is not a causal inverse proof. Its use of coefficients quantized after prediction also repeats the [S9 wire-precision wall](https://github.com/eliottcassidy2000/each-problem/commit/b3d1e7f80a6de5c989d216cbd6943750e2539500). By contrast WL-Blend sets its threshold from the PREVIOUS decoded row, a genuinely causal classifier after fixed initialization and matched arithmetic. They are not the same mode.

Archive lenses: [S559o summand graph's named pair register](https://github.com/eliottcassidy2000/math/commit/5e6fe612dc5c7dcef74ff92b35b6058e3d62c629), [S1 five strong-kernel classes](https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805), and [S108 score-conditional OCR decomposition](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e) distinguish a coarse class count from the physical variation inside a class. The [pure-blue SCC factorization](https://github.com/eliottcassidy2000/each-problem/commit/f8f26f314f2f145ffdfb9a2290ad43c3bce5545e) similarly uses an ordered list of components, not only their multiset. The [S14 exact correlation budget](https://github.com/eliottcassidy2000/each-problem/commit/e898a684a4b0fc7dae098fca87f27166343354f9) is a complementary conditional information theorem, while [S10 permutation high-index loss](https://github.com/eliottcassidy2000/each-problem/commit/61993810d09eea66feb30afe0001ce7a498e935e) shows a separate error when the order is transmitted at insufficient width.

These are sharp ordering and metric results in a specified finite chart; no universal byte-compression advantage or open arithmetic theorem is implied.
