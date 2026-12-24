# S12 Omega universality sharpened: exact minimum tournament carrier of any triangle-free graph

Read [March 5 S12](https://github.com/eliottcassidy2000/math/commit/72dc1cf9843b3c4a9cf4d92ac4ab0cbfe61de6a9) (historical THM-019/OPEN-Q-014 conjectured perfectness). It was subsequently refuted; the archive [cycle-tiling universality theorem](https://github.com/eliottcassidy2000/math/blob/1082dd82361bd9d2635a498720da788d899092e1/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md) gives all graphs as induced conflict subgraphs. No new perfectness or claw counterexample is claimed. Instead solve the exact **minimum physical host size** for ALL triangle-free induced graphs, with arbitrary odd cycle lengths allowed. Omega means intersection graph on directed odd-cycle occurrences, not on disjointness or support quotient.

Let H be a finite simple triangle-free graph, d_v its degrees, e=|E(H)|. Set L_v to the least odd integer >=max(3,d_v). Let P={v:d_v even or d_v=1}. Let nu be the maximum matching number of H[P]. Then the minimum possible number of vertices in a tournament containing an induced copy of H in its odd-cycle conflict graph is exactly
N_min(H)=sum_v L_v - e - nu(H[P]).
If H is connected and nonempty, minimum is attained in a **strong** tournament. In a subcubic host graph all L_v=3 and P consists of degree0,1,2, so all selected cycles can be triangles. This gives a shortest-carrier rather than merely existence theorem.

## Lower bound: why longer cycles do not help

For each vertex of H choose its represented directed odd cycle C_v. No physical vertex can lie in three distinct C_v, since those three would be a triangle in H. Write m_e>=1 for the cardinality of the overlap along edge e of H. These pair-overlap vertex sets are disjoint at each C_v. Write s_v=sum incident m_e. Thus actual length of C_v is >=L(s_v), least odd integer >=max(3,s_v), and union size is at least sum_v L(s_v)-sum_e m_e. This uses actual cycle occurrences even if different cycles can share support.

On each nontrivial connected component other than a single isolated edge, if m_e>=3, reduce it by2. At least one endpoint has degree>=2, hence old s_v>=4 there and L(s_v)-L(s_v-2)=2. At the other endpoint L cannot increase. The saving in length is therefore at least the loss2 in overlap, so the lower-bound objective does not increase. Iterate to m_e in {1,2}; disconnected components have disjoint physical supports. A component consisting of a single edge needs at least four physical vertices (two distinct directed odd cycles cannot both fit on three); the formula gives four, so handle it separately.

Let D be the set of doubled edges, r_v its incident counts, and c_v=1 for v in P, zero otherwise. For all actual r_v from D,
L(d_v+r_v)-L(d_v) >= (r_v-c_v)_+.
This is elementary odd rounding: a degree1 vertex can take its one extra for free, an even positive degree has one free increment, and an odd degree>=3 has none. Delete edges from D until every degree is <=c_v; each deletion costs at least one unit of the current incidence excess, so at most the sum of original excesses are deleted. The remaining edges form a matching on H[P]. Consequently
|D| - sum_v (L(d_v+r_v)-L(d_v)) <= nu.
Substitute in the objective to obtain the lower bound.

## Exact realization

Take a maximum matching M in H[P]. Allocate one distinct shared physical vertex for each edge of H, plus a second for every edge in M. For each v add enough private vertices to make its cycle length L_v. Feasible because only P vertices get one extra shared point and they have at least one unit of slack (isolates cannot be matched). No other pair of chosen cycles overlaps. Each chosen cycle has at most one doubly shared neighboring pair because M is a matching. On its cycle arrange that pair consecutively, orient the common edge consistently with the other chosen cycle, and choose cyclic order of all remaining points arbitrarily. All other pairs of chosen cycles share at most one point, so there is no other orientation conflict. Extend all still-undetermined pairs to a tournament. Distinct chosen cycle supports are maintained even on isolated edge components: both supports have private sites. Total order is sum L_v-e-|M|. If H connected, every chosen directed cycle can reach each other via its shared vertices along an H-path, so the whole physical host is strongly connected; every allocated site belongs to one of the cycles.

## Consequences
- For induced cycle C_r, r>=4, N_min=2r-floor(r/2)=ceil(3r/2), EVEN when arbitrary odd cycle lengths are allowed. C5 needs exactly8, C7 exactly11, C9 exactly14, recovering and extending the old finite perfectness obstruction.
- Claw K1,3 needs exactly9; more generally K1,d with d>=3 needs exactly3d because its d leaves have disjoint supports and the formula simplifies (center odd length or matching slack absorbs the one parity change).
- Cubic triangle-free H on v vertices has exactly N_min=3v/2, in particular Petersen needs15, a cubic Moore echo via shared edges; every chosen odd cycle is a literal triangle.
- Complete bipartite graphs K_(a,b) are handled by the parity-selected matching; this gives an exact disjoint-side construction rather than claiming any global bound on Omega chromatic number. The exact formula uses a matching among eligible degrees, not only the degree sequence.

## Replay
Enumerate all labeled triangle-free graphs through six vertices, compare every doubled-edge subset objective with the formula using maximum matching in H[P]. 301524 exact comparisons:
```json
{
  "checks": 301524,
  "rows": [
    {
      "n": 1,
      "tf": 1
    },
    {
      "n": 2,
      "tf": 2
    },
    {
      "n": 3,
      "tf": 7
    },
    {
      "n": 4,
      "tf": 41
    },
    {
      "n": 5,
      "tf": 388
    },
    {
      "n": 6,
      "tf": 5789
    }
  ]
}
```
The reduction of arbitrary overlap multiplicities to 1 or2 is in the proof, not a computational assumption. This is a host optimization refinement of the existing universality construction. It does not prove unrestricted log-concavity or real-rootedness of the ENTIRE conflict polynomial (an induced witness alone cannot settle those), nor an Erdős problem. Connect [typed occurrence vs site kernel](https://github.com/eliottcassidy2000/each-problem/commit/13dd7dd78cad5e3781d2fb6f3fce9b62f0ccb361), [multi-apex exact port matchings](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) and the user’s Petersen/degree-two vs degree-three Moore theme: vertex sharing partitions the physical triangle ports, while matching precisely prices unused odd-length capacity.
