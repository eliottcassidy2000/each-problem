# Exact two-composite Gilbreath guard classification at wheel 401

This extends [Shannon's sharp singleton cutoff 409](https://github.com/eliottcassidy2000/math/blob/580c1c85e26434a70cde31bdc6f8d2b5382ee395/research/shannon-gilbreath-sharp-409-singleton-frontier-hybrid-suffix.md), using the [two greedy rank blocker criterion](https://github.com/eliottcassidy2000/each-problem/blob/7c0e0bef6b12ead3a1e1553f1b306ae7b31bd14d/gilbreath/named-window-exact-singleton-blockers-two-greedy-ranks.md).

**At cutoff 401 the entire two-deletion family is a 3 by 5 product.** One guard is required from
    {779381,779497,779689},
and the other can be any one of
    {485077,485179,485227,485449,485483}.
Each of the 15 pairs certifies the full named depth-120 seed (74,999 half-gaps), with the same separately proved diagonal extension through rank 292,391. Two guards are necessary because no singleton works at this cutoff.

The last two new early guards are not within Shannon's literal 122-point counterexample window. They are necessary **outside** it whenever that window is to survive: at rank 40410, 485449=587*827, and rank 40412, 485483=409*1187. Removing either repairs this particular obstruction; both really are among the successful two-guard variants.

## Why the finite panel is complete

Hadamard's 593 window splices to the actual prime tape and contains nine composites:
    778781,779227,779299,779321,779381,779497,779689,779959,780139.
Thus any proposed two-guard repair at 401 must spend at least one guard there. This remains true with any other composite outside those nine excluded: the full graft uses no outside composites.

Now condition on any one of these nine deletions. The distinct 401 bad window at ranks 40279..40400 (tabulated in Shannon's note) is still feasible. Computing earliest and latest matches in each trimmed exterior shows exactly two forced composite addresses outside this window, the two listed above, in **each** of the nine conditioned scenarios. In the window itself there are eleven composite addresses:
    483779,483887,484103,484217,484247,484511,485077,485179,485189,485213,485227.
The singleton-blocker criterion therefore forces the second physical deletion into the union of those eleven and the two exterior addresses. The two candidate banks are disjoint. This is not an assumption that an arbitrary two-deletion problem can be treated as intersecting unconditioned singleton blockers: we recomputed the complete second-guard set *after* the first deletion. There are exactly 9*13=117 distinct necessary candidate pairs.

## Complete panel replay

Starting from [Shannon's canonical hybrid code](https://github.com/eliottcassidy2000/math/blob/bc06a307c72553ff71e9b3cfe84970326dc1d3ee/research/code/shannon_gilbreath_hybrid_guard_panel.cpp), use one scenario bit per pair, exclude both addresses in the bit's own latest suffix bound, and keep both exclusions in the per-edge mask. Three disjoint 39-scenario passes cover the complete panel. A good key identifies the same named endpoint and exact hybrid-decoded integer right diagonal. Identical keys merge their mask by OR. The failed scenario always has a legal complete tape by its own latest-suffix bound (all retained prefixes are reachable from rank zero). Counts depend on ordering when a bit fails, but the certified set does not.

| First-guard batch | legal transitions | peak states | all passing pairs |
|---|---:|---:|---:|
| 779381,779497,779689 | 35,706,708 | 458,265 | 15 |
| 778781,779227,779299 | 9,715,621 | 192,048 | 0 |
| 779321,779959,780139 | 9,663,410 | 192,048 | 0 |

Every tested pair using one of the eight other early guards fails at named rank 40400, apex 2. Each of the six eliminated late guards still fails at 62496, apex 2, when paired with any of the five early guards that clear the first failure. Therefore the reported product is from the actual complete panel, not inferred by multiplying two independent counts.

## Three archival mechanisms
- [LRC sheaf exactness and cusp transfer](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/lrc14-sheaf-exactness-cusp-transfer-codex-20260628.md): a local chart need not graft to the reference exterior, so explicitly identify what the common exterior forces.
- [Delayed-tail SCC guard debt](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/lrc14-delayed-tail-scc-factor-diagnostic-and-heterogeneous-cycle-20260728.md): an apparent local repair can move a physical obligation outside the first visible strip; the two forced suffix composites are literal examples here.
- [Cartesian-product trichotomy](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/the-cartesian-product-trichotomy-amplify-neutral-degrade-s2.md): distinguish an observed product from a presumed factorization. At 401 the success relation really is a rectangle, as the entire conditioned panel shows.

No claim about the sharp smallest two-guard cutoff, actual prime counterexamples, or infinite Gilbreath renewal.
