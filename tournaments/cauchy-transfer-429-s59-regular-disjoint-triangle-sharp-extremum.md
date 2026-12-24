# S59 transfer: sharp disjoint-triangle extremum in all regular tournaments

Historical source https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783. THM-142 compared Paley and cyclic interval using triangle co-occurrence. We extend it to *every regular tournament*, with an exact local defect. This is a genuine disjoint 3+3 result, not the total α2 of arbitrary odd-cycle packs (Paley19 actually wins that latter coefficient).

**Theorem.** Let T be any regular tournament of order n=2d+1, and I the cyclic interval tournament of that order. Let D(T) count unordered vertex-disjoint directed-triangle pairs, and c3(U) count directed triangles in U. Then
    D(I)−D(T) = (1/2) Σ_{v∈T} [c3(T[N⁺(v)])+c3(T[N⁻(v)])].
In particular the unique maximizing isomorphism type among all regular tournaments is I. Among prime-order circulants, the first positive deficit is exactly n(d−2) for n≥7.

Proof. Every regular T has C=n d(d+1)/6 directed triangles, and each vertex belongs to M=d(d+1)/2 (count pairs of out- and in-neighbors and use regularity). For edge uv write c_uv for the number of directed triangles containing its endpoints. Inclusion-exclusion on intersection vertices gives
    D(T)=binom(C,2)−n binom(M,2)+Σ_{u<v}binom(c_uv,2).
Thus only the last sum can vary.

Fix v. For a∈N⁺(v), c_va=d−outdeg_{N⁺(v)}(a), since triangles require a→b→v. For b∈N⁻(v), similarly c_vb=d−indeg_{N⁻(v)}(b). In any d-vertex tournament U (using either in- or outdegrees s_i), Σ_i binom(s_i,2)=binom(d,3)−c3(U) and Σs_i=binom(d,2). Expanding binom(d−s_i,2) shows its sum has exactly c3(U) deficit from the transitive value. Sum over both shores and all vertices, then divide by 2 because the unordered edge sum is counted twice. The interval has transitive shores, yielding the formula.

Equality forces every in- and out-neighborhood to be transitive. Fix v and list its outshore a_1→...→a_d and inshore b_1→...→b_d in topological order. The cross-board a_i→b_j has row sums i and column sums d−j+1, by regularity. Row d is all 1, column d has precisely that one 1; peel that row and column inductively. The unique matrix has a_i→b_j iff j≤i. Reading (v,a_1,...,a_d,b_1,...,b_d) is exactly the cyclic interval orientation. This proves uniqueness without invoking a round-tournament classification.

For a circulant skew set S, c_{0,x}=d−r(x), where r(x)=|S∩(S+x)|. Hence expansion of the last pair sum gives
    D(I)−D(S)=(n/4)(E(I)−E(S)),
where E=Σ_x r(x)^2. The sharp first noninterval energy deficit 4(d−2) from https://github.com/eliottcassidy2000/each-problem/commit/7a769d57bc237820e2cb31c252a3b89e6ba59e20 proves the sharp circulant D gap n(d−2), realized by the endpoint flip. For Paley the difference becomes n·binom(d+1,3)/4, equivalent to the archived THM-142 polynomial.

## Further consequence
The loss equals half the number of four-site subtournaments comprising one dominating or dominated vertex and a directed triangle. It therefore measures *local* triangle circulation, and cannot be replaced by total triangle count (which is constant). This ties the 3+1 tetrahedron picture to an exact disjointness deficit. The same score telescope contributed to the prior five-cycle plus shared-triangle statistic https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832. But maximizing this one packing coefficient does not settle larger mixed-length α2 or H.

Three archived lenses: S59's linear co-occurrence, S56c's additive-energy deficit, and S57's all-fugacity envelope showing the necessity of named cycle lengths. This result is for all regular T, while the sharp first gap claim is only for prime-order circulants.
