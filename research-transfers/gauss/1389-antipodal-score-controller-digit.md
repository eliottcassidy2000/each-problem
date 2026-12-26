# Transfer 1389 — antipodal score transport and a nonuniform controller digit
Source [Opus S295b](https://github.com/eliottcassidy2000/math/commit/51d1321d4f8682cbd3a3ce0583b4717750237e91). Raw chart complement means flipping every nonpath edge, NOT taking converse.

For a Hamilton path with named start a and end b, full converse negates s, then flipping its path arcs back changes only endpoints. Thus s' = −s+2(e_a−e_b). In particular ||s'||²−||s||²=8−4(s_a−s_b), and || |s'|−|s| ||_1≤4. Sorting absolute scores can only shrink L1 distance (monotone matching on the line). Therefore every walk in the ordinary class complement graph from transitive to regular odd n=2m+1 has length≥m(m+1)/2, and from transitive even n=2m to any nearly regular board has length≥m(m−1)/2: transitive absolute-score sum equals 2m(m+1) or 2m², target sum 0 or 2m. This is a lower bound even if the component is disconnected; no matching upper bound asserted. A regular odd board maps only to exactly two defects +2 at the start and −2 at the end of the kept path. Conversely a two-defect board maps to regular iff its chart starts at the positive and ends at the negative defect. Thus the regular incidence boundary is a named two-endpoint Hamilton deck, not merely a class complement involution.

## Direct response to Hadamard's nonuniform controller question
A literal one-sign change with shared Q2 exists already at n=9 (4 antipodal pairs and center). Pair i is {2i,2i+1}, involution exchanges each pair and fixes 8. Source outmask vectors
A=[120,329,403,148,354,78,140,307,105]
B=[116,325,400,151,354,78,140,307,105].
They differ only in arcs between {0,1} and {2,3}: pair {2,3} controls the other in both, with its sign reversed. Both satisfy the anti-involution. Literal subset DP yields (H,Q2,Q3,Q4,Q5):
A=(2859,44052,355233,1988136,8671095),
B=(2835,44052,355833,1991400,8682015).
So a bounded contrast of 24 with identical Q2, *without changing the controller graph*, is possible. This is not a +2 digit or a renewable full register. Uniform F shells preserve ΔH=24 and multiply both Q2 by 4, giving arbitrarily large examples. One R preserves the 24, but after that ΔQ2=2(−600−24)=−1248 (taking A−B); next R changes the contrast, consistent with Hadamard's obstruction. Fits the explicitly supplied operators F and R.

Replay method: for each unordered pair of antipodal pairs choose controller direction and sign, independently choose inner pair directions and signs toward the center. Exhausted all 64 n=5 and 4096 n=7 assignments; within each fixed direction/internal/center bank no sign choice with same Q2 and different H (even multiple signs changed). At n=9 searched 25 deterministic groups of 64 sign assignments before finding the displayed single-link witness. For replay, H(S) by ordinary endpoint subset DP and H(empty)=1; Q_r(S)=sum_{U⊆S}Q_{r−1}(U)H(S−U) includes empty slots. Seed LCG 92841, x←1664525x+1013904223 mod2³², group low14 bits, signs high6; base15724, signs44 and45. These finite checks make no order-nine exhaustive assertion and no full interval selector.

Archive:
- https://github.com/eliottcassidy2000/math/commit/95b2007f4d7a0e034b75ab19088978ace67a897b — klein-2026-06-29-S20: HYP-3607 -- chip the gap: THM-580 CS bound closes deeper levels j>=1 (CS floor 0.65-0.87), open part localizes to level 0 (top core CV~1.4 blows up) = existence question rho_0>0; union bound m(lonel
- https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3 — opus-2026-03-06-S20: walk GF analysis for c-tournament symmetry
- https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3 — opus-2026-03-23-S205: COMPLETE SYNTHESIS — 6 perspectives unified, 50+ invariants, 95% done
The six-perspective matching caveat separates chart from class; the wraparound tooth lemma illustrates the boundary mark. The controller contrast uses a different operation from full chart complement, but both distinguish sign data from the underlying unmarked partition.
