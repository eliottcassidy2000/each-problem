# S71 — the top two distinct-path Ω layers have exact combinatorial rank

Actual [S71 receipt](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) and the complete [P7](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/eigenspace_betti_p7.py), [P11](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/eigenspace_betti_p11.py) and [rank shift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/eigenspace_rank_shift.py) scripts read. Unlike S70's projected distance-two face map, these enumerate distinct directed paths and use the legitimate kernel of forbidden-face constraints. This is the distinct-path complex, not unrestricted regular GLMY (which can have nonconsecutive repeats).

## Top-degree rule

For a tournament T on n vertices, A_d is the free module on distinct directed paths with d edges, and Ω_d is the kernel of the map C to forbidden faces of the full alternating boundary. Every illegal face of a directed path comes from deleting an interior vertex whose predecessor does not beat its successor. The resulting tuple has exactly one missing forward edge, so the insertion position restoring a directed path is uniquely determined. At d=n-1 such a forbidden face uses n-1 vertices, leaving precisely one possible deleted vertex. Its constraint is ±x_P=0, i.e., pins that column. Therefore Ω_(n-1) has the literal basis of Hamilton paths satisfying **all** distance-two forward tests. This works over every field or the integers and needs no rank computation.

## Next-to-top constraint graph

At d=n-2 a path P uses n-1 vertices. Append the missing vertex to P's ordered tuple and use the sign of that permutation of all n labels. For each forbidden face, two vertices are missing in its tuple, and each can be inserted only at the unique failed adjacency. Thus at most two columns can meet a constraint row, and if both do, they occur with the same deletion sign (same insertion position).

Construct a graph with one node per directed (n-2)-path, joining the two possible columns of each two-column row; pin a node for every one-column row. Adjacent nodes differ by swapping one used interior vertex with the appended missing vertex, so their appended-permutation signs are opposite. Multiplying columns by those signs turns the matrix, up to row signs, into a transpose oriented incidence matrix with some unit pin rows. The graph is bipartite in its original plus-sign form. Hence the integral kernel has one basis vector per unpinned connected component (all coefficients ±1 in that component), and every pinned component is zero. A spanning forest, plus one pin in each pinned component, gives a unimodular nonzero maximal rank minor, so every nonzero Smith invariant is 1. Equivalently append a ground vertex for pin rows and use the standard grounded incidence elimination. The same dimension holds in every characteristic. No Gaussian elimination or numerical tolerance is required.

Rooted computation: the forbidden faces never delete an endpoint, so constraints preserve both endpoints. When a circulant is involved compute from root 0 and multiply by n. The exact rooted counts (number of directed paths, two-column edges, pinned nodes, graph components, pinned components, Ω dimension) are:
    n=3 interval  1      0      0     1    0    1
    n=5 interval  5      2      1     3    1    2
    n=7 Paley    45     18     27    27   21    6
    n=9 interval 629   434    522   210  163   47
    n=11 Paley 15745 10000 15070  5745 5565  180
For P11 the 180 unpinned components have sizes 1 (90), 2 (30), 3 (50), 4 (10). This independently recovers the source's Ω_9/p=180 with no rank arithmetic.

## Paley19 top count and affine congruence

Write Q for the quadratic residues and m=(p-1)/2. For the top count normalize the first edge to (0,1) by Q scaling. Use a subset DP with state (visited set, previous vertex, last vertex), extending only to an unvisited common out-neighbor of the previous two vertices. Multiply each layer count by m to recover the root-0 count. For P19, the total rooted count of distance-two-forward distinct paths at each length 0,...,18 is
    1,9,36,144,576,2142,7560,25002,75330,207873,519228,
    1143576,2202426,3640284,4984830,5459940,4488066,2450637,663894.
Only the top term is the asserted Ω dimension; lower terms are counts of individually admissible two-step paths, not the whole Ω kernel. Thus Ω_18(P19)=19*663894=12613986. At length 18 the normalized DP has only 136 distinct terminal states. Integer additions remained exactly representable. For P7, P11 top rooted counts are 3 and 30, matching the archive. This is a top-layer computation, not the entire P19 Betti profile.

There is an unconditional congruence for the source's Euler characteristic. For any circulant on prime p with S invariant under a nontrivial subgroup H≤F_p^×, Ω_d (d≥1) splits by first and last vertices, as noted above. Translation carries the first-vertex fibers equally; H acts freely on nonzero endpoint differences and carries the corresponding constraint kernels isomorphically. Consequently dim Ω_d/p is divisible by |H| for all d≥1, and the rooted Euler sum is 1 modulo |H|. The same conclusion holds integrally at the level of free ranks and over every field. For Paley, |H|=m. This explains an exact restriction on χ_per, not why it would equal 1.

The Paley affine symmetry is a **semidirect** product F_p⋊Q: a translation and a nonidentity multiplier do not commute. The first-endpoint Fourier phase changes under scaling, and a multiplier permutes character spaces rather than preserving a fixed nontrivial k individually. Over characteristic zero Galois alone identifies all nonzero k, not the zero one. The rank alternation in S71's own script follows conditionally from its stipulated acyclicity, not an independent proof of it. HYP-657 and full Paley Euler characteristic remain open here.

Three archive connections: [zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The peer single-counter Staff conservation is a related example of when full named constraints can be eliminated by exact local combinatorics. The present constraint graph is not a generic projected boundary approximation.
