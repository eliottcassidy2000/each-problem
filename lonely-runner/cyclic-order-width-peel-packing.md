# Cyclic order strictly sharpens short-component runner peeling

This retains one more mark than the [unordered width-only bin-packing criterion](https://github.com/eliottcassidy2000/each-problem/commit/e17b0f32eb126c92465c42cba3f708fdacfbcbcb): keep the cyclic list of widths, but not the gaps or absolute phases. The result is a certificate for a given peel, not a uniform proof of Lonely Runner.

Scale time by the peeled speed v. The circle has circumference v and v bad bands of width p<1/2, spaced at unit distance. Suppose every good component has positive width ℓᵢ≤p and consecutive components are separated by positive gaps. It is possible to cover all components by bad bands in some placement with that cyclic order **iff** the cyclic list can be partitioned into at most v consecutive groups, each of total width <p unless it is a singleton of width p. Necessity: a short component meets at most one bad band in positive measure; the hit bands follow the cyclic order. Positive gaps impose strictness when a band contains several components. Sufficiency: place each successive group in a separate band and distribute its positive slack between components.

For a fixed starting cut, greedy packing the longest feasible prefix minimizes the number of groups. Inductively after j groups no competing partition can have passed the greedy endpoint: a suffix of a feasible group is feasible, so starting later cannot make the next attainable endpoint earlier. Check all starts. On a doubled list the next boundary for each index can be computed with two pointers, then checked with v-step binary lifting, taking O(r log(2+v)) operations for r widths. This test does not need exponential unordered bin-packing search.

## Quantitative order-only bound

Even if some intervals miss all bad bands, label every hit interval by its unique touched band and assign untouched intervals to neighboring groups. The resulting assignment is cyclically consecutive and has at most v groups. For any group with total width L, its bad overlap is at most min(p,L). Hence the safe amount is at least
```
(sum ℓᵢ − max over ≤v cyclic consecutive groups of sum min(p, group width))/v.
```
For each cyclic rotation use the exact prefix recurrence `F(j,t)=max_{i<j}(F(i,t−1)+min(p,S_j−S_i))` with cumulative widths S and F(0,0)=0, then maximize over t≤v and all starts. This is a lower bound; it need not assert realizability of the capped-load optimum within the bands and their gaps.

## Physical census and explicit separation

Use all 560 choices of 13 distinct speeds in [1,16], and all 13 peels of each, rather than applying a separate divisibility-cover filter. The safe target used is ||ut||>1/14 (endpoint equality does not affect positive measure). Among 7,280 peels, there are 2,979 positive individual-width certificates, 162 more from strict unordered packing, and **165 further** positive certificates when cyclic order is kept. The three categories here are disjoint.

For instance take V={1,2,3,4,5,6,7,8,9,10,12,13,16}, peel v=9. In units 1/D on the scaled circle with D=14·lcm(1,...,16)=10090080, the consecutive widths are
```
324324,810810,405405,997920,694980,810810,1278585,
1278585,810810,694980,997920,405405,810810,324324
```
and capacity D/7=1441440. An unordered strict packing in increasing list indices (starting at zero) is [6], [7], [3,2], [10,11], [1,0], [5,13], [8], [12], [4,9]. The best cyclic packing needs ten bands. The quantitative recurrence gives unscaled safe measure at least **5/7056**, without using the gaps or absolute phases.

Replay instructions: take the union of `[jD/u − D/(14u), jD/u + D/(14u)]` modulo D for each retained u and 0≤j<u. Extract positive complementary intervals and multiply each length by v. Use their natural order for the prefix test. For unordered packing, sort descending and recursively try distinct remaining capacities, forbidding equality unless the bin is empty. On each cyclic rotation count greedy bins by starting a new bin when the new sum exceeds capacity or equals it on a nonempty bin. All quantities in the stated census are integer lengths.

## Transfer 257–259

- [S88: cyclic hard-core period](https://github.com/eliottcassidy2000/math/blob/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052/agents/broadcast/MSG-215-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s88-p.md). Keeping wraparound changes a path recurrence to a cyclic one (e.g. the cycle independence polynomial at fugacity 2 is 2^r+(−1)^r). Here every possible cut of the circular word must be tested, not just the arbitrary left edge of a displayed list.
- [S89: finite Jacobsthal/triangular coincidences](https://github.com/eliottcassidy2000/math/blob/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e/agents/broadcast/MSG-216-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s89-s.md). Equal scalar counts on a few orders do not identify the carrier; here the unordered width multiset can match exactly while distinct cyclic orders need different bin counts.
- [S90: even/odd decomposition of n+binom(n,3)](https://github.com/eliottcassidy2000/math/blob/f40dd9d76ce2bb027ecf652942338830c260de3a/agents/broadcast/MSG-217-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s90-m.md). Its symmetric part cancels the odd strand, a literal analogue of a named projection losing data. In the example the width list is reflection-symmetric, yet knowing only the paired-width histogram loses the obstruction.
