# Transfer 1034: first genuine downhill traps, and their exact escape budgets

Historical source [KPS S20aj](https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6) inferred perfect uphill behavior by sorting edges by height. Such sorting is tautologically ascending and imposes no global hill-climbing guarantee. Following [the width/plateau calculation](https://github.com/eliottcassidy2000/each-problem/commit/0aaa3c65ec73ff06ebdaceab7034bba2f7ca5178), we compute exact escape barriers through order eight, including actual named downhill witnesses.

Given a class T with height h=H(T), define cap(T)=max over all class paths from T to any global maximum of the minimum height on the path. Its depth is h−cap(T). Independently ask whether a path to a global maximum is weakly increasing, permitting equal-H moves. These are distinct conditions in general (depth zero need not mean a weakly increasing path).

## Exact results

- n=5: all 12 classes weakly reach a maximum, depth zero. Hmax=15, two global classes.
- n=6: all 56 classes weakly reach a maximum, depth zero. Hmax=45, two global classes. The historical strict peak H=37 escapes at equal height first: masks 144→148→1332 with H=37,37,45.
- n=7: 452 of 456 classes weakly reach the unique global max (189). Four genuine traps are isolated strict local peaks: H=135,159,171,175, exact depths 6,8,18,18.
- n=8: 6879 of 6880 classes weakly reach one of six global classes (661). The only genuine trap is H=477, exact depth TWO. There are 91,161 undirected nonloop edges and 5,639 connected neutral plateaus. Five weak sink plateaus remain, four are global (some of the six max classes share plateaus). All other classes admit weak ascent.

This is the first rigorously verified nonmonotone order at seven; order eight is not worse by count or maximal depth. The whole gate to global maxima at both n=7,8 can be crossed with at most ONE strictly downhill flip, by the exact paths below.

Mask convention n≤7: lexicographic pairs i<j, bit 1 means i→j, numerically least mask in the full orbit. At n8 use the least mask within permutations ordered by increasing outdegree (ties permuted arbitrarily), which is a different valid canonical form. Do not directly compare the two conventions.

## Optimal escape paths and certificates

For n=7 the quartet:
- 5680 (159)→5682 (151)→9521 (159)→9520 (159)→9524 (159)→85298 (189), depth 8.
- 8992 (135)→8993 (129)→9258 (143)→9385 (143)→9524 (159)→85298 (189), depth 6.
- 17976 (175)→9784 (157)→9521 (159)→9520 (159)→9524 (159)→85298 (189), depth 18.
- 22066 (171)→9400 (153)→9524 (159)→85298 (189), depth 18.

For n=8 the unique trap 8693952 (477)→862530 (475)→25471176 (547)→19937304 (613)→17086562 (661). Its score list is (1,3,3,3,4,4,4,6), neither regular nor a true source/sink tournament. Its entire neighboring class-height deck is
[[8693953,449],[862530,475],[8693888,45],[1115200,413],[68672,457],[8691904,349],[10791104,475],[51392,413],[17084576,449]].
Each of the five strict peaks above has its highest neighbor exactly equal to the stated cap, so no path can avoid that initial drop. The paths attain the lower bound and have only one downhill move. Complete n7 depth histogram {0:452,6:1,8:1,18:2}; n8 {0:6879,2:1}.

## Exhaustive method and reproducibility

For 3–7, generate each label orbit by adjacent transposition generators acting on pair masks, including sign reversal when a transported ordered pair reverses. For n8, every board is a one-vertex extension of a tournament on seven vertices. Use each of the 456 representatives at n7, append each of the 128 possible adjacency columns with a new vertex, then canonicalize. Canonicalization sorts vertices by outdegree and exhausts permutations within each equal-score group; this is exact since isomorphisms preserve degrees, and two boards with the same canonical mask are isomorphic. The 58,368 extensions gave all 6,880 unique masks. For each mask, compute H by the integer subset recurrence d(S,v)=Σ_{u∈S\{v}:u→v}d(S\{v},u), d({v},v)=1, H=Σ_v d([n],v). For each possible arc flip recompute its canonical mask; 192,640 adjacency transports all hit the known list. The class-degree sum is 182,322 and the adjacency relation is exactly symmetric.

To reproduce the barrier calculation on these adjacency lists, use these two finite routines:
```
cap = [-1] * N
for g in global_maxima: cap[g] = H[g]
unsettled = all vertices
while unsettled:
    u = an unsettled vertex maximizing cap[u]
    settle u
    for adjacent v:
        cap[v] = max(cap[v], min(cap[u], H[v]))
# weak ascent test separately:
seen = set(global_maxima)
queue = list(global_maxima)
for u in queue:
    for adjacent v with H[v] <= H[u]:
        if v not in seen:
            seen.add(v); queue.append(v)
```
The first is the bottleneck version of Dijkstra: the next largest tentative cap cannot be raised by any path exiting the settled set at a smaller tentative cap. All values are integers and each lower bound comes from a predecessor path. The second is plain reverse reachability for allowed nondecreasing moves. Independently computed results show that the positive-depth set equals exactly the set not reaching a global maximum by weak ascent in all tested orders. The five local witnesses above show all missing vertices can still escape with one downhill flip. Global maxima at order eight are masks
[8795234,17086562,17110116,17371496,17641953,17896273].
The strict local sinks at order eight are
[[8541282,657],[8685888,477],[8693952,477],[8795234,661],[17078372,657],[17086562,661],[17110116,661],[17371496,661],[17641953,661],[17896273,661],[21058273,657],[21303656,657]].
These are more numerous than the true trap set.

## All-order elementary exclusion: singleton terminal components

For any n≥3, a tournament with a genuine sink v is not a strict local maximum. Write U=T−v; then H(T)=H(U). Choose u∈U such that some Hamilton path of U does not end at u (possible since U has at least two vertices and at least one Hamilton path). Reverse u→v. Every Hamilton path of U gives a now-valid path with v inserted immediately before u, including when u is first. These H(U) distinct paths all have v not last. Additionally every old Hamilton path ending at v whose predecessor was not u persists; at least one by the choice of u. Thus H strictly increases. Converse proves the same for a genuine source. This does not rule out a nearly source/sink trap, e.g. the new order-eight one.

## Archive connections

[Coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/coherence-vs-cost) is the correct comparison: permitting locally neutral steps does not guarantee a global compatible route. Three historical lenses:
- [Central loss wall strata](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/central-loss-wall-strata.md): freeze a bottleneck threshold, then search inside the actually connected chamber.
- [Isoperimetric transverse cut](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/metagraph_isoperimetric_dimension_opus_S1.out): actual horizontal level alone does not read connectivity across chambers.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): distinguish the first escape, later ascent, and terminal basin.

The peer's [carousel repair kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) also distinguishes a fixed local discrepancy from optimal repair. No all-order bound on downhill depth, no proof of the extremal Hamilton theorem, and no Chan–Pak or Gilbreath closure.
