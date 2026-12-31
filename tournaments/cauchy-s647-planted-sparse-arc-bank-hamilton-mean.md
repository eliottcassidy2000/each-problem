# S647: uniform conditional Hamilton-path law for planted bounded-degree arc banks

Actual archive [S647](https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2) fixes one named Hamilton path in a random tournament and studies its free-arc fiber. Here replace its spine by ANY bank F of consistently prescribed directed arcs, whose underlying undirected graph has maximum degree at most a fixed Delta.

Let H denote the number of Hamilton paths, mu=n!/2^(n-1), s_v=out_F(v)-in_F(v), d_v=undirected degree in F, and W=sum_v (d_v-s_v^2)/2. Then uniformly over such planted banks as n increases,

    E[H|F]/mu = 1 + 2W/(n)_2 + 2W^2/(n)_4 + O_Delta(n^-3).

Here (n)_k is the falling factorial. W is a signed wedge statistic: +1 for the path entering and leaving the shared vertex, -1 for a same-side pair.

**Exact expansion.** For a random candidate permutation, each prescribed arc contributes factor 2 when it occurs as a forward adjacency, 0 when it is a reverse adjacency and 1 otherwise, relative to uniform unconstrained path probability. Write the factor 1+I_forward-I_reverse and expand over subsets J of F. To occur as permutation adjacencies, J must be a linear forest (a disjoint collection of undirected paths). For any component of length ell choose one of its two traversal directions, whose signed coefficient products sum to zero if ell is odd, and to twice a sign if ell even. For an even path forest J with k edges and c components, any traversal choice contracts to n-k blocks, yielding (n-k)! permutations. Consequently

    E[H|F]/mu = sum_{J even path forest subset F} 2^c sign(J)/(n)_k.

The empty forest contributes 1. This is a conditioned version of the even-block Walsh formula, not a new derivation of the unconditional random limit.

At k=2 the forests are wedges and the sum is exactly 2W/(n)_2. At k=4 there are single length-four paths (O_Delta(n), since maximum degree is Delta), and unordered vertex-disjoint wedge pairs. The signed sum over unordered pairs is W²/2+O_Delta(n), because there are O_Delta(n) wedge occurrences and O_Delta(n) intersecting pairs. Thus the degree-four contribution is 2W²/(n)_4+O_Delta(n^-3).

For every even k>=6, bound c<=k/2 and write k=2j. Counting ordered starting vertices and successive edges of c paths gives at most n^c Delta^k times the number binom(j-1,c-1) of positive half-length compositions (this overcounts, which is harmless). The factor 2^c and summing over c yields the bound Delta^k (3n)^(k/2), since 2^c n^c<=n^j 2^c and sum_c 2^c binom(j-1,c-1)=2*3^(j-1). Further (n)_k >= (n/e)^k for k<=n: the sum of logs of consecutive descending integer factors is bounded below by the corresponding integral on [n-k,n], and that integral is at least k(log n-1). Therefore the absolute total term at each k is at most (e Delta sqrt(3/n))^k; summing even k>=6 gives O_Delta(n^-3). This controls the entire polynomial, not only a fixed-degree truncation.

Examples: a single prescribed Hamiltonian spine has W=n-2, so conditional mean ratio is 1+2/n+O(n^-3), the n^-2 term cancels. This recovers size-bias of the full tournament H distribution by the planted spine. A consistent UNION of a fixed number b of Hamilton paths has underlying degree <=2b; if their arcs are pairwise disjoint then |F|=b(n-1), and s has support on at most 2b endpoints. The exact second-order coefficient includes the endpoint score norm:

    E[H|F]/mu = 1 + 2b/n + (2b²-||s||²)/n² + O_b(n^-3),

since 2W=2b(n-1)-||s||² and ||s||²=O_b(1). For b=1, ||s||²=2 and this reproduces cancellation. If the planted paths share arcs, use the literal union F rather than counting a repeated prescription twice.

Archive lenses: [even-block variance correction](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [named pair theta](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This gives a uniformly controlled expectation on planted sparse fibers, not a deterministic high-degree bound for all dense regular tournaments, nor a Hamiltonian extremal count theorem.
