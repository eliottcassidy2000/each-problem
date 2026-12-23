# Sparse cyclic-alignment tests: exact hitting-set reduction and laminar optimum

S72 [archive cyclic-alignment theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-cross-domain/THEOREM-CYCLIC-ALIGNMENT.md) says pairwise relative phase tests recover the full joint cyclic alignment iff the graph of tested pairs induces a connected graph on every nonempty prime-power layer of active coordinates. Arbitrary layer families are realizable. Its minimum-test optimization and complexity were left open. Here is an exact reduction and a tractable structural case.

## Theorem

Given explicitly specified prime layers (equivalently factored squarefree periods), finding a minimum-cardinality sufficient pair test bank is NP-hard; its decision version is NP-complete. In fact an arbitrary hitting-set instance reduces to it with an exact additive cost. This concerns deterministic exact phase identification by a fixed bank, not the complexity of other arithmetic proof problems.

### Hitting-set construction

Take a ground set U and nonempty subsets S_1,...,S_m⊆U. Add one special coordinate o. For each S_i choose an arbitrary spanning tree T_i on its vertices (empty when it is a singleton). Let E_0 be the union of the unordered tree edges.

Specify a layer of size two {u,v} for every uv in E_0. Connectivity of this layer forces that pair test. Specify additionally the layer {o} union S_i for each i. Every such large layer is internally connected on S_i by its mandatory tree, and requires at least one tested pair o--v with v in S_i to connect the special coordinate. No other extra edge can remove that requirement. Conversely adding o--v for all v in a hitting set makes every layer connected.

Therefore the optimal number of tests is EXACTLY

    |E_0| + tau(S_1,...,S_m),

where tau is the minimum hitting-set size. Each sufficient bank contains E_0, and its anchor neighbors meet every S_i; extraneous edges cannot improve the minimum. For two-element input subsets this reduces even from minimum vertex cover: the large layers have size three and the mandatory edges are the graph edges.

To realize the layers as actual squarefree integer periods, assign a distinct prime to every requested layer; take d_v to be the product of primes for layers containing v. Prime-power layers then coincide with the requested subsets, since every exponent is one. Distinct primes may be chosen by an elementary sieve to polynomial size in the number of layers (standard estimates for the nth prime suffice), and the factored input encoding is polynomial. The decision problem is in NP because a proposed bank is verified by ordinary connectivity on each supplied layer. The standard hitting-set or vertex-cover hardness therefore gives the assertion. For periods supplied un-factored, this proof states hardness, not a separate NP-membership claim requiring a factorization certificate.

## A sharp easy case: laminar layers

If all nonempty prime layers are laminar (any two disjoint or one contains the other), the exact optimum is

    sum_{S maximal layer} (|S|-1).

The maximal layers are disjoint, each needing at least |S|-1 internal edges to be connected. To attain the sum, organize each maximal layer as a rooted laminar inclusion tree by adding all singleton leaves. Recursively connect the immediate children by a spanning tree, using one chosen actual vertex from each child for each joining edge. Each layer is connected by the time its node is completed. No within-child cycle is introduced, so the result inside each maximal layer is a single tree, meeting the lower bound. Coordinates outside all nontrivial layers require no tests.

The construction is a physical sparse test bank, not a claim that arbitrary spanning trees of the maximal layer preserve all its sublayers; respecting child blocks is necessary.

The reduction exposes the archive's exact compatibility test as an ordinary combinatorial optimization, rather than a vague universality claim. It joins S56's affine hierarchy-cover/laminar distinction, S70's adaptive-versus-fixed named connector bank, and the earlier marked prime-layer CRT alignment. The structure is directly relevant to sparse coherence certificates in finite shtuka-like models, but neither this NP-hard subproblem nor the laminar solution proves polynomial hierarchy noncollapse or absolute shtuka existence.
