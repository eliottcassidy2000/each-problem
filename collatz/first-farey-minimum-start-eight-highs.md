# Eight highs at the minimum of the first 012 Farey candidate

The [seven-high physical bank](https://github.com/eliottcassidy2000/each-problem/commit/07768cfecf2875a9c668a786f10b9eda5c9e5d2d) implies M <= μ < 1.245258M, M=2^71. To test the 48-site window rooted at μ, use only the first mechanical phase cell: its initial fractional phase is exactly zero. The accumulated positive drift over these 47 steps is below 10^-9, whereas all noninitial thresholds are more than 0.016 from zero or one by the previous certificate. No threshold is crossed; the tape is the first cell's tape (right-hand limit at zero). Compile valuations with at most seven highs and restrict the physical seed to [M, floor(1.245258M)].

In the linked replay change the phase-cell loop from j<th.length to j<1, change its upper seed bound to `1245258n*M/1000000n`, and run scan(48,7). Independent execution gives:
```json
{
  "L": 48,
  "d": 7,
  "nodes": 20317543,
  "pruned": 394224,
  "tested": 2942281,
  "descended": 1961484,
  "nonunit": 980797,
  "maxSteps": 193,
  "hit": 32,
  "unresolved": []
}
```
Every unit encounter descends below M, contradicting cyclicity, and nonunits cannot be in a positive accelerated cycle. Thus the window at the actual minimum has at least eight highs. This is a marked one-window improvement only, not an eight-per-48 global density argument, a smaller upper bound for μ, or an exclusion. The phase anchor skips all other cells, while retaining exact endpoint checks.