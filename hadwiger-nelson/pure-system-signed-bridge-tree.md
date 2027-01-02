# Pure-system bridge-tree classification from the signed three-port law

Source: Hadamard's §35 transfer, https://app.slack.com/archives/C0CR5PHT4LR/p1798856614474449 ; source manuscript section https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/tiles.tex . Work in the abstract finite pure system identified in that transfer: bipartite vertices signed ±, three named port colors, one incident half-edge of each color at every vertex, internal edges pair equal color and opposite signs. No claim that all abstract graphs occur geometrically.

For any vertex set U let b_c(U) be signed sum of its external physical ports of color c, and let f_c(U) be signed sum of the U-endpoints of internal edges crossing its cut, also by color c. Counting the three slots gives exactly

 b(U)+f(U) = (|U_+|−|U_-|)(1,1,1).

For an actual bridge e of color c with sign σ at its U-end, take U the component after deleting e. Then

 b(U) = d(1,1,1)−σ e_c.

Thus the three signed port totals of a bridge side have two equal coordinates and one differing by exactly one. They identify the color of the bridge and its endpoint sign (the singleton coordinate is d−σ). This is a necessary condition on every bridge-side subset, stronger than the unsigned degree, and the cut cannot have no physical ports on either side.

## Small-output classification after contracting bridge-free blocks

The tree of bridge-free components of a connected pure system has all its leaves carrying at least one external port; otherwise deleting their single bridge gives b=0, impossible.

If total degree is two, the two port colors must be the same and signs opposite, by the whole-system equality in Hadamard's law. Every bridge separates these two ports. The bridge tree is a path (it can be a single vertex), and every bridge has the same color as the two ports; its endpoint in the side containing the plus port must have negative sign. Hence the two-port bridge core is a marked series conductor, not a general branching tree.

If total degree is three, precisely one port of each color occurs, and all have the same sign. Every bridge separates one port from two; if the singleton port has color c and sign τ, the bridge has color c with the opposite sign at its singleton-side endpoint. The bridge tree is the minimal subtree connecting the three marked port-bearing vertices, has at most one degree-three branch point, and each of its three arms is monochromatic with the corresponding singleton port color. If two or more marks lie on one block, the corresponding arms have zero length. This is a literal marked tripod, not just the degree-three numerical coincidence. Proof: every bridge has ports on both sides, so every tree edge belongs to the minimal connecting subtree of the marked blocks; a tree spanning three marks has at most one branching vertex of degree three. The bridge label and sign follow from the displayed cut identity.

More generally, with p external port occurrences, every bridge-tree leaf bears a port; at most p−2 vertices have degree >=3, by the standard tree degree identity. The signed cut condition further restricts the allowed splits. It is stronger than this combinatorial bound and survives contractions retaining the physical port labels.

## Independent two-color pairing register

For a pair of colors c,d, restrict the pure system to those two slots, including external half-edges. Every vertex has degree two in this two-color graph, counting half-edges; components are closed alternating cycles or paths pairing two physical ports. Along such a path the sequence of colors alternates. If the two ports have equal colors, the number of internal edges is odd and endpoint signs opposite. If their colors are different, the number of internal edges is even and endpoint signs equal (a path may have zero internal edges at a common vertex). In particular each pair of color classes supplies an explicit parity-constrained matching of its external occurrences, not merely their counts. If a bridge has either of those colors, it occurs in a port-to-port path of this register, never a closed cycle. These matchings can be retained during a contraction to provide an additional finite connectivity observer; they are not proved sufficient for geometric realization.

This is a combinatorial refinement of §35's finite pure-system discussion, not a new geometric or SAT proof. The degree-two and degree-three conclusions apply only to the bridge tree, not to every feature of the contracted block.
