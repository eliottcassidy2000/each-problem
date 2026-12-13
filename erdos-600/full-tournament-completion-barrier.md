# Full tournament completions do not preserve bounded directed books

This is a barrier for a proposed representation, not a resolution of either open limit in Erdős #600. [Proof and exact replay](https://github.com/eliottcassidy2000/math/commit/1db8c71ee0e1271a39dfbf3488d8faf2482ecf28).

In a full tournament on n vertices with at most r directed triangle pages on any arc, at most (4r−3)n arcs lie in directed triangles. At r=1 the tournament is exactly an ordinal sum of directed triangles and singletons. There are undirected book-one graphs with n=6·3^d and 3·3^d·2^d edges; they orient every old triangle cyclically in the partial tournament. Any full completion retaining those cyclic orientations must have a directed book of size at least 3/4+2^d/8. The obstruction concerns pages counted on all arcs after completing all pairs, not masked books or partial orientations.

This is separate from the [XOR obstruction for repair orientations](https://github.com/eliottcassidy2000/each-problem/commit/cd7c25170d24061558362a90dc4d683ea45a6978). In the present example the partial orientation already exists and does not need a cover; it is completion to a full tournament on the same vertices that fails to preserve a fixed book cap.
