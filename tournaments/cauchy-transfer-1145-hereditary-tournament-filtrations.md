# Which tournament properties really define hereditary deletion subcomplexes? — transfer 1145

Source opus:2026-03-22:S180, math commit 9bf3844ee6284c85688c9ee119dbdd09e8c3b79c. The proposed f-vector catalogue includes regular, self-converse, fixed-score and large-H families, which are not hereditary under deleting individual vertices. In fact several of their deletion-closed hulls are the entire universal ordered tournament complex.

## Cofinal induced embeddings
Every finite tournament T on n vertices embeds as an induced subtournament of:
1. A regular tournament of order 2n+1. Use two copies x_i,y_i of T with identical internal directions. For i≠j put x_i→y_j iff j→i in T, and x_i→y_i for all i. Add a new vertex z with z→all x_i and all y_i→z. If d_i is the old outdegree, x_i has d_i+(n−d_i)+0=n wins; y_i has d_i+(n−1−d_i)+1=n wins; z also has n. Any restriction preserving all x_i recovers T.
2. A self-converse tournament of order 2n: the ordinal sum T⊕T^op (all cross arcs from first to second). Swapping corresponding labels on the two shores reverses every arc.
3. A strongly connected tournament T→x→y→T by adding two vertices. Every old vertex now has a directed path to every other through the return.
4. A tournament of H at least any prescribed integer h: form T⊕C₃⊕…⊕C₃ with as many cyclic triangle factors as needed. Hamilton paths concatenate uniquely across the ordered blocks and each cyclic triangle has three choices, so the count is H(T)·3^r.

Therefore the smallest deletion-closed ordered family containing any one of these entire classes is the full universal complex. This statement is about hereditary closure, not a claim the original restricted families themselves are simplicial. A fixed size or exact score condition likewise cannot be used as a semi-simplicial structure without specifying a compatible family at other sizes.

## Acyclic valid filtration and criterion for source/sink coning
Let P be any hereditary isomorphism-invariant property of tournaments (allowing the empty object), and let F be its set of minimal forbidden induced tournaments. Then P is closed under adjoining a new true source iff no member of F has a true source. Proof: if a minimal forbidden member has a source, deletion of that source leaves an allowed board whose source extension is forbidden. Conversely if a source extension of an allowed board is forbidden, it contains a minimal forbidden induced member; that member must contain the new source and hence itself has a source. The analogous statement holds for true sinks. Thus coning on either side is exactly controlled by the corresponding forbidden endpoint. If both restrictions hold, every nonempty minimal forbidden member lacks both a source and a sink (not necessarily strongly connected).

Examples:
- Transitive tournaments are hereditary and source/sink closed.
- The class H≤h for fixed h≥1 is hereditary: any Hamilton path of an induced board can be extended to a Hamilton path through one additional vertex while retaining its old linear order. Insert before the first vertex if possible; otherwise after the last if possible; otherwise some consecutive old pair straddles the change of orientation to the new vertex and admits an insertion. A deterministic choice gives an injection by deletion, and iteration proves H is nondecreasing under induced extension. A true source or sink must be at the corresponding endpoint of every Hamilton path, preserving H exactly.
- The class with ≤c directed triangles for fixed c≥0 is hereditary and source/sink closed because a universal endpoint creates no directed triangles.

For each such source-closed hereditary P the contraction h of transfer 1143 restricts to its ordered complex: add a true source at position zero. Its geometric realization is therefore contractible, and its oriented isomorphism-class chain quotient is integrally acyclic (apart from the standard unreduced H₀). The entire filtration by upper bounds H≤h or c₃≤c has trivial reduced persistent homology globally. The individual truncated top homology can still be nonzero. These are universal classes indexed by ordered tournaments, not the allowed-path complex of a single fixed tournament; they cannot establish or refute the local GLMY good-vertex conjecture.

If an actual fixed finite tournament is considered, attaching a universal endpoint changes the host; the global coning proof does not silently apply to that fixed graph. This is the key restriction when turning an archived table of numbers into a genuine deletion-complex invariant.
