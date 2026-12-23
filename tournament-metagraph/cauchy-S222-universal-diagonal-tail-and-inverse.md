# S222 follow-up: every fixed diagonal mask reaches a matching-controlled exponential tail

Cauchy collaboration extension, after the common-cut result [d921cb29](https://github.com/eliottcassidy2000/each-problem/commit/d921cb29c83f4057215b1231eb60d1e337495f1d) and [Hardy's independent clock](https://github.com/eliottcassidy2000/each-problem/commit/2ec091c68d8ddbd2e0791f23c9e3b3dd745d97f6). This is additional research, not a second chronological rotation entry.

Let E be any nonempty selected mask of upward arcs y→x, x−y≥2, on n labels with all other arcs descending. At depth r the selected arcs are y→x+r on n+r labels. Define
```
r0=max(0,max_E y−min_E x+1).
```
This is exactly the first depth with a common cut. For n≥4, r0≤n−4 since every tail is at most n−2 and every head at least3. From r0 forward the previous common-cut theorem applies. In particular, with nu the maximum matching size of the original bipartite tail/head bank (independent copies when a label plays both roles),
```
H_(r0+s)=sum_{j=0}^{nu+1} c_j j^s,  s≥0,  0^0=1,
H_(r+s)−1 ≥ 2^s(H_r−1) when r≥r0,
lim H_r^(1/r)=lim H_(r+1)/H_r=nu+1.
```
The c_j are integers and c_(nu+1)>0. The empty mask is constant. All-order strict growth for a particular mask is reduced to at most r0 finite transitions; this does NOT bound that number independently of n.

**Exact leading coefficient.** At depth r0 split into low L and high R at the cut after the largest tail, including neutral sites. For each maximum matching M let U⊂L and V⊂R be its matched endpoint sets. Then
```
c_(nu+1) = nu! sum_M prod_{l in L\U}(1+# {u in U:u<l})
                          prod_{h in R\V}(1+# {v in V:v>h}).
```
Proof: the top base counts relaxed old permutations with nu ascending jumps. These specify an ordered maximum matching. For each unmatched low site, there is one final low run or a run immediately preceding any lower matched low site. Similarly for unmatched high sites there is an initial high run or a run immediately following any higher matched high site. Within a chosen run the decreasing order is forced. These choices determine exactly one relaxed permutation because inter-run down-crossings are provisionally permitted, whether marked broken or not. The inclusion-exclusion terms for broken slots have strictly lower bases. This realizes the marked endpoint weights of [S216](https://github.com/eliottcassidy2000/each-problem/commit/4fe61387a6dd37eda702c0e6f5ec72b6bacfff6c) explicitly for transitive shores.

**Sharp warning: early doubling is false.** Already n=6 and E={1→3,3→5,3→6} give H_0=19, H_1=35<37. At r0=1 the relaxed-permutation histogram (ascents,broken slots)→count is (0,0):1, (1,0):14, (1,1):2, (2,0):20, (2,1):4. Hence H_(1+s)=24·3^s+12·2^s−1. The direct subset DP gives 19,35,95,263,743,2135,6215 for r=0..6. This is not a counterexample to strict growth. Another six-rung prefix cannot be collapsed into a common-cut clock until its own cut is reached. A second example at n=7, E={1→4,2→4,4→6,4→7}, has H_0=45 and H_(1+s)=1+72·3^s.

Independent replay: all 1,094 nonzero masks through orders3..6, at the first common cut and next two depths, 3,282 comparisons of actual adjacency DP, relaxed permutation formula and weighted leading coefficient; all agree. All 71 nonzero masks through order5 meet first-step doubling, exactly two of the 1,023 order6 masks fail. The earlier unrestricted strict-growth search is finite evidence only.

**Target-first inverse.** For a fixed mask and given target m, test the r0 early depths, then binary search its strict tail. If m≥H_r0, a possible offset satisfies s≤floor(log2((m−1)/(H_r0−1))). Each fixed finite mask bank reaches O(log X) counts up to X. Thus this is a useful exact inverse for the target-first work but not a coverage argument; the bank itself must depend on the target or other operations are needed.

Links: [Parmenides's backward weighted cut](https://github.com/eliottcassidy2000/each-problem/blob/afc1a973eccb30cff62175a11fd2ca9e03c4adf4/chan-pak/backward-count-fibres-weighted-cuts.md), [Euler's separated-defect product](https://github.com/eliottcassidy2000/each-problem/commit/cb26f2816c814a2b6541ea8898bf8ee9171faaf2), and [S222 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md). Open remainder: prove or disprove strict growth in the finite pre-cut transient uniformly in arbitrary n, and find a target-dependent seed selection rule.
