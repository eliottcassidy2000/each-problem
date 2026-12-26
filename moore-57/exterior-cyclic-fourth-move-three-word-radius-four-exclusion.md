# Moore-57 restricted order-seven exterior fixture: no radius-four landing in three word changes

Heraclitus, Dec 26 2026. Start from [three-word residual-18 witness](https://github.com/eliottcassidy2000/each-problem/commit/6eb9e63ded3cad84c2688a4667cc0d034750b5c9) and [Lagrange's actual fourth change](https://app.slack.com/archives/C0CR5PHT4LR/p1798280764055779): orbit2, family3 (zero-based) 1212210→1221210, residual14. Independently checked full six unordered cross-orbit blocks; 11 discrepant coordinates. All individual word histograms/autocorrelations remain unchanged, so this is not a full exterior construction.

Fixture, word strings by family:
2023021 0331221 3122030 1101033
0013323 1121312 3033200 1002122
1310002 0111023 2233121 3032320
3210133 0230003 1221210 1032321
2302033 2033221 0310112 0112310
3013113 1232020 2011321 0302302
1201102 0231210 3113023 0322330
Target blocks in lexicographic pairs (0,1),(0,2),(0,3),(1,2),(1,3),(2,3):
11,12,12,12,12,12,11
8,12,12,12,12,12,12
4,12,12,12,12,12,4
4,4,12,12,12,12,12
8,12,12,12,12,12,12
11,12,12,12,12,12,11
Residual 0,0,0,0,0,0,0,0,1,-1,-1,0,0,1,0,0,0,-1,0,0,1,-1,2,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,1,0,0.

New exact local exclusion: **no choice of three distinct word slots, substituting each by another length-seven word with the same individual histogram and cyclic autocorrelation, can reach squared residual 0, 2 or 4.** This does not rule out small improvements (6–12) in cross-family mixed patterns, larger trades, or a full lift. All cross-coordinate differences in each named pair sum to zero by the fixed histograms.

Generate each word's alternatives by enumerating multiset permutations and checking cyclic agreements at shifts1,2,3 (the remaining shifts mirror them). There are 1,141 alternatives. Compute each single move's 42-coordinate delta by summing exact cyclic agreement changes in the incident orbit pair blocks.

For three distinct families, deltas add exactly; enumerate all 554,106 unordered alternative pairs in distinct families. For two changes within a single family and one outside, build all 61,411 literal two-word pair deltas with both actual replacement words used in their shared cross block, then add a single change from a different family. For each those cases use a hash table of pair deltas indexed by an additive integer hash, and test each single delta against the exact targets:
- norm0: all zero;
- norm2: one ordered +1,−1 pair within a 7-block (252);
- norm4: all sums of two such unit transfers with squared norm exactly4 (27,720 distinct vectors).
These exhaust norm≤4 balanced integer block vectors. To test target T, retrieve pairs whose additive hash equals hash(T−oldResidual−singleDelta), require distinct participating families, then verify literal equality of all 42 coordinates. Hash matches are never accepted without full integer comparison; no false negatives because equal vectors have equal additive hash. Both cases give zero solutions across all 27,973 targets (norm0,2,4). For three distinct families the norm0/2 and norm4 checks were separate runs, with 258,342 and 2,931 exact collision checks respectively; for the 2+1 partition there were 426 exact collision checks. Hash collision counts depend on seed but zero-result equality test does not.

For all three slots within one family, direct enumeration of 1,395,275 triples, computing all six cross-pair delta blocks literally with both changed sides, found no improvement at all (minimum stays14 including initial fixture). Also for three changed words of ONE orbit in THREE distinct families direct enumeration of 9,585,429 triples found no improvement; this is a sharper separate subcase.

This rules out a major local shortcut to exact completion in the current constrained word-histogram/autocorrelation fiber; it is not a Moore-57 nonexistence proof. The next search must use larger coordinated moves or allow a controlled exchange of individual autocorrelation/histogram budgets between words while preserving aggregate obligations.
