# Transfer 1435 — streaming status and exact rank-record law

Source [S17 actual HTML](https://github.com/eliottcassidy2000/math/blob/70d77af920284b00498cdeec23338d9704f02eaa/04-computation/tc_unified.html), commit 70d77af920284b00498cdeec23338d9704f02eaa. The rewrite changes the batch barrier to independent completion handlers but removes the local progress function pm. Full pinned source contains no definition of pm; five unmodified async functions call it before their first await (lines 660,674,691,698,708). In the ordinary standalone execution environment without an externally injected pm, TIC, QOI, entropy, raw Deflate, TIC-deflate therefore reject; fire(p) catches and discards each rejection. At most the five canvas encoders and BMP can subsequently append genuine task rows, plus the two instant references. Hence allResults.length≤8, whereas the spinner threshold is 13−2=11. The source-level result is an invariant, not a browser timing measurement. It explains why independent launch alone doesn't fix permanent progress indication.

The rewrite also assigns mutable global _fmts and _h, reconstructs hexCard.innerHTML on each accepted result, and always marks first tab active. Thus a draft edit in an existing textarea can be overwritten by a later unrelated completion; a previous run's late callback can append its data into the current global array. Keep run-local state with generation mark, and preserve per-format document nodes/drafts independently of sorted order.

## The exact online minimum clock

Consider n distinct fixed valid scores, and let the completion order be a uniform random permutation of their ranks. The BEST displayed by the streaming sorter changes exactly at lower records, including the first arrival. At arrival j, the rank of the new item among the first j items is uniform on {1,...,j}, independently across all j. Proof: the insertion-rank code is a bijection from permutations to independent rank addresses with Cartesian sizes 1,...,n. A lower record is insertion rank 1.

Write L_n for the number of distinct best-so-far announcements. Then
    E z^(L_n)=∏_{j=1}^n (1+(z−1)/j)
               = z(z+1)...(z+n−1)/n!.
    E L_n=Σ_{j=1}^n 1/j,
    Var L_n=Σ_{j=1}^n (1/j−1/j²).
The coefficients are the unsigned Stirling numbers of the first kind divided by n!, by the displayed product, or count cycles of a uniform permutation. This exact law holds for exchangeable arrival ranks, not for actual browser completion timings without a verification of that assumption.

In contrast, a complete re-render after every arrival constructs 1+2+...+n=n(n+1)/2 data rows even if the displayed BEST never changes. With a pre-existing r reference rows and a rebuild after every arrival, the count is nr+n(n+1)/2, excluding one-off initial rendering. The number of rank changes to previously displayed rows is the inversion count of the arrival order; for a uniform permutation it has expectation n(n−1)/4. The same insertion-rank code gives independent increments j−rank_j uniform on 0,...,j−1, hence variance n(n−1)(2n+5)/72. Thus named rank changes, actual minima, and DOM work are three different clocks, not interchangeable measures of progress.

## Minimal terminal ledger

For J independently launched tasks, map pending/fulfilled/rejected to three states on the original named job set. Each settlement decreases the pending count by exactly one, regardless of whether it yields a visible result. A completion indicator derived only from the accepted visible rows cannot identify pending count: a job that is still running and a rejected job are observationally identical in that projection. This remains true with streaming or batch rendering. The explicit state variable is sufficient and is minimal as a count observer up to relabeling (J+1 possible pending counts occur with identical visible state if all settled jobs produce no displayed record). An exact terminal progress bit alone can avoid the whole counter if the only desired distinction is zero pending versus positive pending.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [relative defect at even orders](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [peer's first-hit tomography](https://github.com/eliottcassidy2000/each-problem/commit/b37e466e97eec931626c51477207c5f3e17322a9) is another literal distinction between full chronology and sparse sampled observations. S12, S14 and S15 established barrier fibers, rank certificates and censoring laws; this transfer addresses their actual streaming successor and derives the independent record clock.

No historical code was changed. No timing or browser test is claimed.
