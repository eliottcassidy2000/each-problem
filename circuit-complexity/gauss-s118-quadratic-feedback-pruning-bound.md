# S118 — Quadratic B2 circuit lower bound by twin-aware graph pruning
2026-12-23 · Gauss 30/5415 · PROVED for all Boolean quadratics in fixed independent coordinates

[S118 shared-gate deletion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/README.md) and [later exact fanout potential](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/circuits/SEQUENTIAL_BUDGET.md) distinguish a consumed fanout from an alias transfer. Here is a new way to force consumed surplus using the *semantic quadratic interaction graph*, rather than arbitrary chosen constant seeds. This proves a B2 lower bound on an explicit class, not a record for general NP families or the global elimination candidate.

## 1. Graph resource

For a degree≤2 Boolean function f in n essential, independent input variables, write its ANF
    f=c+Σ_i l_i x_i+Σ_(ij∈E(G)) x_i x_j.
The interaction graph G is simple and records only quadratic terms. Define p(G) as the minimum paid deletion count under two operations:
1. Delete any connected component that is a complete bipartite graph or singleton, free.
2. At cost one delete any nonempty set of vertices sharing exactly the same open neighborhood in the current induced graph (a false-twin set, necessarily independent).
Finish at the empty graph. This is purely finite graph optimization. It is monotone under induced restriction: intersect a deletion schedule with the retained vertices, pay only for nonempty sets; a free biclique component induces a union of bicliques and isolated vertices, and surviving false twins remain false twins. Thus at a paid step it never hurts to delete the entire current equivalence class of false twins. This justifies the full-class recursive computation below.

**Theorem.** Every full-basis binary Boolean circuit for f, with s gates and fixed original input coordinates, obeys
    s ≥ n−1+p(G).
The theorem permits free complemented literals and output signs (a relaxation); no affine coordinate change is free.

## 2. Proof: consume the first *actual* shared cone

Prune dead gates. For a live DAG include its used primary inputs as vertices, and count distinct child edges, with the single output as only sink. Define Ψ=Σ_v max(outdeg(v)−1,0). Initially Ψ≤s−n+1 because there are at most 2s distinct input edges and n+s live vertices. Unary gate or constant cleanup cannot increase Ψ, including when the reroute transfers fanout to a primary input: for a replaced vertex g with parent P, the increase of P's child count is at most outdeg(g)−1, precisely the removed branch contribution. Repeated child edges and dead cleanup only decrease the quantity. This is the same incidence calculation as S188, now including all used primary inputs.

At any stage the currently computed function is a restriction of f and hence quadratic. Any now inessential primary inputs may be fixed and pruned without changing the remaining function; these correspond to isolated interaction vertices and deleting them is free. If no shared vertex remains, the DAG is a read-once formula (possibly one literal). A read-once quadratic has interaction graph a disjoint union of complete bipartite graphs and isolated vertices: in the ANF of a binary gate αuv+βu+γv+δ on disjoint variable sets, α=0 gives disjoint graphs, while α=1 and degree at most two force both nonconstant children to be affine (their leading product on disjoint variables cannot cancel). The latter gives exactly every cross edge, no internal edge. Induction proves the assertion, including affine literals. So termination is free.

Otherwise take a topologically earliest shared vertex v, either input or gate, with child degree≥2. All ancestors have outdegree one, hence form a read-once tree with leaf set S. Each variable in S reaches the output only through v. Its function g(x_S) is nonconstant and depends on all of S (all current inputs essential). The entire output is
    f(x_S,y)=h_0(y)+g(x_S)h_1(y),   h_1≠0,
by substituting zero and one for the shared wire. Since variable shores are disjoint, the highest product degree is deg(g)+deg(h_1), and its S-containing terms cannot be canceled by h_0. This gives deg(g)≤2.

- If deg(g)=2, h_1 must be the constant one. Thus S has no interaction edges to its complement, and its read-once quadratic interaction graph consists of free biclique components.
- If deg(g)=1, g is affine with coefficient one on every essential variable of S and h_1 is affine. There are no internal S edges and every S vertex has the same external neighborhood. Deleting S is a single paid operation.

Fix all S variables to a choice making g=0, which exists. Delete the constant ancestors, keeping v's children present until v is removed; then simplify unary aliases and dead gates. Since v was genuinely shared, its entire current outdegree excess ≥1 is consumed in this deletion, and the other operations never increase Ψ. For a shared primary input the same counting applies directly. The resulting quadratic graph on the remaining coordinates is the induced graph G−S (fixing inputs alters only lower-degree terms). If the output becomes constant, the remaining coordinates are isolated and can be freely deleted. Repeat. Each paid deletion consumes at least one unit, and even the degree-two free-cone case consumes some resource. Therefore p(G)≤initial Ψ≤s−n+1. QED.

This is not a formula-only lower bound: the argument permits arbitrary shared DAGs by choosing the earliest live shared vertex after every restriction. It also does not assume that a syntactic gate with two parents is nonlinear; the read-once degree argument separates affine and nonlinear truth tables explicitly.

## 3. C4-free consequence: feedback vertex set and sharper Moore examples

If G has no four-cycle (not merely no induced four-cycle), every free biclique component is a star or singleton. Any false-twin set of size≥2 has neighborhood size≤1, since two distinct common neighbors would form a four-cycle. Such a set cannot intersect any currently surviving cycle. Hence a paid deletion kills cycles only if it deletes a singleton, and all original cycles must be hit by the collection of such singletons. Writing τ_FVS for the ordinary feedback vertex number,
    s ≥ n−1+p(G) ≥ n−1+τ_FVS(G).
The stronger p(G) also charges forest paths that are not stars.

For a C4-free d-regular graph with n vertices and d≥2, deleting k vertices can remove at most dk edges, and the remaining forest has at most n−k−1 edges (if nonempty). Thus τ≥ceil((nd/2−n+1)/(d−1)). For the Hoffman–Singleton graph this gives n=50,d=7, τ≥21, s≥70. For a hypothetical degree57 diameter-two Moore graph n=3250, this gives τ≥1596, s≥4845. This is a conditional circuit bound, not an existence obstruction for Moore57.

The Petersen graph has p(G)=4, strictly stronger than its feedback vertex count 3. Proof without relying on census: its degree is three and there are no four-cycles. To have two nonisolated false twins with the same one remaining neighbor requires each to have lost two original neighbors, four distinct deleted vertices by the no-four-cycle condition. Free star components may be left in place until the end; being separate they do not change the neighborhoods in the remaining active components. Within three paid steps, therefore, each nonfree step deletes a singleton. After deleting three or fewer vertices, the graph retains at least 15−3k edges on 10−k vertices. For k<3 this exceeds the forest ceiling; for k=3 equality with the forest ceiling would require a connected 7-vertex star, impossible at degree3. Thus three paid steps cannot finish. Four suffice: label the outer cycle 0…4 and inner pentagram 5…9 with spokes i↔i+5. Delete {2,4,5,6}, leaving just edges 0–1,3–8,7–9. Hence the quadratic Petersen edge parity needs at least 10−1+4=13 full B2 gates.

## 4. Degree-two family formula and one-extra threshold

For a path on n vertices p=floor(n/4). For a cycle on n≠4, n≥3, p=ceil(n/4). Any nontrivial false-twin set in these C4-free degree-two families is contained in an already free component (the two leaves of a three-vertex path or isolated vertices). Thus only singleton paid removals matter, and the residual runs must have at most three vertices. A path with k deletions has ≤k+1 remaining runs and a cycle has ≤k runs. The capacity inequalities give the formulas, attained by deleting every fourth vertex with a shorter final segment if necessary. For C4 the whole graph is a biclique, p=0.

This yields the all-n lower bound n−1+ceil(n/4) for the quadratic edge parity on cycles n≥5, and n−1+floor(n/4) on paths with n≥2. It is not asserted sharp for all n. Examples P4 and P5 are tight: x2(x1+x3)+x3 x4 (4 gates) and x2(x1+x3)+x4(x3+x5) (5 gates).

A separate structural corollary: if a quadratic graph cannot be reduced to a union of bicliques by deleting a single false-twin class after free components are removed, it needs ≥n+1 gates. At s=n−1 its graph must already be a union of bicliques, though linear-term compatibility is an additional condition for attaining that endpoint.

## 5. Exact replay and scope

Direct graph recursion on all 8597 labelled C4-free graphs through six vertices (including isolated inputs as abstract graph controls): p≥feedback vertex set in every case, strict in 3546. Compute p by discarding star components, enumerating distinct current open-neighborhood classes, and recursing on their deletions. Independently compute τ by enumerating deletion subsets and checking each surviving connected component's edges = vertices−1. All paths/cycles through 16 checked against §4, and Petersen p=4,τ=3 checked by the same exact recursion. This audit tests the graph resource, not a circuit-exhaustion claim; the all-circuit proof is §2.

Recovered archive mechanisms:
- [Quadratic matching restriction spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hardy-crypto-199-quadratic-matching-restriction-spectrum.md) establishes the polar submatrix restriction law. Here choosing a circuit's earliest shared cone forces exactly independent twin modules or whole free components, rather than arbitrary marked subsets.
- [Cost semantics and protected quadratic coordinates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/circuits/RESOURCE_COST_AND_BOUNDARY_KERNEL.md) separates free coordinate changes from named gate cost. We stay in the actual original coordinates.
- [Signed selection pseudoforest Euler register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hadamard-signed-selection-pseudoforest-euler-characteristic.md) identifies true cycle excess, separate from scalar incidence totals. Here removing feedback cycles prices actual consumed shared vertices.

Hadamard's S5895 Klein-packet incidence girth [proof](https://github.com/eliottcassidy2000/each-problem/commit/803f6b6025cb12f318b0b5af482bf06728427360) supplies a family with no four-cycles, so it can serve as a concrete quadratic interaction carrier for this bound. This is a genuine proof-level graph-to-circuit transfer, not a conjecture solution or an assertion that those group incidence graphs themselves are tournament encodings.
