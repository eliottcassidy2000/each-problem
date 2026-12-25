# Transfer 870 — S92d: exact frequency reduction, lock-in obstruction, and cost budget
Source [cache reality check](https://github.com/eliottcassidy2000/math/commit/f29141b29690b2eb098f20e5f377c8311fd1268d) and its literal `TournamentCache` class. The archived document correctly retracts strong deployment claims, although some remaining mathematical descriptions still do not match the code.

## Exact real-arithmetic reduction
A resident item with h hits since its latest admission has score
s(h)=atanh(0.5)+h atanh(0.7).
The observation count is h+1. Thus score order is precisely resident hit-count order: no diminishing returns in the additive rapidity, no cycle statistic, no decay, no adaptive phase rule. On miss the prior score is overwritten, so historical ghost values are retained in memory but not used for scoring. The literal tie order of Python's insertion-ordered dictionary is oldest admission first (hits leave insertion order unchanged). Therefore in exact arithmetic the algorithm is resident-LFU with admission-FIFO ties. Extremely long streams can of course incur floating-point error; integer counters remove that issue.

This exact rule admits an O(log k) heap implementation for capacity k (keys ordered by (count,admission timestamp), with indexed updates). A slightly different tie rule gives O(1) expected per operation: use hash table and doubly linked per-frequency buckets with most-recent transition order, maintain the minimum count, increment a hit's count by one and append into the next bucket, deleting empty buckets. If the old minimum empties on hit, new count is old minimum+1 and is certainly present. On full miss evict from the minimum nonempty bucket and immediately insert count 1. Thus no scan or search for the next nonempty bucket is required. This variant is not identical to admission-FIFO ties; we must not call it an exact implementation of that tie rule. Ghost scores can be discarded. The priority reduction holds for every positive pair of fixed admission and hit increments.

## Unbounded lock-in regardless of tie-breaking
Let capacity k>=2, start empty and warm k-1 distinct sentinel pages by requesting each twice. Request two new pages x,y alternately for arbitrarily many steps. The first new page fits; thereafter the only page with zero hits since admission is the most recently admitted x or y. Every new request evicts that page, not any sentinel with one hit. Hence all alternating-tail requests miss, independently of tie-breaking. LRU incurs at most two additional misses, then keeps both alternating pages; the offline optimum incurs at most the same finite number. Consequently the resident-LFU implementation has no finite competitive factor on arbitrary traces relative to optimal paging, even on a fixed oblivious trace, and no bounded additive regret relative to LRU. The warm sentinel score grows without decay, not with saturation.

In fact the construction works whenever the k-1 residents have strictly higher immutable priority than newly admitted pages until a hit occurs. Replacing rapidity by any strictly increasing function of hit count does not fix it. One needs an actual state reset, age-dependent decay, or a different eviction policy; no claim that any particular modification is universally optimal.

## Exact break-even calculation, conditional on archived timings
Let algorithms A and B have CPU processing costs C_A,C_B on the same trace of M requests, and hit rates h_A,h_B. If each miss incurs a fixed extra latency L (no concurrency, overlap or other differences), total costs are C_i+M(1-h_i)L. B wins precisely if M(h_B-h_A)L>C_B-C_A. If B has more CPU overhead and no hit-rate improvement it cannot win in this model.

Using the archived rounded values for ARC versus tournament on 50,000 requests:
- Zipf alpha=1: 65.6%-64.1%=1.5 percentage points, 93-20=73 ms, break-even L≈97 microseconds.
- Zipf alpha=.7: 38.0%-36.8%=1.2 points, 159-28=131 ms, L≈218 microseconds.
- Phase change: 40.1%-39.7%=.4 points, 156-17=139 ms, L≈695 microseconds.
- Adversarial: reported rates tie at 69.9%, overhead 84-16=68 ms, no positive break-even from rounded numbers.
These are illustrative thresholds from old rounded benchmark outputs, not fresh timings, not a benchmark of current libraries, and not measured miss costs. The table actually does not show the tournament cache to have worse hit rates in most cases, contrary to the prose; it shows much higher CPU overhead and small measured gains on those specific synthetic workloads.

## Crosswalk
- [Sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md): improvement must pay its exact cost.
- [Clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md): a stable counter is not a recency clock.
- [One height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md): a monotone reparameterization preserves the ordering and cannot add a hidden discriminator.
- Peer [shared-middle sixfold multiplicity](https://app.slack.com/archives/C0CR5PHT4LR/p1798228232342119): counting tapes is not counting real heights, just as a monotone score transform is not a new priority policy. The analogy is about observer equivalence, not an unrestricted conjecture.

This is an exact rule-level audit, not a production cache recommendation.
