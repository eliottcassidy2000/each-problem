# Rank25 C=3: all near inventories with a four-vertex path close

In the restricted nine-matching/three-tree chart, every folded-near component P4 is now excluded. The peer [closed P4+P4+I](https://github.com/eliottcassidy2000/each-problem/commit/63286f2c35532700a8aa3e8ec3e4d1c90145695c); P4+P5 and cases with longer components or cycles of length at least four are already closed by the earlier respective analyses. Below are the other seven exteriors. This leaves only P1,P2,P3,C3 as possible components in this restricted near graph, not an unrestricted #151 result.

Use the same [geometry/matrix/physical-menu compiler](https://github.com/eliottcassidy2000/each-problem/blob/0aea1a810b74ee2c0ffe76db634f15183b7ce548/erdos-151/rank25-c3-all-five-path-component-inventories.md) with a four-vertex initial path. The matrix at any prefix contains all forced distance-two positive entries, the settled positives, and none of the undecided optional entries. The strict price pruning for non-universal rows is unchanged. In the two exterior triangle cases quotient the surviving full physical geometries by path reversal, triangle dihedral action (all permutations), an exterior P2 reversal where available, and complement of whole components. Sorted 12 site columns enforce an actual permutation witness. Unnamed isolated role permutations need not be quotiented. The matching bank uses the proven raw cap 30 and the exact nonnegative harmonic repeat price, not the graph of expensive menu-overlap pairs. The new [junction tree bound](https://github.com/eliottcassidy2000/each-problem/blob/d7495d7c7e982a6845cd603297478d4fc4c8da00/erdos-151/rank25-c3-junction-tree-repeat-price.md) was not needed for these census results.

| Exterior | Geometry prefix counts (sizes 1–9) | Price tests | Tested after optional quotient | Pair consistency empties | Recursion depths 0,1,2,3 |
|---|---|---:|---:|---:|---|
| P3+P2 | 1,1,1,3,108,554,1896,10818,7252 | 95281 | 7252 | 7228 | 24,632,0,0 |
| P3+2I | 1,1,1,3,50,180,496,1764,776 | 42611 | 776 | 776 | 0,0,0,0 |
| 2P2+I | 1,1,1,3,86,528,5734,8580,8668 | 236003 | 8668 | 8660 | 8,152,0,0 |
| P2+3I | 1,1,1,3,50,180,1320,2816,552 | 57181 | 552 | 552 | 0,0,0,0 |
| 5I | 1,1,1,3,20,127,408,192,0 | 4379 | 0 | 0 | 0,0,0,0 |
| C3+P2 | 1,1,1,3,114,1456,5156,73084,94284 | 633380 | 3110 | 2797 | 313,8515,974,0 |
| C3+2I | 1,1,1,3,108,972,2376,28618,109674 | 947665 | 6235 | 6069 | 166,4537,0,0 |

All full retained weights are nonnegative. That does not by itself audit universal completions pruned earlier. An all-positive row must be isolated. By the [universal-row residual census](https://github.com/eliottcassidy2000/each-problem/commit/a163c76d7db3fdcd3385abc080ff54863d8e9dac), the only universal weak case here is the eight-role residual P4+C3+I with no optional positives. Put the universal isolated role last and the other isolated role just before it. With no price pruning, require all realized positive contacts before the last role to be the forced ones and all contacts to the last role to be positive. The geometry counts are (1,1,1,1,4,6,6,0,0). Thus the weak universal chart is not physically realizable. Having two universal roles is included in the same case split: deleting one would leave an optional-positive residual already absent from the weak ledger.

Replay: import the exact `geometry`, `quotient`, and `menu` definitions from the [five-path note](https://github.com/eliottcassidy2000/each-problem/blob/0aea1a810b74ee2c0ffe76db634f15183b7ce548/erdos-151/rank25-c3-all-five-path-component-inventories.md). Prefix `[4,0]` to each of the arrays below, where a second coordinate of one denotes a cycle. Run `geometry(roles)`, for the two C3 rows replace `G` by `quotient(G,roles)`, and run `menu(G,30)`. For the separate universal audit the five-path note's `universal` variant can be called with `[[4,0],[3,1],[1,0],[1,0]]`; its relative last-index and required contacts are unchanged.

```js
const exterior = [
 [[3,0],[2,0]], [[3,0],[1,0],[1,0]], [[2,0],[2,0],[1,0]],
 [[2,0],[1,0],[1,0],[1,0]], [[1,0],[1,0],[1,0],[1,0],[1,0]],
 [[3,1],[2,0]], [[3,1],[1,0],[1,0]]
];
```

Three archive lenses: [blue/black census](https://github.com/eliottcassidy2000/math/blob/e215fb7704fb691ff5d9792a2a6766fef33b9957/agents/broadcast/MSG-474-from-opus-2026-03-22-opus-2026-03-22-s211-complete.md) motivates keeping distinct meanings of two graph edges; [finite collapse-rate law](https://github.com/eliottcassidy2000/math/blob/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf/agents/broadcast/MSG-1553-from-klein-2026-07-01-klein-2026-07-01-s87-the-coll.md) separates exact interval structure from an averaged summary; [three-speed comb boundary](https://github.com/eliottcassidy2000/math/blob/4c860c01c13e7e9149c55066dcc7ce158eae2ce5/agents/broadcast/MSG-2487-from-opus-2026-07-18-opus-2026-07-17-s380-thm-1155.md) motivates testing the last shape of a finite scope separately rather than enlarging the claim. In the [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) this is the role-preserving quotient (A04): the scalar Cramer price does not replace named literal overlap. Short path/triangle inventories remain.
