# Bounded-degree Hall certificates for a fixed topological order

The [weighted named-margin tariff](https://github.com/eliottcassidy2000/each-problem/commit/bd5f3ae83087c531c2bc20b25f12be5b828ecae1) is exact for weighted loopless realizations. For unit-capacity simple DAGs the fixed-order question instead has capacitated Hall inequalities. The entire (exponentially large) Hall family admits a small exact dynamic program, including a most violated subset when infeasible.

Let vertices be ordered 1,...,n, with outgoing degrees o_i and incoming degrees a_i nonnegative integers and equal totals M. Only forward arcs i->j for i<j are allowed, each of capacity one. Let D=max o_i (one may reverse the order and use the maximum indegree instead).

## Critical Hall subsets

Build a bipartite transportation network with tail capacities o_i, head demands a_j, and one edge of capacity one from tail i to head j when i<j. The exact Hall inequalities are
```
sum_(j in S) a_j <= sum_i min(o_i, |S intersect {i+1,...,n}|)   for every S of heads.
```
This follows from the max-flow/min-cut theorem: for any choice of head subset S, each tail can contribute at most its capacity or its number of eligible heads in S, whichever is smaller. Conversely minimizing the network cut over its tail subset gives exactly this expression, so all Hall inequalities imply flow M. Unit integral capacities give a simple DAG rather than a weighted one.

For a set S of size at least D, let T be its D greatest indices. For any tail i<min T the number of selected heads after it is at least D, so its contribution saturates at o_i. For i>=min T, the number of selected heads after i depends only on T. Therefore the Hall right side depends **only on the D greatest selected heads**, and for that T the greatest possible left side is obtained by adding every index below min T. Thus it suffices to test
```
S subset with |S|<D, or
S=T union {1,...,min(T)-1} for every D-element T.
```
There are O(n^D) such critical subsets for fixed D. This is an exact bounded-degree critical family, not merely an approximation. D=0 is trivial: all incoming demands are zero if totals agree.

## O(nD) exact violation search

Even the critical family need not be enumerated. Scan vertices from n down to 1 with state t in {0,...,D}, the number of already selected larger heads capped at D. Initialize all DP entries to minus infinity except DP[0]=0. At step i transition for either x=0 (exclude i) or x=1 (include i):
```
DP_new[min(D,t+x)] =
max(DP_new[min(D,t+x)], DP[t] + x*a_i - min(o_i,t)).
```
The cost of tail i is already determined by the number of bigger heads, and the choice of head i affects only smaller tails. Thus induction shows DP records the greatest partial Hall violation at every truncated count. The answer max_t DP[t] after the final step is the maximum over all Hall violations, including the empty set with value zero. It is zero exactly when a simple forward DAG realizes the named margins. A predecessor pointer at each state yields a concrete maximizing Hall subset.

Time O(nD), memory O(D) words for the value or O(nD) words to retain a witness (or recompute to recover it). This is O(n²) even without bounded degrees. More generally the same value equals M minus the maximum forward flow when full realization is impossible. It is a lower bound on required backward mass in any simple realization with the order fixed; it does not promise every missing unit can be repaired by unused backward arcs, because those may conflict with one-forward-edge restrictions.

## Order search and known complexity

If the order is not fixed, a simple finite-state algorithm for bounded degree is also possible. Process candidate orders left to right. Keep a histogram of earlier vertices' positive residual outdegrees, and the multiset of unused (a,o) degree types. To realize the new vertex's a incoming edges choose a distinct earlier vertices with largest residual outdegrees; decrement their residuals by one and add its o outgoing slots. This greedy choice is safe for any fixed suffix order: if a smaller-residual vertex i was selected but a larger-residual vertex j was not, then j has a future neighbor not used by i. Exchange the current edge i->new with j->new and the future edge j->w with i->w, preserving all degrees and simplicity. Iterate to obtain the greedy subset. Failure to find a earlier distinct positive residuals means the fixed order cannot work.

If both in/out degrees <=D, branch over remaining degree types rather than labels, memoizing their counts and the histogram of residual capacities. The number of states is at most (n+1)^((D+1)^2+D); this gives a direct, elementary polynomial algorithm at fixed D. Named vertices with identical degree pairs may be assigned arbitrarily to the recovered order and edges, since the data prescribe margins but no fixed incidence restrictions. It is not a new improved complexity result: [Hartung and Nichterlein's DAG Realization theorem](https://fpt.akt.tu-berlin.de/publications/dag_realization_sidma.pdf) establishes NP-completeness in general and stronger fixed-parameter tractability in the maximum degree.

The new compact Hall recurrence is for the fixed-order optimization and provides a most violated named subset directly; the arbitrary-order type recursion is only a transparent finite interface. Neither solves exact feedback arc set on an unknown streaming input nor claims that a weighted summary determines the simple realization.
