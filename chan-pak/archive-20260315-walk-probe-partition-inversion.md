# The path probe requires injective maps; ordinary walks invert over partitions

Source: [S71y](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073). In the ordinary category of digraph maps, Hom(P_n,T) includes repeated vertices. For example the directed triangle permits a four-vertex path to go once around it and return to its start. Hamilton paths are injective homomorphisms from the directed path with n vertices to a tournament on n vertices.

There is an exact correction using the lattice of set partitions of the n positions. For a partition π identify the positions in each block, retaining the edges after identification. Its map count into a loopless target is zero if an identified edge creates a loop; opposite arcs likewise force zero for a tournament. For all other quotient constraints, count arbitrary homomorphisms. The map count equals the sum of injective quotient-map counts over partitions coarser than π, since every actual map has a unique equality partition. Möbius inversion from the discrete partition yields
`H(T)=Σ_π (∏_(B∈π)(−1)^(|B|−1)(|B|−1)!) · Hom(P_n/π,T).`
The product factor follows by separating blocks, with the one-block factor the signed count of cyclic orders. This gives a direct functorial correction, not a claim of fast computation. In terms of the squarefree endpoint transfer, killing x_v² preemptively deletes every nontrivial equality partition; the walk-probe inversion instead removes them after counting.

The separate implication from vanishing β₂ to asphericity in the archived summary is not valid without substantially stronger assumptions: even S³ has β₂=0 but is not aspherical. The path-complex problem must retain higher-dimensional information independently.
