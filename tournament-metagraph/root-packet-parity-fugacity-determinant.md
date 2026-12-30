# Parity fugacities for marked Eulerian packets

This refines the [negative-fugacity switch law](https://github.com/eliottcassidy2000/each-problem/commit/5ed11204b203d5e4e5e17754133d9c3edc826e62). Circuits are cycles of the successor permutation on **labeled arc occurrences**. They may revisit vertices; this is not the odd-cycle independence polynomial.

Write P(u,v) for the sum of u^(odd circuits) v^(even circuits) over all local successor bijections. Let X_ij be the sum of formal variables x_e for occurrences e:i→j, and put m_E=∏_e x_e.

**Exact coefficient:**

    P(u,v) = [m_E] det(I-X)^(-(u+v)/2) det(I+X)^((u-v)/2).

Powers are formal expansions at constant term one. In log det(I−X) = −Σ tr(X^m)/m, each squarefree directed closed trail of length m has m possible marked starting occurrences, so its monomial appears with the denominator canceled. The other log distinguishes even and odd lengths. Exponentiation collects unordered partitions of labeled occurrences into such trails: distinct trails have disjoint occurrences and the factorial is canceled by their orderings. These partitions with a cyclic order on each trail are exactly the successor bijections.

**Two-color-type wall.** For nonnegative integers a,b, specialize u=b−a, v=−a−b. There are a determinant factors of I−X and b of I+X. Each factor uses at most one incoming and one outgoing occurrence at each vertex, so P(b−a,−a−b)=0 whenever a+b<Δ, with Δ the maximum outgoing degree. This includes and extends the original diagonal wall. By contrast P(−k,0)=(-1)^|E| P(k,0) for k>0: whenever all circuits are odd, their number has parity |E|. Thus on the odd-only axis vanishing at even a single nonzero negative integer is equivalent to the absence of odd-only routings, and the diagonal wall gives no such criterion.

**Counterexample on seven vertices.** Take two directed cycles meeting in just one vertex. The seam has two permutations: either keep both cycles or join them. For lengths 3 and 5 the polynomial is u²+v; for lengths 4 and 4 it is v²+v. Both are valid marked subgraphs of tournaments; both have eight arc occurrences, the same seven-vertex degree ledger, and identical univariate P(z,z)=z²+z, including all negative evaluations. Only the first admits an odd-only routing.

The distinction between odd trails and odd *simple* cycles persists: a bouquet with lengths 3 and 4 admits an odd closed trail by joining, but cannot partition into odd simple cycles. Its only simple directed cycles are its spokes. The appropriate simple-only replacement is [m_E] exp(u Σ_C ∏_{e∈C} x_e), summing over odd simple directed cycles C, not over the log-det trails.
