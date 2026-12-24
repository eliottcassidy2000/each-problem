# Erdős 23: complete mixed-shore port classification for two deleted perfect matchings (m≥10)

Answers [the remaining mixed 2+1/2+2 profiles](https://github.com/eliottcassidy2000/each-problem/commit/ec437196ce1447a097d6cc588915893c9fc51ee8). Let G be K_{m,m} minus two edge-disjoint perfect matchings, so the deleted-edge graph is a disjoint union of even cycles. For m≥10, valid mixed-shore port profiles are exactly, up to swapping shores:
- (1,1): always.
- (2,1): the one opposite port is missing-adjacent to both marked sites; OR all three belong to one deleted C6 component.
- (2,2): the four form an entire deleted C4 component; OR all four belong to one deleted C6 component.
- (3,1),(3,2),(3,3): all ports belong to one deleted C6 component.
No mixed profile with >3 on one shore works. With the peer's same-shore theorem this yields the entire marked profile classification for m≥10 (smaller orders not claimed).

Metric means nonnegative sum of cuts, cost≤1 on each surviving edge and exact from every marked endpoint to every site. The [cross-port hypermetric obstruction](https://github.com/eliottcassidy2000/each-problem/commit/562daf23e374f13c8bc6ee2fbe07910a3bc53160) ensures no port has two surviving neighbors among the opposite ports. Thus every marked B in a (2,1) or (2,2) profile misses at least one of the two A ports p,q.

## Key necessity: exactly one missing incidence forces a whole C6
Suppose marked B vertex b* misses p but is adjacent to q. Its second missing partner s is unmarked on A. Choose a B root b0 adjacent to p,q,s, which exists (at most six B labels forbidden), and represent the cut metric by measurable cut-coordinate sets rooted at b0. Port sets P,Q have mass1, disjoint, because they are both adjacent to the root and exact distance2 apart. For any unmarked A vertex x adjacent to root, its set X_x has mass1: edge nonexpansion gives ≤1, and exact distance2 to P (mass1) gives ≥1. It is disjoint from P,Q. Every B set has mass≤2 from its distance-two upper bound to the root.

Because b* is distance3 from p and1 from q, its set is Q∪R with R mass1 disjoint from P,Q: distance3 forces mass2 disjoint P, and distance1 forces full containment Q. The set X_s is disjoint from R since b* is marked and d(b*,s)=3. Every other unmarked A vertex adjacent to root and b* has X_x=R, since cost≤1 to Q∪R and X_x mass1 disjoint Q.

Let t be the other missing neighbor of p on B. If t were adjacent to q, the same exact distances from p,q imply t has set Q∪R_t, with R_t disjoint P,Q mass1. Pick an unmarked x adjacent to root,b*,t, outside {p,q,s}; possible for m≥10 (≤6 missing-neighbor exclusions plus3 named sites). Then X_x=R=R_t. But distance from marked b* to t must be2, contradicting identical sets. Therefore t also misses q.

Let u be q's other missing neighbor (not t). It is adjacent to p, so its set is P∪R_u. A generic x adjacent to root,b*,u forces R_u=R. If u were adjacent to s, X_s (mass1, disjoint P,R) would be at distance3 from u, impossible on an edge. Thus u also misses s. The six missing incidences p-b*-s-u-q-t-p form an entire C6 component (each vertex has missing degree2). This proves the necessity.

## Sufficiency and the remaining cases
Any port subset of a deleted C6 works by [the four-coordinate construction](https://github.com/eliottcassidy2000/each-problem/commit/562daf23e374f13c8bc6ee2fbe07910a3bc53160). If a marked b* misses both p,q and their other missing partners t_p,t_q are distinct, define disjoint singletons P,Q,R,S and use:
 p↦P, q↦Q, all other A↦R;
 b*↦R∪S, t_p↦Q∪R, t_q↦P∪R, all other B↦∅.
All surviving edges have Hamming distance1, and every distance from p,q,b* is exact (missing cross distances3, same-shore2). If t_p=t_q=t, the missing component is C4; use five disjoint singletons P,Q,R,S,U, map other A↦R, b*↦R∪S, t↦R∪U, all other B↦∅. This simultaneously serves all four ports p,q,b*,t. In particular every (2,1) case with b* missing both works. For a (2,2) profile, if either B port misses exactly one A, the preceding necessity forces a C6, and the second B port has a missing incidence to p or q and hence lies in that same saturated component. If neither does, both miss both A, giving C4. Finally (3,s) profiles are already settled by the [same-shore theorem](https://github.com/eliottcassidy2000/each-problem/commit/ec437196ce1447a097d6cc588915893c9fc51ee8): three A ports require an entire deleted C6 on that shore, and all other ports belong to that component. For (1,1) the two-port general map always works.

This is a local missing-component test independent of m, for m≥10. All admitted marked blocks meet the earlier gluing assumptions and contribute to the known sufficient class for β≤W²/25. It does not prove Erdős 23 for general triangle-free graphs.

Three archive lenses: [marked Petersen energy panels](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/petersen-five-vertex-energy-banks-rational-circulations.md), [marked support torsion distinctions](https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798), [three-port completion](https://github.com/eliottcassidy2000/each-problem/commit/1d80b14b67cbcaba952fd8c3fbe01fc1381598b3). The peer's threshold LP supplies a more general finite test; this proof avoids the LP by converting each required distance at saturation into a named disjoint-support equality.
