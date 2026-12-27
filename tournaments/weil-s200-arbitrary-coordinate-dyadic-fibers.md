# Arbitrarily punctured dyadic source banks have an exact matching-parity test

Transfer 400/5415, S200. Source [sharp dyadic word fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/sharp-dyadic-fibers/PROOF.md) proves odd fiber cardinality for every odd residue modulo 2^r at the critical contiguous O/Z length L=2^r-2. We extend the critical coefficient test to arbitrary coordinate selections, with all other positions physically fixed. No exact-integer support or unlabelled multiplicity follows.

Fix any actual nontrivial prefix source, one of the closures F=D-E+U or G=D+2U, and k chronological retained-root O/Z positions. Let A be any L=2^r-2 free positions, all other bits fixed arbitrarily. Let G_A be the graph on these named positions, edges connecting positions of distance 1 or 2. This is the induced subgraph of the square of the k-path.

**Theorem.** All 2^(r-1) odd-residue fiber parities in this subcube are equal to the parity of the number of perfect matchings of G_A. In particular the subcube is parity-surjective exactly when that matching count is odd. If it is even, every residue fiber is even (some may be empty). This condition is independent of all fixed positions, the prefix source, and the closure choice.

Proof. The archive's exact half-normalized quadratic Boolean polynomial has odd mixed coefficient precisely at positional distance1 or2, since its physical d is odd. Fixing arbitrary other bits changes only constant and linear terms, not the free quadratic coefficients. In the expansion of the residue-indicator product of r-1 bit polynomials, only maximal-degree pieces can reach the top monomial on L free names. For each bit j the top-degree monomials select disjoint 2^j odd quadratic edges. A full monomial thus picks a perfect matching of G_A with its edges partitioned into distinguished blocks of sizes 1,2,...,2^(r-2). The multinomial is odd by the dyadic factorial valuation calculation in the archive. Summing over the free cube extracts this full coefficient, independent of the requested odd residue and fixed coordinates. This is exactly the asserted parity-criterion; r=1 is the empty graph and one word.

## A literal linear-time matching test on a punctured set

Sort the free positions a1<...<a_(2t). Define M(empty)=1, M(odd size)=0. Then

    M(A) = [a2-a1<=2] M(A minus first two)
         + [at least four positions and a4-a1=3] M(A minus first four).

Indeed the first position can only be matched with the second or third. If with the third, the first three positions must be consecutive; the second's only possible remaining partner is then the fourth and all four must be consecutive. No other partner lies within distance two. Delete the forced pair or forced crossing pair-of-pairs and recurse. The modulo-two version uses one backward scan storing the two preceding even suffix values. This is not a recurrence on arbitrary graphs, only on induced path-square positional graphs.

Consequences: a bank consisting of L/2 distinct position-pairs at distance one or two, with successive pairs separated by at least three positions between their nearest endpoints (gap>=3), always has one perfect matching and therefore every odd residue has odd positive multiplicity, regardless of physical fixed letters interleaved between pairs. Contiguous L is the Fibonacci-perfect-matching special case; a free selection with an isolated position has even (zero) matching number. More generally disconnected positional clusters multiply their matching counts. Thus parity-surjective critical banks can be arbitrarily punctured, and the exact selector test is cheaper than enumerating 2^L words.

If k>L and any such bank is contained among the free positions, fixing all the remaining k-L free bits produces every odd residue in each slice; each fiber has at least 2^(k-L) physical labeled words, and is even if k>L. Here k denotes number of unfixed bits for this last statement (arbitrary additional physical fixed positions are harmless). The lower-height obstruction from the original proof remains; sparse placement is not a small-height or exact-integer construction.

## Independent replay

For r=2,3 and chronological lengths from L through9, enumerate all L-element free subsets, every complement fixation, and both physical closures from the transitive edge source. Compare the parity of every odd-residue fiber against the matching recurrence. All 36,084 checks agree. This validates puncturing, including zero parity, rather than only contiguous blocks. Proof applies to every actual prefix through the fixed odd mixed-coefficient pattern.

Three archive lenses: S187 binary deletion syndrome, S190 planar matching smoothing, S199 named balanced-source parity. The peer's [sharp 5-per-three source budget](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724) strengthens the preceding golden-size bound in a different observer; here the new bank selects literal bits without claiming ordinary height control. No exact Chan--Pak spectrum or general Diophantine theorem is inferred.
