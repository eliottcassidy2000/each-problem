# April 4 S2: maximum degree for every odd-cycle packing order

Source [Opus April 4 S2](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797) asks for the even-order degree cancellation mechanism and higher coefficients in the OCF decomposition. Previous [top Hamilton support theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/bf3fa544e3dc0b7d1899cd2cbe7c3e1963e2013d) used paths, not cycle packing. Here give the full layer-by-layer sharp degree of the Boolean odd-cycle packing fugacity polynomial.

Fix transitive increasing orientation and adjacent spine, free Boolean reversal variables x_e. Let P_r(x) count unordered packs of r vertex-disjoint directed simple odd cycles, each of length at least3; P_0=1. Treat P_r as a multilinear Boolean polynomial. Every potential directed cycle indicator is a product of x factors on backward free arcs and (1−x) factors on forward free arcs, with fixed spine constraints; disjoint supports across cycles make the product multilinear.

For a given marked set E, coefficient [x_E]P_r is the signed count over all potential directed odd-cycle packs containing every edge E as a cycle adjacency, with every unmarked adjacency increasing. Weight is (−1) to the number of marked increasing edges. In any such term, if an odd cycle has all edges marked, reverse that cycle. Its unmarked-edge conditions remain valid, its marked support remains identical, and its coefficient sign reverses (odd length). Choose a fully marked cycle by a canonical rule depending only on its unordered support; this pairs all terms with any fully marked cycle. Thus all surviving terms have at least one unmarked arc per cycle. In particular E is a linear forest.

**Theorem.** For n>=4 and 1<=r<=floor(n/3),

    deg_x P_r = 2 floor((n-r)/2).

Put s=the largest integer <=n with s≡r mod2, so s=n or n−1. At this top degree the nonzero supports are exactly r disjoint free path components, each of odd vertex order at least3, covering s vertices, and any remaining vertex is unused. For each such support the coefficient is exactly ±1.

Proof: surviving pack uses s' vertices, s'≤n, s'≡r mod2; every cycle has an unmarked edge, hence |E|≤s'−r≤s−r. Equality forces s'=s and exactly one unmarked edge on each cycle. Removing that edge leaves one marked spanning path per odd cycle. Conversely if E consists of the stated paths, each must be traversed as one component of a distinct odd cycle; the sole unmarked edge closes it, and exactly one path orientation has an increasing closing arc. If n−s=1, adding the leftover to one odd component would give an even cycle (also not at equality). This gives one term with sign ±1 after the earlier cancellations.

Existence: for r≥2 take r groups consisting initially of (j,j+r,j+2r), j=0..r−1, and append the remaining s−3r labels to the first group (an even number). Every triple has nonadjacent labels. A group of odd size >=5 in increasing order of labels has a free spanning path by visiting even ranks then odd ranks: all jumps skip at least one label. The same construction covers r=1,s>=5; at n4 choose path 2–0–3, at n3 the sole marked tile is the exceptional degree-one P_1. For r>floor(n/3) the count is identically zero.

Thus the top layer support count is a sum over unordered partitions of s selected sites into odd blocks ≥3 of the product of their undirected free spanning-path counts; the [S1 inclusion-exclusion formula](https://github.com/eliottcassidy2000/each-problem/commit/3f7adf6f4a8936a80d4ee09d310095e05ad33213) gives each of these counts exactly.

Exact finite polynomial expansion of all allowed potential odd cycles and unordered disjoint packs at n3..7:
[{"n":3,"cycles":1,"deg":[{"r":1,"max":1,"top":{"1":1}}]},{"n":4,"cycles":4,"deg":[{"r":1,"max":2,"top":{"-1":2}}]},{"n":5,"cycles":20,"deg":[{"r":1,"max":4,"top":{"1":5,"-1":2}}]},{"n":6,"cycles":86,"deg":[{"r":1,"max":4,"top":{"1":44,"-1":18}},{"r":2,"max":4,"top":{"1":13,"-1":6}}]},{"n":7,"cycles":553,"deg":[{"r":1,"max":6,"top":{"1":125,"-1":198}},{"r":2,"max":4,"top":{"1":109,"-1":56}}]}]
All top coefficients were ±1, the predicted degree held, and these top histograms agree with the independent Hamilton coefficient evidence in the appropriate layers.

## Consequence for the OCF Hamilton identity

For H=Σ_r 2^r P_r (the archived OCF identity), the odd-n top degree comes only from r=1; for even n the degree n−2 may come from r=1 or r=2. The latter two supports are **disjoint**: one nontrivial odd path plus unused singleton versus two nontrivial odd paths covering all n. Hence the even-n top pattern does not require cross-layer cancellation between single cycles and cycle pairs; the fully marked odd-cycle reversal within each layer already gives the correct sharp upper degree. This recovers the path proof independently and reveals the entire hierarchy of degree cutoffs.

Three archive lenses: [cycle-support occurrence logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [even-block signed path transform](https://github.com/eliottcassidy2000/each-problem/commit/650377723e863095bf39df10da092f070f675cf1), [named disjoint-packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4). This is a theorem for free spine-fixed variables and odd simple cycle packs, not unrestricted tournament realization or arbitrary arc polynomials.
