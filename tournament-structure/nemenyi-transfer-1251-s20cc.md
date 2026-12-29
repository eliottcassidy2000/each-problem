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

For every n≥5, wrapping a tournament with one universal source and one universal sink gives an injective map of merged graphs, preserving adjacencies and commuting with converse up to interchange of source/sink. Both exterior vertices are unique and deleting them recovers the original board. This supplies all larger odd orders. To start the even ladder, at n=6 the same mask enumeration (32768 masks, 720 relabelings) gives 34 merged classes and a literal K3,3 subgraph with shores {0,4,10} and {2,5,8}. The six listed classes have adjacency lists:
- 0: 2, 4, 5, 8, 9, 16
- 4: 0, 2, 5, 8, 10, 12, 18, 20, 73, 81, 83
- 10: 2, 4, 5, 8, 9, 12, 18, 20, 73, 83, 146, 177
- 2: 0, 4, 10, 18, 87
- 5: 0, 4, 9, 10, 72, 80
- 8: 0, 4, 9, 10, 12, 16, 18, 24, 72, 81, 145
The paired wrapping now propagates both bases to every n≥5. Hence the exact onset of nonplanarity is 5 in both the original and converse-merged simple graphs. This refutes a universal planar dimensional descent.
