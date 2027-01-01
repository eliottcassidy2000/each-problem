# Exact conductor link budget when each conductor uses at most two primes

This refines the [prime-depth conductor gluing graph](https://github.com/eliottcassidy2000/each-problem/blob/a82b8914789a5c588ae22432f23a516f1bc3af90/tournaments/mixed-fourier-conductor-graph-sharpness.md). A pair link between d and e tests equality modulo gcd(d,e). Feasibility means that for each p,a the graph induced by {d:p^a|d} is connected when nonempty. This is the exact universal criterion on abstract phases (and thus on the weighted realizations), not necessarily the minimum for a fixed Boolean footprint.

Suppose each conductor has at most two distinct prime factors; the whole family may use arbitrarily many primes. Let V_p be the conductors containing p and I_pq=V_p∩V_q. The minimum number of links is exactly
```
sum_(p:V_p nonempty) (|V_p|−1) − sum_(p<q:I_pq nonempty) (|I_pq|−1).
```
There is no extra penalty from prime powers.

**Two nested chains always have a common tree.** In a nonempty I_pq put the valuations of each conductor at the point (v_p,v_q). Connect one representative per distinct Pareto-maximal point in decreasing p-order; along this path q-values increase. Attach each other vertex as a leaf to a representative dominating its point in both coordinates (including equal duplicates). At each p threshold the active path is a prefix, and every active leaf has an active parent. At each q threshold the same is true with a suffix. Both chains therefore induce trees on all nonempty level sets.

**Construction.** Use one such common tree in each I_pq. These intersection groups are vertex-disjoint because each conductor has support size at most two. For any p, partition V_p into those groups plus singletons, and connect a maximum-p-valuation vertex of every group to an overall p-maximum hub, omitting the group containing the hub. At any nonempty threshold the active part of each group is connected and contains the group's representative. These edges connect them to the global hub. The p- and q-trees share exactly the designated group trees; all new edges are single-prime. Counting each shared group once gives the displayed number.

**Lower bound.** In any feasible link graph, select a spanning tree within each nonempty V_p. No edge is counted in more than two of these trees, and the portion counted for a pair p,q is a forest on I_pq, with at most |I_pq|−1 edges if nonempty. Their union, contained in the feasible graph, therefore has at least the displayed number. This does not assume the arbitrarily selected spanning trees themselves preserve the prime depths.

As a check, take the three conductors pq, qr, rp for distinct primes: the three intersections are singletons, so the budget is 3, not the size 2 of a global spanning tree. When the whole bank uses just two primes and every conductor contains both, the budget instead reduces to the size of one common path-and-leaf tree.
