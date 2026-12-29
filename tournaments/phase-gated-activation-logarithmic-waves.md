# Logarithmically many activation waves with phase-gated tournament contacts

Extend the [static seed budget](https://github.com/eliottcassidy2000/each-problem/commit/958bbc321f29eacbe69e5fa938ea8231f7f09cea) to a time guarantee for its simultaneous-gate variant. Each oriented arc e has a binary gate, in discrete ticks; suppose it has duty p_e>=p>0 and its open count on the first t ticks differs from p_e t by at most D. Active sites persist. An inactive site becomes active at the end of any tick in which at least r of its incoming gates from already active sites are open.

Put K=floor((r-1)/p) and k=K+1. If n<=2K+1 all sites may be seeded. Otherwise with the same sharp seed budget 2K+1, all sites can be activated within
```
L * ceil(log_2(n-2K)) ticks,
L = floor(2kD/(kp-r+1)) + 1.
```
This is an upper bound on the number of waves, not an optimality claim for global latency.

## Two independent bounds

An arc opens at least p L-2D times in every L-tick window by taking the difference of the prefix bounds. For k fixed active incoming sources, their total open count exceeds (r-1)L by the choice of L. Therefore some tick has at least r open gates. This waiting bound only needs the specified k sources, not independence or identical duty.

Order the sites to maximize the total number of forward arcs. For site j, moving it to the beginning of its prefix shows it has at least ceil((j-1)/2) incoming arcs from prior sites. If the active prefix has size a, each j>a has at least a-floor((j-1)/2) incoming arcs from that prefix. For j<=2(a-K) this is at least K+1. Hence one L-tick wave extends the active prefix to min(n,2(a-K)), all those sites in parallel. Starting at 2K+1, the excess above 2K doubles each wave. This proves the bound for synchronous dynamics as well as any model that allows earlier activations within the wave.

For the seed sharpness when n is below 2K+1 and even, a nearly regular source of size n is enough: delete a vertex from an odd regular tournament on n+1 sites to make maximum indegree <=K. Above that cutoff use a source block of 2K+1 sites, with no incoming external contacts. At each site a rotor can distribute duty p among its d<=K incoming gates without ever opening more than r-1 at one tick; it has discrepancy <2. This shows the seed count is worst-case optimal in the bounded-discrepancy class without fixing a smaller discrepancy cap.

## The local waiting scale cannot generally be shortened

For one target with k already active predecessors, let p0=(r-1)/k and choose T=floor((D-2)/(p-p0)) for D>=2. Run a single rotor through the k gate indices. By time t it has used exactly
```
floor(k [p0 min(t,T) + p max(t-T,0)])
```
consecutive rotor slots from its start. The increment per tick is at most k, so no index is ever used twice in a tick. In the first T ticks it opens exactly r-1 distinct gates, preventing activation. At every t its per-arc discrepancy relative to pt is at most (p-p0)T+2<=D: a rotor's site balance differs from its mean by less than one slot and the floor costs less than one more. This gives a matching scale D/(p-p0) at a fixed target (up to bounded factors and the integer cutoff), but it does not lower-bound optimal global schedules that can choose different seeds.

Three archive lenses: [multi-killer frontier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14285-L14291) separates an endpoint from simultaneous spread; [triangular cap bookkeeping](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44164-L44170) suggests pricing a whole prefix; [detailed-balance asymmetry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62292-L62298) separates bulk contact frequency from a named transition. The [large-shore triangle theorem](https://github.com/eliottcassidy2000/each-problem/commit/40a6602849688771a3e520d9c5634c7cc0d4641a) gives a different case in which deterministic geometry upgrades a local witness to an entire range of cardinalities. This is a mathematical threshold model only.
