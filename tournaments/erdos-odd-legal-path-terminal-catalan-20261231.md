# Odd legal paths: a terminal-compressed Catalan homotopy law

31 December 2026. Independent extension of [Euclid's rooted carousel history poset theorem](https://github.com/eliottcassidy2000/each-problem/commit/e981faa2f53e4decd90835226858509d76bd36bf), actual source proof read, and [Fermat's protected pair collapse](https://github.com/eliottcassidy2000/each-problem/commit/e1983103109fd2aceb2fd890764d136ade8020a2). All statements here concern the literal adjacent-survivor pair-removal subsystem; they do not assume new cross-component moves are impossible.

## One odd path, with all possible terminal survivors retained

On the named ordered path [2m+1], delete any two consecutive surviving indices. The named reachability poset P consists of all deleted subsets with even consecutive runs, with inclusion order (same argument as the even model). Its maximal elements omit exactly one odd index 2j+1, j=0,...,m. Adjoin ONE artificial maximum T above all these terminal states (the T symbol is a bookkeeping identification of alternatives, not a physical deletion). Then P^+=P union {T} is graded of rank m+1. Its proper part removes empty and T, thus retains all physical terminal cards.

The order complex of this proper part is a wedge of C_m spheres of dimension m-1, where C_m is the mth Catalan number (m>=1). For m=0 the complex is empty, with the usual reduced degree -1 convention.

Proof: label a genuine cover by its smaller removed original index, as in the even case; label each terminal-to-T cover by the unique survivor's original index. For an interval ending at an actual deleted subset, the usual forced increasing greedy chain holds: its earliest still-to-be-deleted name must be removed first, with the next survivor, or else a smaller label occurs later. For an interval [D,T], the surviving indices form an odd-length compressed path. Any increasing chain must leave its LAST surviving index: if it leaves an earlier index, there is an entire nonempty even-length suffix of names to remove after that index, and these cover labels are larger than the terminal label, a descent. Once the survivor is the last index, successive removal of the first remaining adjacent pair is the unique increasing chain and is lex-first. Thus the edge labeling is EL in every interval.

A decreasing maximal chain, conversely, must leave its FIRST index as survivor (otherwise a pair strictly to its left has smaller label than the final label). On the remaining even suffix, decreasing histories are in bijection with noncrossing perfect matchings by the even-path argument: interlacing pairs cannot be adjacent in any order; nested pairs must be removed inner first; ordering pairs by decreasing smaller endpoint executes each noncrossing matching exactly once. There are C_m. The EL-shellability theorem therefore yields the required wedge and

    mu(empty,T) = (-1)^(m+1) C_m.

The difference from the even carousel register is genuine. The equivalence classes of *physical maximal histories* modulo swapping commuting pair-removal moves number

    sum_(j=0)^m C_j C_(m-j) = C_(m+1),

not C_m. Indeed the surviving index 2j+1 is fixed under commuting swaps, and no pair can straddle that survivor; the two even sides independently contribute their noncrossing matchings. All histories for a fixed pair matching are linear extensions of nesting and commute as in Euclid's proof. Thus the odd terminal-merging topology and history commutation no longer have equal multiplicities. For p=3, the proper complex consists of two isolated terminal states (one S^0), with TWO commutation classes; for p=5 it is a wedge of TWO circles and has FIVE commutation classes. Compare C_m versus C_(m+1), not a homotopy claim about the full conical nerve.

Rank r physical states remain binom(2m+1-r,r); total Fibonacci F_(2m+2); actual full maximal history count (2m)!! follows from the number of adjacent pairs at each step.

## Independent components and a single global artificial maximum

Take paths of positive lengths n_i, allow only internal adjacent-survivor deletions and suppose independence is exact (no extra physical moves or lost internal moves). Ignore singleton paths, which have no possible deletion. For each component use its actual reachable poset P_i with bottom b_i, not its artificial maximum. The full internal subsystem is P=product_i P_i. Form its proper part by removing the all-bottom element and adjoining then removing a single global artificial top; equivalently retain all physical nonempty deleted states, including every terminal card.

Let A_i=|P_i minus {b_i}|. There is a homeomorphism (with standard order-complex product triangulations)

    |P minus {all-bottom}| = A_1 * ... * A_s

where * denotes join. Indeed |P_i| is the cone on A_i; the product-poset triangulation restricts after removing all-bottom to the union of the products of cones where at least one coordinate lies on its base A_i. A chain avoids all-bottom exactly when its smallest tuple has some non-bottom coordinate, which then stays non-bottom throughout the chain. This union is the join (use the maximum-normalized cone radii, then pass to their sum-normalized join coordinates). Singleton factors are neutral and may be removed first.

If every remaining path is odd 2m_i+1, then A_i is the preceding wedge of C_(m_i) spheres of dimension m_i-1. The join distributivity for pointed finite complexes gives a wedge of product_i C_(m_i) spheres of dimension sum_i m_i-1. If even ONE positive even path is present, its actual poset has a physical maximum, so A_i is contractible and the global proper complex is contractible. This is not the even-only bounded-poset proper complex of Euclid's theorem, which removes the actual common physical top as well, rather than retaining it via the bookkeeping top. The distinction is essential. For an all-odd subsystem, the commuting-maximal-history multiplicity is instead product_i C_(m_i+1). Interleavings between distinct components commute and add no classes.

## Exact Möbius replay
Exact direct subset DP for p=1,3,...,17 gave (states, mu)=(1,-1),(3,1),(8,-2),(21,5),(55,-14),(144,42),(377,-132),(987,429),(2584,-1430). Enumerate bitmasks with every deleted run even, set mu(0)=1 and each nonempty mask mu=-sum(mu of strictly included valid masks), then set artificial top mu=-sum of all valid mask mu. The EL proof establishes the full homotopy type rather than just Euler characteristic.

Archive comparisons: [marked deletion component tomography](https://github.com/eliottcassidy2000/each-problem/commit/87c7ac5b6b81645e8858fa45b91d2750b224d663), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [disjoint support onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The odd survivor is the additional terminal mark; the bookkeeping top must not be confused with a genuine reachable tournament. It remains to determine how fresh cross-component moves change these wedges, and to characterize when actual regular tournaments realize the independent odd-path subsystem.
