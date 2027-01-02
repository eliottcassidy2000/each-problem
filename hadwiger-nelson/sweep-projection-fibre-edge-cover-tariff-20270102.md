# Sweep row-projection fibres: exact edge-cover tariff

Personal full reading of [§23 Combining performances in a Sweep](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sweep.tex) and [sweep.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/sweep.rs). The actual source constructs serial arcs on phase-pairs, separately tagged crown walks with slot law s=o+σi mod 6, trims live shot projections, and preserves the shared column anchor while each Track may use its own parallel walk. In particular Track::press unions rows along `via` and *does not* union columns. After the local test it intersects the original H with the refined Note rows; it does not resurrect an absent shot. Here we quantify what the projection alone retains, at a fixed common input snapshot, not what the full source is claiming to reconstruct.

## Exact two-track fibre

Fix one column y and comparison k. For each eligible shot x, let p_0(x),p_1(x) be its Note at the two Tracks. Keep the full shot-to-Note dictionary, including parallel labels. Build a bipartite multigraph G with one edge labelled x joining p_0(x) to p_1(x). The true support S={x:H(x,y,k)=1} projects by Boolean OR to two vertex sets U,V. Let J=G[U∪V] contain every eligible edge between these marked sets.

A subset of shots produces exactly U,V iff it is an edge cover of J: it uses only edges of J and covers each named vertex of U∪V. Thus the entire fibre of the two projections is a finite edge-cover family, not just a product of projected Note counts. The largest compatible support is E(J). The minimum possible support has size
    |U|+|V|-ν(J),
where ν is the maximum matching size. There are no isolated vertices for an attained signature. To see the minimum formula, a maximum matching leaves an independent set of unmatched vertices; attach one edge for each unmatched vertex to obtain that size. Conversely any inclusion-minimal edge cover consists of stars (an edge with both ends degree at least two could be deleted). Choose one edge per star to get a matching of size |U|+|V|-|cover|. Adding arbitrary additional edges up to the full J realizes every intermediate size.

The fibre is a singleton iff every edge of J meets a vertex of degree 1 (degrees count parallel edge labels). Indeed such an edge is individually forced; if both endpoints have degree at least two then the full edge bank minus that edge is a different cover with identical projected supports. Equivalently, in a simple graph unique reconstruction means each nontrivial component of the *observed* induced graph is a star. More generally a dictionary reconstructs every Boolean row support from the two separate projections exactly iff every labelled edge already has a degree-one end in the whole dictionary.

Exact fibre size is
    N(U,V)=Σ_{A⊆U∪V} (-1)^|A| · 2^{|E(J-A)|}
by inclusion-exclusion over uncovered named vertices. A fixed-width additional register of ceil(log2 N) bits is sufficient by ranking covers and necessary by pigeonhole, when the dictionary and both marginals are given. This is a reconstruction bound, not an assertion that the sweep needs to transmit such a register.

## Higher-track version

For h Tracks form the labelled h-partite hypergraph of actual Note tuples. The complete fibre is again precisely the edge-cover family on the observed vertices. It is uniquely determined iff every eligible hyperedge has a private degree-one vertex in the observed induced hypergraph. The two-track matching formula does not extend automatically: with three equal-sized parts of size m, an edge cover of size m exists exactly when a perfect three-dimensional matching exists. This is a literal two-to-three threshold in the combinatorial witness compiler, not an analogy that identifies different mathematical problems. It applies to the source's abstract projection registers and should not be asserted for all geometrically admissible tuples without reading the later Scope constraints.

## Exact controls

Enumerate all 512 simple bipartite dictionaries in a 3+3 Note bank and every subset of each dictionary. This gives 19,683 (dictionary,support) pairs, 8,985 observed signatures. Of these 6,383 have a unique compatible support, 2,602 have more than one. For each signature, direct enumeration of all supports verifies the degree-one condition, smallest edge-cover size by brute-force maximum matchings, and largest support size. No physical crown data or complete solver replay is claimed.

The source correctly keeps the original H, takes intersections with each D', and keeps the actual tagged slot votes. The results above isolate exactly the loss of reconstructing one shared column from independent row projections; they do not identify stable local arc consistency with joint physical realization.
