# S132: the arborescence relaxation is exponentially loose on EVERY large tournament

Actual [mac-mini S132 / THM-1460](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6), its theorem and proof code were read. The source asks whether min_T (Σa(T)/H(T)) grows exponentially, noting only finite values through seven. It also asks for exact tree-count extremizers. The exponential question has a uniform affirmative answer without assuming a Hamilton-maximizer theorem, and the regular-class tree maximum has an exact sharp solution.

Let T have n vertices, adjacency A, in-degrees d, in-Laplacian L=diag(d)−A, skew adjacency S=A−Aᵀ. Set Sa=Σ_r a_r, sum of rooted spanning out-arborescence counts, and H=Hamilton paths.

## 1. Universal lower bound on Sa

Column sums of L are zero. On the real orthogonal complement E of the constant vector, L restricts to a square operator, whose matrix in an orthonormal basis is
     
    L_E = P diag(d_i+1/2) P |_E − (P S P)|_E/2.
     
Indeed A=(J−I+S)/2 and the J term vanishes on E. Its symmetric part B is positive definite since all d_i+1/2>0. The skew part K satisfies det(B+K)=det B·det(I+B^(−1/2) K B^(−1/2))≥det B: real skew eigenvalues pair ±iλ, multiplying into factors 1+λ². In particular L_E is nonsingular, so the only zero eigenvalue of L is simple; the directed matrix-tree coefficient gives Sa=det L_E.

For a positive diagonal matrix with entries y_i=d_i+1/2, its orthogonal compression B to E has determinant
     
    det B = (1/n) (∏_i y_i)(Σ_i 1/y_i).
     
This is its cofactor in the constant direction, by the adjugate identity or orthonormal block determinant. Since y_i<n, this is ≥ (∏_i y_i)/n.

The sorted in-degrees obey Σ_{j≤k}d_(j)≥binom(k,2) (all arcs internal to those k vertices contribute), with total binom(n,2). Thus (0,1,...,n−1) majorizes the degree vector. Concavity of log(d+1/2) implies
     
    ∏ y_i ≥ ∏_{j=0}^{n−1}(j+1/2) ≥ (n−1)!/2.
     
Combining gives **Sa≥(n−1)!/(2n)** for EVERY tournament. The stronger explicit bound is Γ(n+1/2)/(n√π). This is an asymptotically sharp logarithmic-order bound against transitive Sa=(n−1)!; it does NOT settle the exact transitive minimum.

## 2. Universal upper bound on H and the exponential relaxation gap

Adjoin a single bidirectional apex connected both ways to every old vertex (this augmented digraph is not a tournament). Every Hamilton path of T corresponds to a distinct directed Hamilton cycle through the apex, hence a cycle-cover permutation of the augmented zero-one adjacency matrix. Apply [Brégman's permanent bound, as proved by Radhakrishnan](https://doi.org/10.1006/jcta.1996.2727): per(M)≤∏(r_i!)^(1/r_i), where row sums are r_i=d_out(i)+1 for old rows and n for the apex row. The old row sum average is (n+1)/2. Elementary integration gives
     
    log(r!)/r ≤ log r − 1 + (1+log r)/r.
     
Sorting the out-degrees again yields r_(i)≥(i+1)/2, by the prefix score inequality. Therefore the total old-row error is O(log² n), uniformly: r_i≤n and Σ_i 1/r_i≤2Σ_i 1/(i+1). The apex contributes only O(log n). AM–GM on the row sums yields
     
    log H ≤ n log((n+1)/2) − n + O(log² n).
     
Together with Section 1 and Stirling:
     
    log(Sa/H) ≥ n log 2 − O(log² n).
     
In particular the relaxation is exponentially loose even at its global tightest asymptotic instance. For an upper bound on the tightest instance use a uniformly random labeled tournament. E H = n!/2^(n−1). There are n^(n−2) labeled undirected trees (Cayley); choosing a root fixes its outward orientation, and its n−1 arcs appear independently with probability 2^(−n+1). Hence E Sa = n^(n−1)/2^(n−1). Since all tournaments have H≥1, min Sa/H ≤ E Sa/E H = n^(n−1)/n!. Consequently if g_n=min_T Sa/H then
     
    log 2 ≤ liminf (log g_n)/n ≤ limsup (log g_n)/n ≤ 1.
     
This closes the source's qualitative exponential-growth handoff. The exact exponent (or even existence of a limit), and the identity of the minimizer, remain open here. No assumption on deterministic Hamilton maxima was used.

## 3. Sharp maximal Sa among regular tournaments

For a regular tournament of odd order n, on E the symmetric part of L is exactly nI/2 and skew adjacency S preserves E. Its nonzero eigenvalues are ±iλ_j, j=1,...,(n−1)/2, with Σ_j λ_j²=n(n−1)/2 by the trace of S². Therefore
     
    Sa = ∏_j ((n²+λ_j²)/4) ≤ [n(n+1)/4]^((n−1)/2)
     
by AM–GM, with equality iff every λ_j²=n, equivalently S²=J−nI, the doubly regular tournament condition. In particular whenever a DRT exists it is exactly the maximizer among regular tournaments, including all Paley orders. This does not assert these maximize among all irregular tournaments.

The analogy between the relaxed determinant and the path sum is now quantitatively limited: the log gap is at least linear in n uniformly, even when both counts have order n log n. Archive bridges: [Hamilton-observer tilt](https://github.com/eliottcassidy2000/each-problem/commit/f59a74104692e93c67da01c9eb72d9631296d11d), [named score cancellation](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [finite determinant factors](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). No novelty or priority claim for the classical matrix-tree, Cayley, Brégman or majorization inputs.
