# Converse-merged flip graphs become nonplanar exactly at five

Source [S20cc](https://github.com/eliottcassidy2000/math/commit/5a198167823769c873d27c3e2614a80a13e42f43). The small complete merged graph at four is exceptional. At n≤4 the simple merged graph has at most four vertices, so is planar. At n=5 the ten merged classes, represented by minimum canonical masks across converse, are 0, 2, 4, 5, 8, 10, 12, 40, 41, 76. They have 21 simple edges, below the planar cardinality bound, but contain a K3,3 minor. Contract the existing edge 4–5. Then the three branch sets {8},{41},{4,5} are each adjacent to all of {10},{12},{40}. All branch sets are connected and disjoint. A certificate from actual mask enumeration:
- 0: 2, 4, 5, 8
- 2: 0, 4, 10
- 4: 0, 2, 5, 8, 10, 12, 41
- 5: 0, 4, 40
- 8: 0, 4, 10, 12, 40
- 10: 2, 4, 8, 12, 41
- 12: 4, 8, 10, 41, 76
- 40: 5, 8, 41
- 41: 4, 10, 12, 40, 76
- 76: 12, 41
Construct by canonicalizing all 1024 masks under 120 relabelings, then identifying each with its bitwise complementary class; for each original mask and every bit flip, connect different merged IDs. Thus the planar obstruction survives merging despite the absence of a literal K3,3 subgraph.

For every n≥5, wrapping a tournament with one universal source and one universal sink gives an injective map of merged graphs, preserving simple adjacencies and commuting with converse up to interchange of source/sink. This supplies all larger odd orders. For arbitrary extra order t (including one), use ordinal sum with a transitive t-block at the source; after merging, a complement may map the added sources into sinks. To keep injection without assuming original source/sink counts, first use only the seven branch-set representatives in the minor above. Those masks (4,5,8,10,12,40,41) include one nonstrong mask 5 (both universal endpoints), so a direct general same-side injection needs care. In fact for any fixed t≥0 the map T→A_t→T (A_t transitive at the source) is injective up to ordinary isomorphism; on merged classes choose T and its converse separately. The pair of padded source/sink designs is the natural map, but need not descend to one merged class. A safe even-order extension is a separate finite check at n=6 followed by paired wrapping; this note asserts only the exact first obstruction n=5 and persistence at odd orders, not an unproved all-even claim. It decisively refutes a universal planar dimensional descent.
