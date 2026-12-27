# Exact joint ranking tariff for directed graphs with one feedback vertex

The [single-cycle ranking vote tariff](https://github.com/eliottcassidy2000/each-problem/commit/dbb3e88263d6dff84eaed9e125f994a6d166e401) says a cycle with edge support demands r_e from m strict rankings is feasible exactly when r_e<=m and the sum of demands is at most (cycle length-1)m. This extends to an entire class with overlapping directed cycles by a shortest-path cut packing.

## Theorem

Let D be any finite directed graph without loops, with directed feedback vertex number at most one: some vertex v meets every directed cycle. For each prescribed directed arc e require at least r_e nonnegative integer supporting votes among the same m strict total orders on the vertices. Then feasibility is equivalent to
```
r_e<=m for every arc e,
sum_(e in C) r_e <= (|C|-1)m for every directed simple cycle C.
```
This includes any number of cycles sharing a common directed path, including two otherwise internally disjoint cycles sharing that path. It even allows many disconnected intersections so long as one vertex hits every cycle. Other comparisons not specified in D are unrestricted.

Necessity is immediate from transitivity of each total order. For sufficiency put integer missing-vote capacity c_e=m-r_e. A ballot may omit an edge at most c_e times in the full bank. We seek m edge sets whose deletions leave D acyclic, with every edge in at most c_e of the sets. Topologically order each surviving acyclic digraph, giving literal total rankings; removed edges may still be supported, which only helps the original lower-bound demands.

Split v into a source s for all outgoing edges and sink t for all incoming edges, retaining all other directed arcs. The new graph G is a DAG because D-v is acyclic, s has no incoming and t no outgoing. Every s-to-t path corresponds to a simple directed cycle in D, and conversely. Give each G edge nonnegative integer length c_e. All s-to-t paths have length >=m by the cycle inequalities.

Let d(x) be the minimum length of a directed path s to x, capped at m, with d(x)=m for unreachable x. Thus d(s)=0,d(t)=m, and for every arc x->y,
```
d(y)<=d(x)+c_(x,y).
```
For j=1,...,m set S_j={x:d(x)<j} and remove every arc from S_j to its complement in G. Each cut separates s from t; pulling the removed arcs back to D hits every directed cycle. An arc x->y crosses exactly max(0,d(y)-d(x)) of these cuts, no more than c_e. Hence the m cuts meet the simultaneous integer missing-vote capacities. Each remaining D is acyclic; topological sorting produces the required strict rankings. This gives a polynomial algorithm in graph size and m (or a compact certificate consisting of the integer distances, with the ballots generated from threshold cuts).

For the specific theta graph consisting of a shared path P and private return paths A,B, put C_P=sum_(e in P)c_e and similarly C_A,C_B. Then the minimum path budget after splitting at an endpoint is C_P+min(C_A,C_B). The two individual cycle constraints already combine perfectly: allocate min(m,C_P) ballots to cuts in P, and use one omission in each private arm for the others. There is no extra joint penalty for this overlap.

## Limitation: not sufficient in arbitrary directed graphs

For m=3 on a tournament take r_e=2 on every arc. All individual edge capacities and all cycle inequalities hold, because every directed cycle has length at least three and 2|C|<=3(|C|-1). Nevertheless not all tournaments can be strict majority outcomes of three rankings. On 19 labelled vertices there are 2^171 tournaments but only (19!)^3 ordered triples of strict rankings, strictly fewer than 2^171. This numerical inequality is exact: compute f=1*2*...*19 and compare f^3 with 2^171. Each ranking triple gives one strict-majority tournament, so some tournament is a counterexample to sufficiency of cycle inequalities without the feedback-vertex hypothesis.

The theorem uses only arc support lower bounds, not exact counts of pairwise votes or actual runner-clock geometry. It prices a joint set of named comparisons, unlike raw batched rankings. It does not establish an unrestricted gauge-stack realization or LRC.

Archive lenses: [named physical endpoint labels](https://github.com/eliottcassidy2000/each-problem/commit/723ee3aefc01e5c3d33f9d1accb139b3cc4ae44c) distinguish loss of cross-shore comparisons; [integral planar radical](https://github.com/eliottcassidy2000/each-problem/commit/c7ca96ca96c75015537569bb7097e4b00c852fcf) demonstrates how a local obstruction can generate the entire relation space only under a geometric hypothesis. Here the one-feedback-vertex hypothesis makes simultaneous cycle constraints exact via an integer cut packing.
