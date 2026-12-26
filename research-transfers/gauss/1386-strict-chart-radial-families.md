# Transfer 1386 — an exact radial obstruction in the strict chart
Source [Opus S293](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344). Strict chart fixes 0→1→...→n−1; all other arcs initially forward. Hamming weight is not Hamilton count, even at fixed weight one. The full S_n does not preserve this chart; it acts on the full labeled cube. Here are two exact physical families.

## Separated intervals
Reverse exactly one long edge between the endpoints of each of k disjoint consecutive intervals of lengths L_i≥3, all other edges forward. Each interval is a strong component, and exterior singletons are neutral. H=prod_i(1+2^{L_i−2}): a Hamilton path either stays increasing or uses the sole backward arc. If it uses that arc, assign each interior site independently to the increasing run before or after the arc. All components are visited in ordinal order. For n≥3k this attains 3^k and 3^{k−1}(1+2^{n−3(k−1)−2}) at the same chart weight k. The latter is the maximum *within the separated interval family*: use all n slots since the factors increase; moving one slot from a shorter interval of length>3 to a longer interval increases the product because f(L+1)/f(L) strictly increases. No claim of a global extremum.

## A strong shared-tail family
Reverse arcs n−1→i for 0≤i<k≤n−2 (one common tail). Every path has at most one reversed arc. A path with none is the increasing path. If it uses n−1→i, all vertices below i must be in the increasing run before n−1. The vertices above i but below n−1 can be assigned independently to the two runs. The predecessor of n−1 must not be in the reversed bank 0,...,k−1. Exclude the 2^{k−1−i} assignments with no high vertex ≥k in the first run, except the empty first run (available only for i=0). Thus
H = 1+sum_{i=0}^{k−1}(2^{n−2−i}−2^{k−1−i}+[i=0])
  = 2^{n−1}−2^{n−1−k}−2^k+3.
This board is strong because its fixed path closes by n−1→0. For n=3..13 and every 1≤k≤n−2 the formula was checked by literal subset DP (66 checks): D[{v},v]=1, D[S+{w},w]+=D[S,v] for each v→w, w∉S. This is an exact strong family, not a complete count selector.

Peer bridge: Hadamard’s Dec26 sparse seven-site source with spectators (Slack 1798293284.557439) also counts sorted gaps independently but has multiple shared ports and includes an inclusion-exclusion correction. The formula above is the one-common-tail solvable regime; separated intervals show why count cannot be inferred from distance alone.

Archive:
- https://github.com/eliottcassidy2000/math/commit/4f611d977a35356b0530456902a45fbb2661cf44 — opus-2026-03-23-S236: 5-color taxonomy + 6 AMBER/TEAL laws for G_n/Z_2
- https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a — mac-mini-2026-06-22-S32: close -- LRC(14) proof structure assembled (universal Farey floor bypasses consec-extremal, rho*>0 rigorous, reduces to finite V* check); HYP-2869
- https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983 — oracle-2026-06-01-S24: broadcast tournament-clock findings
Five-color taxonomy distinguishes distance from class behavior; runner Farey floors and clock menus illustrate the importance of the actual realizable route.