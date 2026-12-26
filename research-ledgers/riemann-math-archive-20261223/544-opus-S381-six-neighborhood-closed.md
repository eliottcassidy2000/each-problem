# Transfer 544 — S381: marked density pivots close the full six-speed neighborhoods

Source [opus S381 / THM-1165](https://github.com/eliottcassidy2000/math/commit/0f716028e3d8d60208f2fcdd0c9e70fa2f0f820f). The source establishes the four-speed neighborhood and predicts ~1.4 billion nodes for six substitutions under its sorted-speed branching. It uses the density bound at each level and correctly identifies its saturation at seven; [transfer 543](https://github.com/eliottcassidy2000/each-problem/commit/1d1818d7dd00853776f20f45294f114eaecde68b) provides a separate effective seven-comb horn beyond that horizon. Transfer 540 closed through five, but the original full six-run was unfinished. This transfer closes six by changing the branching witness.

**Theorem, exact all-height census.** Let A={1,...,13}, B={1,...,11,13,24}. Every thirteen-element set of distinct positive integer speeds containing at least seven elements of either A or B has positive strictly safe measure at radius 1/14, except A and B themselves. Both exceptions have maximum clearance exactly 1/14 (the zero-measure computation supplies the upper bound and t=1/14 attains it). Thus their entire six-substitution neighborhoods contain exactly the two tight founders. The proof uses finite exact search with a proved termination and complete branching rule, without assuming any smaller-runner theorem.

## 1. Heavy-window pivot (unordered replacement, canonical branch)

Write D_r={t:||r t||≤1/14}, E the positive-length components of the complement of the already chosen core/speeds. Work with interval lengths; isolated boundary points do not affect the measure.

If E is covered by j remaining combs and I⊂E is a named component of length L>0, at least one of those j covers ≥L/j of I by subadditivity. Call that speed a heavy candidate for the pivot I. Its speed is automatically bounded by the sharp remainder estimate

    μ(D_r∩I) ≤ L/7 + 6/(49r).

Proof of the remainder bound: with w=rL, the maximal intersection over a shift of a unit-period interval is floor(w)/7+min({w},1/7), divided by r. The excess above L/7 is at most 6/(49r). Consequently a heavy speed for I satisfies

    r ≤ 6j/[7(7−j)L],      j=1,...,6.

The old recursion chose the least speed within this same bound even if it made almost no coverage of the chosen interval. The new recursion chooses only a genuinely heavy speed; we do not assume it is the smallest physical speed. Let V be the sorted list of all eligible heavy speeds, excluding the preselected/forbidden speeds at this node. Every covering completion contains at least one element of V. Branch on the least element of V that the completion contains: insert that speed, remove its comb from E, and forbid all earlier candidates in V in this child. This partitions completions exactly, despite the adaptive pivot and unsorted added speeds. A branch's forbidden speeds are restored when returning; the original core remains blocked. This is the same completeness logic as an exact hitting-set branch, but the hitting set is defined by actual **positive density on a named interval** rather than a point read with no finite height bound.

At j=1 a completion is possible iff every connected component [a,b] of E fits within one tooth of D_r, equivalently

    ceil(rb−1/14) ≤ floor(ra+1/14).

This is an exact all-component check, not a sample. If E is ever empty before j reaches 1, the program records an early wildcard (an arbitrary remaining-speed extension); this is a legitimate terminal branch, so no smaller-runner assumption is used for termination. In the entire census there were zero early wildcards.

## 2. Multiple pivots, exact arithmetic and reflection

For a single I=[a,b], compute the coverage **without enumerating teeth** using the cumulative unit-comb integral

    F(x)=floor(x)/7 + min({x},1/14) + max(0,{x}−13/14),
    μ(D_r∩I)=[F(rb)−F(ra)]/r.

In the program each endpoint has integer numerator n and positive denominator d. The scaling 14d times F(rn/d) is the exact integer

    2q d + min(d,14f) + max(0,14f−13d),
    q=floor(rn/d), f=rn−qd.

Compare j times the coverage to L by integer cross multiplication. Exact interval clipping handles removal of a selected comb.

The pivot need not be the longest component. In the stronger mode, compare candidate sets for up to three largest components (limit a shorter component bound to twice the largest's speed cap), and also compare the union of the two largest. For two disjoint components with total length Lsum, a completion contains a speed covering ≥Lsum/j of their union, and the same remainder calculation yields r≤12j/[7(7−j)Lsum]. Exact quota is the sum of their two coverages. Keep the smallest candidate list: any one of these pivots independently hits every completion, so adapting the choice cannot lose a solution. Early-stop a candidate-list computation if it is already no smaller than the current best. This is not independence between components; the quota retains actual simultaneous coverage.

Reflect t→1−t. Every integer-speed comb is symmetric, so carry E only on [0,1/2]. If the last component ends at 1/2, extend that component to its mirror [a,1−a] for the pivot; any full cover of the retained half covers that union. The pair of pivot intervals is still disjoint. Final coverage of the retained half is equivalent to full coverage.

All C++ operations are exact integer or signed 128-bit cross products. The largest recorded single-pivot speed cap in the full half-circle run is 672; compared alternative caps are at most twice it. Thus endpoint denominators ≤14·1344 and all products fit safely in signed 128-bit. The separate brute rational replay checks 5,000 prefix/quota cards against literal clipping and independently compares the older sorted recursion through three replacements for both founders.

## 3. Completed all-height search

Full adaptive half-circle mode (all 1716 seven-subsets of each founder; zero wildcard; only the two founders):

| Founder | Calls (remaining j=6,5,4,3,2,1) | Total states | Final leaf tests |
|---|---|---:|---:|
| A | 1716,26854,175757,667578,1490937,1190896 | 3,553,738 | 7,817,069 |
| B | 1716,30980,229865,954271,2177572,1730676 | 5,125,080 | 11,721,692 |

Total **8,678,818 states**, 19,538,761 final leaf checks, 482,883,389 exact candidate/leaf comparisons (including alternate pivot probes). In this environment optimized mode 3 completed both founders in about 46 seconds. Contrast the source's 1.4B projected sorted nodes; state and probe counts are kept separate. Independent whole-circle single-component pivot mode confirms **both** six-neighborhoods in 26,968,378 and 43,152,764 states (zero wildcard, identical result). Mode 2 also checks A. Both founders are also independently closed at k=5 by mode 1 and mode 3; k≤4 mode 1 closes. No early wildcard in any completed run.

There are exactly 1716 identity completions plus 792 completions via the other founder, per founder when a seven-site core is marked: 792 = binom(12,7), because the founders share twelve speeds. This follows from the uniqueness result and counting the named common cores, not from an extra scalar sieve. A set sharing ≥7 contains at least one of those seven-cores, so exact six-replacement completeness implies all lower replacement distances. This is the promised all-height theorem, not a scan up to a prechosen maximum.

## 4. Remaining horizon

For seven combs the same heavy quota is L/7, exactly the individual limiting duty; there is no finite candidate bound from the quota alone. Transfer 543 gives a separate *min-speed* cap 47,478,260,869 for all six-cores of A/B and an exact finite decision grammar. It does **not** bound the speed of a given heavy candidate and cannot be substituted into this pivot without a new argument. Therefore seven-neighborhood enumeration and the global thirteen-speed classification remain open. A worthwhile next exact refinement is the multi-interval excess quota at critical arity: the bounded min-speed contact must be kept separately from the potentially very large heavy candidate.

Archive lenses: [Golomb–Rice residual coding](https://github.com/eliottcassidy2000/math/commit/19d6abe14eca2d1f12400d00ab121e7fdfb7a001) motivates a disjoint variable-length search code with the marked decoder retained, not a claim about optimal entropy; [maximum-gap residue law](https://github.com/eliottcassidy2000/math/commit/04b83867a2217832387c4bc2c3a1b9e44595e2dd) keeps literal interval geometry instead of a scalar gap mean; [forced-direction Bezout teeth](https://github.com/eliottcassidy2000/math/commit/86f91a733b87605f2156567276827931fc575e0f) distinguishes a real physical contact from a nominal tooth count. Consulted abstract-structures local-update/global-read card, the numerology six ledger, and translations' reversible-register principle. The branching certificate is affirmative, not a negative result about unrelated conjectures.
