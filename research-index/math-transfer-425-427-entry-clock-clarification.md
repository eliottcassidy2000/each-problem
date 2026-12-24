# Named mediator basins: refinement clock versus physical entry

Addendum to the [product disintegration note](https://github.com/eliottcassidy2000/each-problem/commit/707ee70762732b52f0113faa89e139f6b79fa403). The product disintegration and basin sizes are unchanged. Its displayed clock replay counted the number of score-partition splitting rounds starting at the indiscrete partition, not necessarily the first state already in its terminal cycle. An input already an ordinal sum of regular blocks can refine once even though its physical entry time is zero.

For physical entry by t use the same capped recursion for t≥1; at t=0 allow exactly the ordinal board on the prescribed named blocks, with the prescribed regular interiors, and its associated score vector. Every board after the first update is an ordinal sum of its first score classes, each with the original induced orientation reversed. Such an ordinal sum is terminal exactly when all its factors are terminal: factors refine independently and no classes merge. Thus for any nonterminal start, physical entry time is one plus the maximum entry time of its reversed first-class factors. This proves the capped recursion including already terminal starts, since for any t≥1 they satisfy the recursion as well. The replacement bijection preserves the physical clock because the inter-block arcs and named degrees agree at every step; the terminal predicate is that the cross skeleton at that step is already ordinal in the eventual order.

Correct physical entry histograms per named first phase, computed by testing the ordinal predicate at each step:
* (3,1,3): one at t=0, 34 at t=1.
* (1,3,3): one at t=0, six at t=1.
* (1,1,3,1,1): one at t=0, 141 at t=1, 20 at t=2.
* (1,5,1): one at t=0, 21 at t=1.

The earlier counts 35, 7, 162, and 22 remain the total per named phase. Use the physical histograms here if the question is first entry into the actual periodic state rather than the refinement-depth clock.
