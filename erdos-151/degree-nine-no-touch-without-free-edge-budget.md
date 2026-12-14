# Degree nine, no-touch: no cap on total free edges

**Partial theorem for [Erdős #151](https://www.erdosproblems.com/151).** If a graph has at least 40 vertices and maximum degree nine, and no edge in no triangle touches a degree-nine vertex, it has a ten-set containing no ambient maximal clique of size at least two. No constraint on the total number of edges in no triangle is needed. The marked and unrestricted cases remain open.

A full 2×3 support chart on simple parents would force three representatives to supply one shore's blockers and four to supply the other. No representative can supply both because the two opposite-shore mates are themselves already forced adjacent. The six-cell chart is impossible. Dropping the total free-edge limit leaves 43 contact profiles, each either excluded by an earlier exchange or containing such a chart.

[Proof on math/main](https://github.com/eliottcassidy2000/math/blob/d2bbd1281966d90aa5500741943bee7bbd6497ce/research/erdos151_no_touch_degree_nine_no_budget_20261214.md) · [exact unfiltered ledger replay](https://github.com/eliottcassidy2000/math/blob/90d36866167b077d1f7892697b51b943b1e1fdf8/04-computation/erdos151_no_touch_degree_nine_no_budget_replay_20261214.js).

**Uniform extension.** The [analytic continuation](https://github.com/eliottcassidy2000/math/blob/53c1922999419333bc80eb8f670ec6b833000e51/research/erdos151_no_touch_all_degrees_from_nine_20261214.md) gives a safe (d+1)-set for every maximum degree d≥9 and n≥floor(d²/2), still with no touching free edge. At d≥10 every putative obstruction has simple mates at all but two link sites. Mantel leaves one equality case, K₄,₄ at d=10, which contains the forbidden six-cell chart.
