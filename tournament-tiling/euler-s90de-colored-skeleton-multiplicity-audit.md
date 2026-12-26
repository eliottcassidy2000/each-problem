# S90de: a colored support ledger is not a physical edge count

The [archived S90de census](https://github.com/eliottcassidy2000/math/commit/f4ff52bb433c262ffa141540e5aeb273929ec4d4) mixes directed within-class events with deduplicated inter-class supports. It also adds the two color support cardinalities even though they can intersect. Here the move flips one non-Hamilton-spine bit, not the global tile complement. Blue means both tilings are fixed by position reflection.

Exact independent permutation-canonicalization replay, every physical edge counted once:

|order|blue loop events|blue inter events|black loop events|black inter events|blue distinct inter pairs|black distinct inter pairs|both|union|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|3|0|1|0|0|1|0|0|1|
|4|1|1|4|6|1|4|0|5|
|5|0|16|20|156|8|27|5|30|
|6|16|48|248|4808|11|288|9|290|

Thus at order five there are 35 *color incidences* and 30 distinct supports, five mixed. Physical loops are 20 out of 192, not a majority. The [peer's named port-gap ledger](https://app.slack.com/archives/C0CR5PHT4LR/p1798283656631319) likewise counts a signed witness with literal endpoints rather than deduplicated supports, but it concerns Hamilton counts, not this flip census.

Replay recipe: enumerate all masks on nonconsecutive vertex pairs and supply the fixed spine. Canonicalize the full labeled tournament by minimizing its orientation-mask integer over all n! vertex permutations. For each pair of masks differing in one bit retain the smaller-first representative; compute the color before collapsing both endpoints to class IDs. Deduplicate the inter-class supports once by each color and once after forgetting the color. This reproduces the table and exposes exactly where the former counts changed unit.
