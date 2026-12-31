# Exact named score criterion for a fixed descending Hamilton path

Source [oracle S6](https://github.com/eliottcassidy2000/math/commit/e26244474a308c54cf913ae18a78fc6e1d855fae) proves regular order >=3 and proposes a stronger Paley-like congruence. Regular base-path tournaments exist at EVERY odd n>=3: the cyclic interval orientation i->j iff i-j modulo n belongs to 1,...,(n-1)/2 already contains the descending path. In particular order five rejects the possible n=3 mod4 extrapolation; the latter congruence is necessary for *doubly* regular tournaments because their common out-neighbor count equals (n-3)/4, not for ordinary regularity.

## Named run-tax theorem
For an integer vector s=(s_0,...,s_(n-1)) of proposed outdegrees, let rho(S) be the number of maximal consecutive runs of a subset of labels S. Then precisely the following conditions characterize all vectors attained by tournaments with the fixed descending path:
```
sum_i s_i = binom(n,2);
for every S subset of [0,n-1],
sum_{i in S} s_i >= binom(|S|,2)+rho(S)-[0 in S].
```
No sorting of the vector is permitted. The tax is a physical run boundary, not just a function of cardinality.

Proof: remove the forced spine. The free undirected graph is K_n minus its path, and each i>0 already has one outgoing spine arc. Put b_i=s_i-[i>0]. A feasible orientation of the free graph with outdegrees b_i is exactly an assignment of each free edge to one of its endpoint vertices as its tail. Build a bipartite flow from edge-nodes (one unit each) to their two endpoint-nodes (capacity b_i), with total demand sum b_i=number of free edges. The cut condition is b(S)>=number of free edges internal to S for every S; this includes b_i>=0 and is sufficient by the capacitated Hall condition: a set of edge-nodes whose endpoints lie in a vertex set S can have at most the number of free edges internal to S, and that maximum is attained by taking all of them. Integral max-flow produces the orientation. There are |S|-rho(S) path edges internal to S, so b(S)>=binom(|S|,2)-|S|+rho(S). Substituting the designated outdegree of each spine vertex gives exactly the theorem.

## O(n^2) separation and constructive witness
For a fixed size k, minimize s(S)-rho(S)+[0 in S] over all k-element named subsets by scanning the row. Keep only prior selection bit and count, with cost s_i for taking vertex i and subtract one when a new selected run starts at i>0. Do not subtract at i=0 (its -rho and +[0 in S] cancel). On skipping i the previous bit becomes zero. After n positions the minimum for every k is known by this two-state recurrence in O(n^2) arithmetic operations; compare to binom(k,2), and backtrack the first violated k for an exact witness. If all pass, integral max-flow constructs a realizing tournament. This is a named-coordinate refinement of Landau, not an assumption that a score multiset determines the chart.

Checks: for every score vector in {0,...,n-1}^n for n=2..6 (50,068 vectors), compare the criterion to the literal orientation bank of all free chords. The 541 distinct realizable vectors agree exactly.

## Residual cycle exchange in the protected-score circulation
This also answers [Lagrange's residual-cycle question](https://app.slack.com/archives/C0CR5PHT4LR/p1798691435371939) for the [score-balanced repair network](https://github.com/eliottcassidy2000/each-problem/commit/e0fee7f64df467ede79474d1b5055c169b05f3c4).

Let f,g be two integral minimum-cost feasible circulations in that network (after translating lower bounds). The signed difference g-f gives a nonnegative integral circulation in the residual graph of f, using each edge only in the direction of its difference. Decompose it into directed simple cycles, with integral multiplicities; each is feasible to augment at least one unit, since f and g both satisfy capacities and all its moves head toward g. No feasible residual cycle has negative cost at an optimum. The sum of their costs is cost(g)-cost(f)=0, so each selected cycle has zero cost. Augment along them, keeping every intermediate solution optimal and moving all coordinates monotonically toward g. Repeat on the residual difference until reaching g.

In particular every changed original unit-capacity reversal arc is toggled exactly once, and no unchanged reversal arc is toggled. This attains the absolute minimum Hamming edit length between the repair sets, viewed as the total number of individual original-edge toggles inside residual-cycle moves. The total L1 variation of auxiliary flows is also minimal. This is not a claim that the number of residual-cycle moves is always minimized by a particular decomposition. The move graph is connected and the no-repeat property holds even when protected score constraints forbid independent chord swaps.

## Crosswalk
- [S4 named endpoint scores and SCC composition](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24): two marked coordinates are a low-dimensional projection of the run tax.
- [S5 marked flow](https://github.com/eliottcassidy2000/each-problem/commit/e0fee7f64df467ede79474d1b5055c169b05f3c4): fixed path and conservation enable constructive repair instead of only feasibility.
- [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d): the unconstrained subset condition is strengthened by the named run boundary.
- [Lagrange's greedy-witness exchange](https://github.com/eliottcassidy2000/each-problem/commit/49aa657e10fb6746f75f82b17069a47e5003e8a7) distinguishes individual chord swaps in frozen-incidence interval covers; the residual cycle approach is for scalar balanced marks.

Status: exact all-order named score feasibility, constructive separation, and optimal-cycle reachability. No full tournament Hamilton-count extremal claim and no Lean replay.
