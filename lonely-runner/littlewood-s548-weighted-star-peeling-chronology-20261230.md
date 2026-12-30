# Transfer 1749 (S548): exact peel-layer times for interacting zero-branch stars

Source [THM-390/S548](https://github.com/eliottcassidy2000/math/commit/2264cf3469c23d0c575cb97057b967361a2e1c59) proves a single q-grid zero star peels by increasing speed, hence decreasing radius. The [Farey path extension](https://github.com/eliottcassidy2000/each-problem/commit/b6b2c47a0052eda148ea09d462986dbdff89dc8d) showed all nonclasp reduced centers with q≤n together still have empty endpoint core. Here the **entire synchronous peeling chronology** of their partially overlapping nested stars has an exact weighted distance law.

## 1. Setup and local activation

Take finitely many distinct ordered centers x_i on the real line (e.g. nonclasp Farey centers), each carrying a finite nested stack of open intervals with strictly decreasing radii

`R_(i,1)>R_(i,2)>...>R_(i,l_i)>0.`

Group equal-radius duplicates into one layer with multiplicity; they have identical endpoints, so neither protects the other's endpoint strictly. Assume any distinct centers are separated by at least the maximum of their radii, and that overlaps between intervals are possible only for consecutive centers. Both conditions hold for the zero-branch bank in the preceding Farey theorem. Use synchronous rounds, removing all active intervals with at least one endpoint not strictly inside another active interval.

At a center, every layer except its largest active one has both endpoints strictly inside the largest. Only the largest active layer can peel. Its left endpoint can be protected only by the left neighbor's largest active layer; the right endpoint similarly by the right neighbor. Indeed a right center's interval cannot cover a left endpoint because its radius is at most the center separation. Protection by the relevant neighbor is exactly strict overlap:

`R_(i,active)+R_(j,active)>|x_i−x_j|.`

Once a center has begun peeling, it peels through every subsequent layer on consecutive rounds. The loss of protection on its exposed side is irreversible: its own radius only decreases, as does the neighboring active radius; if the neighbor is empty set its radius to zero. Thus the entire dynamic state of one center reduces to its **first activation round** t_i and its fixed stack of multiplicities.

## 2. Exact directed propagation delays

Form the graph of consecutive centers whose *initial outer intervals* strictly overlap. It is a disjoint union of paths. Any center missing an overlap on either side is initially exposed, so belongs to boundary set E and t_i=1 there (including isolated centers).

For a directed edge j→i define

`h_(j→i)=min{s∈{1,...,l_j}: R_(i,1)+R_(j,s+1) ≤ |x_i−x_j|},`

where R_(j,l_j+1)=0. The minimum exists because R_(i,1)≤ separation. Initial overlap ensures h≥1. This is the number of outer layers of j that must vanish before the untouched first layer of i loses protection on that side.

The exact activation time is **one plus shortest directed weighted distance from E**, with the delay h_(j→i) as edge weight:

`t_i = 1 + min_(v∈E) dist_h(v,i).`

Proof: after j activates at t_j it removes h_(j→i) layers on consecutive rounds, the last of these at t_j+h−1. If i is still untouched, its endpoint is then unprotected and its first layer peels on the next round, t_j+h. Conversely any non-boundary center's first peel is caused by one of its initially overlapping neighbors having removed enough layers; its first layer radius has not changed before that event. Thus the first-round recurrence is t_i=min_j(t_j+h_(j→i)). Positive delays force the causality chain to end in E. Dijkstra's shortest-path recurrence is exactly that relation. This proves both lower and upper bounds, not just an estimate. On the path graph only paths from component ends are needed.

The kth distinct radius at center i, with its entire multiplicity, peels at the exact round t_i+k−1. The global peel depth is max_i(t_i+l_i−1). Therefore the nested stars and their intercenter overlap paths eliminate without any pressure core, even if intermediate layers at one center shield a neighboring star for many rounds.

For a single q-grid branch all initial intervals at distinct centers are disjoint, E is every center and each t_i=1, recovering THM-390's layer |C|·multiplicity(speed) in increasing speed order. If every stack has one layer and all consecutive outer intervals strictly overlap, this reduces to two-ended unit-speed erosion of a path: t_i=1+distance to nearer end. For variable stacks the two directions genuinely have different delays even though the underlying overlap condition is symmetric.

## 3. A finite operator distinction

If instead a process lets an interval removed earlier in the same round fail to protect later intervals during that *same round*, the above formula is no longer its round count. The empty-core conclusion persists, but round numbers depend on the chosen sequential schedule. This is why the synchronous convention must be explicit. The present shortest-path rule keeps actual owner layers, not just a scalar edge-overlap histogram.

Three connections: [S548 zero-branch star](https://github.com/eliottcassidy2000/math/commit/2264cf3469c23d0c575cb97057b967361a2e1c59), [marked first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [rooted edit distance](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d). The [no-fixed-memory fast-tour obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d7fcdfe9e2d00f165695743a065027bd3b324256) gives the parallel warning: the actual waiting tariffs matter, not the bare graph. This is an exact local and Farey-bank chronology, not a claim about omitted danger intervals, full circular pressure cores, or LRC.
