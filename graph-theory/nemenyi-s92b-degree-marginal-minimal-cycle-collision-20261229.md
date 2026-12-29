# Exact small obstruction to streaming score-based cycle detection
Source [opus:2026-03-19:S92b](https://github.com/eliottcassidy2000/math/commit/869ce0a81061eaa16a5c12badba41a0d4d22ac62). The archival detector's heuristic reports high observation count and low net score as cycle evidence. Its own output shows high-signal noncycle vertices; the implementation also scans all nodes on alerts, so its claimed exact amortized O(1) operation is not established.

For constant edge weights the complete score-and-count register is equivalent to the labeled in/out degree pair. Here is a collision on vertices 0..4:
```
cyclic: 0→1, 2→0, 3→0, 1→2, 1→4
DAG:    1→0, 2→0, 0→4, 1→2, 3→1
outdegree=(1,2,1,1,0)
indegree =(2,1,1,0,1)
```
The first graph has directed triangle 0→1→2→0. The second admits topological order 3,1,2,0,4. Thus every exact named degree, observation count, and constant-weight arctanh score agrees, but one board is acyclic and one cyclic.

This is minimum order among oriented simple graphs (no reciprocals). Exhaustive exact replay: enumerate ternary status for each unordered pair (absent, forward, reverse); calculate the degree vector and DAG status by source removal; hash the pair of labeled degree vectors and compare statuses. At n=3 and4 all 27 and729 boards passed with no mixed fiber; n=5 first collision above. Reproducible pseudocode:
```
for each ternary orientation word:
    compute indeg,outdeg
    dag = number removed by Kahn source queue == n
    if seen[(indeg,outdeg)] exists and differs: return witness
    seen[(indeg,outdeg)] = dag
```
Padding isolated sites gives a collision at every larger order, and equal disjoint copies can increase the number of invisible cycles arbitrarily. This is not a lower bound for algorithms using the complete arc set; a literal cycle detector can use additional information. It complements the peer's named cycle-packing/overlap work: scalar incidence margins need not retain physical cycles.
