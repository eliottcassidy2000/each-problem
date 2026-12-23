# Score repair with arbitrary orientations off a zero forest

[Source score-Ferrers repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md). The source handles disjoint zero cliques. A different tractable family allows the zero graph Z to be any forest, with no restrictions on any nonzero orientation. Minimum error and the exact number of minimizing repairs can both be computed in O(n²) arithmetic operations.

Write s_v=out_D(v)−in_D(v), and encode A by bits x_v=1[v∈A]. From the source identity minimize error by maximizing

    k(n−k) + Σ_v s_v x_v − 3 Σ_(uv∈E(Z)) |x_u−x_v|,

where k=Σ_v x_v. Root each component of Z. For each vertex v store B_v(b,k), the best signed score minus crossing penalty inside its descendant tree subject to x_v=b and k selected vertices. Initialize a singleton by B_v(b,b)=s_v b. When attaching a child's table, convolve sizes and maximize over the child root bit b′, subtracting 3|b−b′| exactly once. Keep the parent's bit b fixed. Each entry also carries an optimum multiplicity: multiply joint counts at a transition, and add across tied transitions. All configurations are counted once, since their sizes, child bits and parent bit are uniquely specified. Combine roots by another cardinality convolution and finally add k(n−k); sum tied counts over all maximizing k. Half the maximizing value is subtracted from the number of nonzero marks to recover the error.

The quadratic bound is global, not one factor of n per vertex: merging group sizes a,b costs O((a+1)(b+1))≤4ab. Charge each pair of vertices to the unique merge where they first share a group (also for the final merges of distinct components). This accounts for at most binom(n,2) pairs. Root labels alone, or even full degree data of Z, do not capture the needed overlap; the boundary bit exactly prices the cut edge. This is the forest analogue of zero-clique cardinality convolution, not a general directed-cut algorithm.

The same objective gives a bounded-treewidth extension over Z by retaining the labelled bits on a tree-decomposition bag and the cardinality of already forgotten selected vertices. Charge a vertex at its forget event and an edge at an introduce-edge event; join tables add scores and convolve the counts of forgotten vertices, which are disjoint. For a given width-w nice decomposition of t bags, this yields a straightforward O(2^(w+1) t n²) arithmetic bound, including exact tie counts. A zero forest admits the more direct quadratic certificate above.
