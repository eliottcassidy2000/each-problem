# Transfer 686–688: the exact logarithmic Hamilton trim and the sparse-packing strong bound

The [trimmed-size kernel](https://github.com/eliottcassidy2000/each-problem/commit/f1614058fca01176f880fdc474f54a2de7b0447d) gives N≤2√H. A stronger known strong-component input yields an exact integer optimization across all component sizes. Separately, a sparse triangle packing yields a near-base-two bound on a strong board.

## Exact minimum for a given trimmed order

Let N count vertices in nonsingleton strong components. They have size at least three. All Hamilton paths follow the ordered list of strong components, so their count H is the product of component counts. By [Busch, Theorem 1 and the matching construction](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), the exact strong minima h_s start h₃=3, h₄=5, h₅=9 and satisfy h_(s+3)=5h_s for s≥3.

Therefore the minimum among all boards of trimmed order N is
```
N=0:                 1
N=5:                 9
N>=3, N≡0 (mod 3):   3^(N/3)
N>=4, N≡1 (mod 3):   5·3^((N−4)/3)
N>=8, N≡2 (mod 3):   25·3^((N−8)/3).
```
Trimmed orders 1,2 are impossible. To minimize the product at fixed order, first split any size ≥6 into sizes 3 and s−3, saving the strict factor 3/5. The remaining sizes are 3,4,5. Replace 4+5 by 3+3+3, 5+5 by 3+3+4, and three 4's by four 3's, in each case strictly saving weight. A lone 5 can only survive alone: replace 5+3 by 4+4, saving 27→25. Thus the residue classes require zero, one, or two 4's alongside triangles, except the isolated size-five case. The claimed minima are attained by ordered joins of minimum components.

In particular N≤3 log₃H, with equality exactly for ordered joins of triangles after deleting singletons (including the empty trim). An inclusion-minimal board with H>M, M≥1, cannot have singleton strong components. If some component has s≥4, delete one vertex leaving that component strong (a directed cycle through s−1 vertices suffices, by the standard pancyclic theorem for strong tournaments). This loses one trimmed vertex; otherwise delete one vertex of a triangle, losing three trimmed vertices. Thus n≤floor(3 log₃M)+3, sharp for M=3^(d−1) by an ordered join of d triangles. This gives a direct FPT threshold check in log M: compute and trim SCCs, accept H>M immediately if the trim exceeds the exact minimum-size fence, and otherwise use the usual subset DP truncated at M+1. No search for a feedback set is required for that algorithm.

## Sparse-packing strong bound

Let T itself be strong of order n, and let A be a feedback vertex set of size τ≥1; its complement is transitive. Take a spanning directed cycle of T. Keep all vertices of A and the first and last outside vertices in each run of T−A along the cycle. There are at most τ runs, so at most 3τ kept vertices. Inside a run the vertices appear in increasing transitive order; any subset of its interior can be omitted while keeping a directed cycle. Among the at least n−3τ optional vertices, exactly half the subsets give an odd cycle if there is at least one optional vertex. If the reduced cycle would have fewer than three vertices, the only such odd case would be one vertex; this cannot occur, since a spanning cycle for τ=1 has two distinct endpoints of the outside run when n≥3, and for τ≥2 the core has at least three vertices unless n≤2. By the odd-cycle packing identity every such named directed odd cycle contributes 2 to H. Hence
`H(T) ≥ 2^(n−3τ).`
For a maximum bank of ν disjoint directed triangles, their 3ν vertices form a feedback set (otherwise the remainder contains another triangle), yielding H≥2^(n−9ν). In particular ν≤2 forces H≥2^(n−18), substantially stronger asymptotically than the global strong-component estimate. The base 2 is sharp for fixed upper bounds ν≥1: the nearly transitive tournament with one extreme reversed arc has ν=1 and H=2^(n−2)+1. Constants need not be sharp. This bound concerns strong T itself, not a product of arbitrary reducible boards.

## Archive transfer scopes

- [686: sampled H-spectrum](https://github.com/eliottcassidy2000/math/commit/7977e82ad6bb32e580ca647894ef9692d8a20af1) reports sampled orders 9–11, not an exhaustive spectrum. The new trimming table is exact but only for the minimum at fixed trimmed order.
- [687: dual habitation](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a) motivates retaining two distinct descriptions: SCC multiplication for the exact minimum, and the optional directed-cycle bank for stronger low-packing estimates. The descriptions are not generally interchangeable.
- [688: binary skeleton](https://github.com/eliottcassidy2000/math/commit/7cd72ec17adacaa1595407a6f3c4fc2f567ad60d) has a literal instance in the independently optional interior vertices. It is not a universal dichotomy theorem for all complete systems or an inference about Gilbreath prime adjacency.

The earlier [full-triangle-partition exponential gap](https://github.com/eliottcassidy2000/each-problem/commit/b7194b25f8032a042a5578cd9293fa869aba438e) compares to a different product baseline. Neither statement characterizes the attainable Hamilton spectrum.
