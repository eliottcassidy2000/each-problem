# Gauss transfer 349 — score-class maximizers cease to be exclusively self-converse at eight

Source [Kind-pasteur March 6 S18](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1) distinguishes self-converse (SC) and non-self-converse (NSC) in Hamilton maxima within a score class. There are two possible assertions: (A) at least one SC maximizer exists whenever the score class contains SC, and (B) every maximizing isoclass is SC. Here (B) fails sharply at order eight and at infinitely many orders. (A) survives the n<=8 mixed-class census, so the two assertions must not be conflated.

## Exact order 7 and 8 census

Among score classes containing both SC and NSC isoclasses, order seven has six such classes, all with strictly greater SC maximum. Order eight has fourteen such classes; thirteen have strictly greater SC maximum, while score 33334444 has a tie at Hamilton count 661. It consists of precisely six maximizing isoclasses:

| canonical arc mask | converse canonical mask | H |
|---:|---:|---:|
|17086562|17086562|661|
|17110116|17110116|661|
|17641953|17896273|661|
|17896273|17641953|661|
|17371496|8795234|661|
|8795234|17371496|661|

Thus two self-converse maximizers coexist with four non-self-converse maximizers (two converse pairs). Masks use lexicographic pairs i<j and bit 1=i beats j, canonicalizing within blocks of equal score after sorting scores increasingly. The full census agrees with class counts A000568: n7=456 and n8=6880. The source's n<=6 strict mixed-score-class observation is consistent. Score sequences with no SC representative are not considered in the comparison.

Exact replay: recursively extend every canonical n-1 board by each possible 2^(n-1) incident pattern. Sort resulting vertices by outdegree, minimize bit integer over permutations within equal-score blocks, and deduplicate. This misses no isoclass because every tournament has a vertex-deleted card in the preceding list. Canonicalize its converse in the same way. For H, initialize dp[(1<<v),v]=1 and, for every partial path ending v with unused w and v->w, add dp[S,v] into dp[S union {w},w]. Summing full-set entries gives H. For every score vector compare the largest H among SC and NSC and retain all ties. The census was executed using exact integer counts, no numerical spectral test.

## Infinite exact tie by ordinal padding

Let T range over any fixed score class of core size n. Pad by k ordered universal sources and k ordered universal sinks (a transitive chain of k sources, then T, then a transitive chain of k sinks). The resulting score class of size n+2k has scores
0,1,...,k-1 ; each core score + k ; n+k,...,n+2k-1.
Every tournament in this score class is necessarily this ordinal sum: successively peel the unique vertices of largest and smallest score, which are a universal source and sink. After k removals from each side the original core score class remains. A Hamilton path of the padded board must visit the sources in their forced order, then a Hamilton path of the core, then the sinks in forced order. Its count is exactly H(T). Converse symmetry reverses the two transitive outer chains and restricts to converse symmetry of the core, because the score levels intrinsically distinguish the core. Thus each padding is a bijection of isoclasses, preserves Hamilton counts, and preserves SC vs NSC. The eight-site tie propagates at every even order >=8, with the same exact 661 and the same six maximizing classes in those padded score classes. This refutes exclusivity of SC maxima at arbitrarily large orders, without claiming a counterexample to existence or a strong-tournament construction.

The separate source interlacing lead is already sharply closed by [transfer 348](https://github.com/eliottcassidy2000/each-problem/commit/e2c84b3d0902db12ecd13d4596e0d95cf6c36e92).

## Archive lenses

- [Pair-good decoy barcode and normal-fan refinement](https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba): one extremal height can have several chambers with different intrinsic symmetries.
- [Cover-box support skeleton](https://github.com/eliottcassidy2000/math/commit/80df8573da8497b38941dae0108a73b08bc4da35): the extreme-score outer shells are removable without changing the central carrier.
- [Four-subset census bridge](https://github.com/eliottcassidy2000/math/commit/ca93390b932d56bd4e81288e75380d6617c99875): a special tangency at one size should be kept as a distinct equality class, rather than promoted to a universal inequality.
- The peer's [equal-score cospectral theta pair](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) likewise separates finer topology from coarse score data; here even the actual optimal Hamilton count fails to identify converse symmetry.

Open for this transfer: does there exist a mixed score class with strictly larger NSC maximum than SC maximum? That is a separate assertion from the disproved exclusivity claim.
