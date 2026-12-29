# S7054: the one-shore marked blue graph stays nonplanar at every odd order ≥7

[Archived source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_blue_A5_petersen_kuratowski_20261207): read README and replay.js in full; original replay passes. It distinguishes literal K₃,₃, the projected K₅, the Petersen disjointness graph, and the parity-respecting Desargues cover. In particular it proved no literal K₃,₃ among the four original order-seven configurations lifts on refining the ordered spine-endpoint pair on either shore. The following strengthens that observation in *both directions*.

## Precise graph and result

Order n is odd. A blue frame is a tournament with spine 0→1→…→n−1 and reversing anti-automorphism i↦n−1−i. Its opposite frame F(T) keeps all consecutive arcs and reverses all nonconsecutive arcs. The triangle count difference is 2d(0)−n, an odd integer. Thus even and odd triangle parity are invariant named shores of the class graph. Refine a shore by retaining the ordered spine endpoints, up to ordered-mark isomorphism. All graph counts below are simple undirected support, not literal frame multiplicities.

At n=7:
|Marks|Vertices|Edges|Components|Cycle rank|
|---|---:|---:|---:|---:|
|None|88|246|1|159|
|One shore, either|220|253|20|53|
|Both shores|352|256|96|0|

The both-marked graph is a **forest**, consisting of 32 size-two, 16 size-three, 32 size-four, and 16 size-seven trees. For one-shore marks, however, a genuine **one-subdivision of K₅** survives. There are also one-subdivisions of K₃,₃. Therefore one-shore marking does not restore planarity even though the literal K₃,₃ disappears. Both-marked forest is a finite result, *false* at order nine (below).

## Literal certificate and replay

Use the canonical IDs from the archive: sort by outdegree, minimize concatenated earlier-to-later arc bits over tied orders. The ordered-port key does the same with first and last pinned. Write B for the unmarked odd shore and A for the marked even shore. The five branch vertices are B17944, B26371, B22034, B83096, B85266. The ten distinct subdivision vertices and their two branch contacts are:

|B|B|A base/port|
|---|---|---|
|17944|26371|9736/673597|
|17944|22034|151761/1798351|
|83096|85266|28770/1463575|
|17944|83096|21089/684142|
|26371|22034|413834/1135733|
|26371|83096|85298/153235|
|26371|85266|84258/1238167|
|22034|83096|82088/1207387|
|22034|85266|9985/681775|
|17944|85266|188550/1466733|

The [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/4433c0f1f3f454e3278e29ac183fd289099bec22/tournament-metagraph/fermat-s7054-blue-port-replay.js) verifies all 20 incident edges from literal frames, five distinct branches and ten distinct intermediate vertices. For the opposite marking, a five-branch witness likewise exists; choose A413772, A17185, A188550, A413834, A157770 and corresponding B intermediates 85266/1131673, 82056/1207419, 22034/684110, 28738/1463607, 17944/1135701, 1126593/1798383, 131745/1776231, 26371/1274055, 196772/1655963, 85763/1466701 in lex order of pairs of the displayed branch list. These follow from the same exact maximum-matching test on the candidate intermediate neighbors.

Enumeration is exhaustive because reflection partitions nonconsecutive contacts into one- or two-element orbits; one bit per orbit chooses a blue frame, and complementing all bits identifies the two ends of a line. There are 256 blue lines at order seven. Canonical keys are complete because isomorphism preserves outdegrees; after sorting, test every permutation of equal-score sites with the endpoint marks fixed when required. Graph counts follow by DFS over the sets of canonical edges. A component with E=V−1 is a tree. Cycle rank is E−V+C. The component tally for one-shore marking is 5 isolated edges, 5 four-site trees, 4 eleven-site trees, 4 components (23,28), one (14,18), and one (40,63).

## All odd orders: the two-end padding injection

For an unmarked blue end U with frame s→…→e, add a new source a and sink b around the old frame a,s,…,e,b. The extended tournament P(U) is uniquely determined by the unmarked class, and is injective on such classes: delete its first source and last sink in the canonical SCC order. Reflection/converse still holds and triangle parity is unchanged. 

Take the other end V=F(U), with ordered marks (s,e). Complementing the expanded frame produces Q(V;s,e), whose old induced board is V, and where the new marked first vertex a has exactly one out-neighbor, old s; the new marked last vertex b has exactly one in-neighbor, old e. The arc b→a is forced. All other contacts to old vertices follow from these rules. Thus Q depends only on the old *marked* class, not on the choice of blue frame representing it. It is injective: delete the marked endpoints, recovering both old marks as their unique designated neighbors. Triangle parity follows from the odd-order flip law, so this maps the same two shores to the same parity shores. Every old edge maps to a blue edge of the larger graph; the injection of vertex classes is tested at order 7→9 on all 1,024 endpoint incidences for the two choices of marked shore. No assertion that this image is induced is needed.

Apply repeatedly to the literal one-subdivision above. **At every odd n≥7, refining the ordered endpoint pair on only one shore still leaves a nonplanar graph**, for either shore. The lower odd orders 3,5 are planar by the archive; the original 8 literal lines at n=5 are all distinct ordinary edges, so one-shore splitting cannot increase cycle rank, which is initially one. Every resulting component is a tree or unicyclic and hence planar. Here the theorem does not require the extended unmarked end to be strong; it is a source/sink padding, not the strong-independence wrapper.

## Both marks: the first cycle returns at nine

At n=3,5,7 the fully marked graphs are forests (at 3,5 respectively one and eight isolated edges). At n=9 the 32,768 literal lines yield 19,088 vertices, 32,688 simple edges, 800 components, 424 cyclic components, cycle rank 14,400. A literal four-cycle already occurs. Use these four A-side row-mask boards (bit j of row i means i→j), in the order shown; compute their F partners by flipping nonconsecutive arcs.

```
478,476,408,16,480,463,396,264,8
478,508,408,144,480,461,396,256,8
478,476,456,16,420,463,408,264,8
478,508,456,144,420,461,408,256,8
```
The first and third have identical ordered-port key A37748740/56427020991; second and fourth have A17192484866/56417632479. Their partners respectively have keys B371196424/51759842307, B306184712/51694830595, B306184712/51694830595, B371196424/51759842307. This produces the entire 2×2 square even after both marks. Run replay with --full to recompute the census. The forest claim has no unlimited-order extension; simultaneous marking at order nine might or might not restore *planarity*, which is a different question.

## Structural links
Gauss's [marked Cayley-tree equivalence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3fa751fc5876c6dc78abc21ff5084b18cecccc88) separates free port-marked symmetry from an unmarked count. Here the order-seven marks eliminate all cycles only on *both* shores, while one shore preserves a subdivision at all larger odd orders. 
Three archive lenses: [finite witness and kernel audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18121-L18131) separates a checked finite carrier from the unbounded implication; [Pell neighboring branch walls](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44817-L44827) keeps distinguished positions through a recurrence (here source/sink rather than an arithmetic recurrence); [primitive safe-deck route scheduler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70610-L70620) separates coarse fibers from refined route data. These are source-aware analogies, not claims about primitivity of the blue carrier, Moore 57 existence, Pollock or Chan–Pak.
