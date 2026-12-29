# Ten highs globally and eleven in the near-minimum strip: exact sharded native descent

The [nine-global/ten-strip certificate](https://github.com/eliottcassidy2000/each-problem/commit/cf0a4de0fa4508bf5ac8a6028ea826c72bd4c786) supplies μ<1.219583 M for the first 012 equal-clock Farey candidate, M=2^71. The next two exact arithmetic runs now prove **every low-start 48-vertex window has ≥10 high octaves** and **every start μ≤x≤1.0115μ has ≥11 highs**. The combined necessary minimum bound is **μ<1.206765 M**. No first candidate exclusion.

## Exact partition and replay

Use the native C++17 code in the [eight-high dual certificate](https://github.com/eliottcassidy2000/each-problem/commit/6b6218b198991a3b325ed14147396685cac5d08a), with command budget 9, cap 1219583, length 48. Compile the exact monotone phase observer (232065 states, 519693 edges, final layer 11037). Partition the physical valuation-prefix tree into four parts at depth i=5 by the hash (r+131 P_i) mod4, where r is the exact canonical odd residue, P_i the cumulative valuation. All feasible prefixes reach this depth before a seed can become a singleton: the dyadic modulus there is at most 2^9 while every nonempty phase cell's physical starter interval has width ≥(1.219583−1)M. Branches pruned before the split have no tested seeds. Different shards have disjoint sets of actual valuation prefixes and hence disjoint tested seeds.

Modify the native code only by adding shard and shards arguments and, immediately after finding state s in dfs and before its physical interval test, skip if i==5 and (r+131*s.P)%shards != shard. The hash calculation uses uint64 because depth-five r fits below 512. Counted prefix nodes include the shared early prefix and skipped split nodes in each run, so the summed node count is not claimed disjoint; tested seed sets are disjoint. Commands use `9 1219583 48 j 4` for j=0,1,2,3, each with its own output.

```json
{"shard":0,"nodes":1525715793,"pruned":54114656,"tested":264371919,"nonunit":88121854,"descended":176250065,"maxBlocks":28,"fallback":0,"unresolved":0}
{"shard":1,"nodes":3369059025,"pruned":174437305,"tested":569245389,"nonunit":189749808,"descended":379495581,"maxBlocks":29,"fallback":0,"unresolved":0}
{"shard":2,"nodes":670178900,"pruned":30568552,"tested":101534288,"nonunit":33847534,"descended":67686754,"maxBlocks":26,"fallback":0,"unresolved":0}
{"shard":3,"nodes":3063175086,"pruned":139030800,"tested":511975768,"nonunit":170657515,"descended":341318253,"maxBlocks":26,"fallback":0,"unresolved":0}
```
Total 8,628,128,804 prefix-node visits (with shared early nodes), 1,447,127,364 distinct tested physical seeds, of which every one of 964,750,653 units reaches a genuine 16-shortcut-block checkpoint below 2^71. Remaining 482,376,711 nonunits cannot be accelerated cyclic odd vertices. No unresolved seed or unsigned128 overflow. This deliberately tests a very large sparse residue bank, not a complete height interval.

## Eleven on the near-minimum strip

Use the strip modification from the nine-high/ten-strip proof: filter observer successor states to phase intervals containing zero (the 1.15% near-minimum strip is contained in that one mechanical phase cell), and starter interval [M,ceil(1.0115·1.219583 M)]. Run `10 1219583 48`. Observer before filtering: 362045 states, 838975 edges, final layer 17582.
```json
{"L":48,"d":10,"nodes":828572000,"pruned":30435746,"tested":147918484,"nonunit":49302050,"descended":98616434,"maxBlocks":27,"fallback":0,"unresolved":0}
```
Every one of 98,616,434 unit seeds descends; no unresolved encounters. Increase in valuation budget leaves all lift and Taylor intermediates within unsigned128 as before, and every long-tail shortcut checks overflow.

## Combined reciprocal penalty

As in the [single-marginal branch correction](https://github.com/eliottcassidy2000/each-problem/commit/31b2b29bc17bb1b0407cf79a28f51b0623d78195), set λ=.333333333, p*=log₂(16λ/5), g(p)=(5/8)(2^p−1)/ln2. High fraction H≥10/48 and pair penalty ≥λH+g(p*)−2λp*−10^-8. The base loss at H=10/48 is >.0674838015464587 before the numerical margin. Every strip low-start window now has 11 highs, so H≥10/48+(S−H_S)/48; the same compensated high-site premium λ/48 cancels H_S, with strip phase mass S>.0164 as established earlier. Thus
  μ/M < [.72135−.0674838015464587−.333333333·.0164/48+10^-8]/.54174 <1.206765.
The slightly relaxed final decimal bound preserves numerical outward rounding. This is a substantial additional necessary height reduction but leaves the actual first candidate unresolved.
