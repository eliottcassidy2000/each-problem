# Signed Gram probes: exact star optimum for typical Hamilton information

This extends the [marked incidence Gram reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/bc28105f58de29eac67b333f72a396551146b71c) and the [single-edge-bank variance optimum](https://github.com/eliottcassidy2000/each-problem/commit/6870abdf9b40529bf6dec1a9910ab26a7805c22d). Here the observables are *products* of two incident arc signs, not individual arc signs. The tournament is drawn uniformly on a fixed named vertex set. Write P=H/(n!/2^(n-1)).

For a fixed query graph Q on the unordered physical edges, an edge of Q is a signed Gram probe (so its two physical edges are incident). Let W_in be the number of physical wedges with both edges in one component of Q, and W_cross the remaining wedge count. Then uniformly over Q,
```
E Var(P | reports) = 4 W_cross/(n)_2² + O(W_cross/n^5).
```
At any budget 1≤b≤n−2, for sufficiently large n uniformly in b, the exact maximum of Var(E[P | reports]) is
```
4 binom(b+1,2)/(n)_2².
```
Its only maximizing component profile is one nontrivial component consisting of b+1 physical edges forming a star, or also a triangle when b=2. Any spanning tree of the query graph on that component is equivalent. This result concerns fixed named query banks and quadratic prediction error in the full sign ensemble, not adaptive exact queries or pinned Hamilton-spine conditioning.

## Exact character projection and the relative tail

With fixed reference directions, known incidence offsets remove the signs in each probe: it measures X_e X_f. On any transcript the unobserved choices are independent uniform sign flips of the components of Q. Thus a Walsh character survives projection exactly when its support meets every query component in even cardinality. The projected variance is the sum of squared nonconstant coefficients of the surviving characters; the mean conditional variance is the complementary sum.

Use the [even-path expansion and coefficient bound](https://github.com/eliottcassidy2000/each-problem/commit/ad50590c96c82b71b5865ed1c6cf1ec0e858dd18): a degree-2k support is a linear forest with even-length components, and its squared coefficient is ≤(4e^4/n^4)^k; degree two has value exactly 4/(n)_2². Partition each even path canonically into consecutive wedges; the partition is unchanged on reversing the path. If a support is lost by projection, some canonical wedge must cross query components (otherwise each component gets an even number of support edges). The same distinguished-wedge count as the intervention proof bounds the degree≥4 sum by
`W_cross Σ_(k≥2) (4e^4/n^4)^k W_total^(k−1)/(k−1)! = O(W_cross/n^5)`,
where W_total=O(n³). In particular no relative error appears when all wedges are captured.

## Exact optimization with a gap-relative error

Let the nontrivial query components have sizes m_i≥2, and d_i=m_i−1. Then J=Σd_i≤b, since each component needs at least m_i−1 queries. The set of all edges in nontrivial components has size M≤2b. Put D=binom(b+1,2)−W_in. It is the sum of the nonnegative terms
```
binom(b+1,2)−binom(J+1,2),
Σ_{i<j} d_i d_j,
Σ_i [binom(m_i,2)−(number of physical wedges in component i)].
```
The second term bounds one quarter of the number of pairs in distinct nontrivial components; the third counts the disjoint physical pairs in a common nontrivial component. Call either kind of pair marked bad. There are at most 4D such pairs.

Every surviving support lives on the M eligible edges (a singleton component would see odd parity). Every surviving support with at least four edges has a marked bad pair from distinct canonical wedges: if it uses only one query component, choose disjoint physical edges in two distinct canonical wedges of the forest; otherwise some edges in two distinct canonical wedges have different query-component labels. For the latter assertion, if every pair across two wedges has the same label, then all four edges have the same label, and comparison to each other wedge forces all labels identical. The two partners can be chosen in at most M² ways, and the remaining k−2 wedges in at most binom(M,2)^(k−2)/(k−2)! ways. The higher-degree contribution to the projected variance is therefore
```
<= 4 D M² (4e^4/n^4)² exp( (4e^4/n^4) binom(M,2) )
 = O(D/n^6).
```
The loss in degree two from D>0 is exactly 4D/(n)_2², which dominates this bound uniformly for large n. A star component of size b+1 (all other components singletons) achieves D=0 and no higher terms; the captured polynomial is exactly 1+(b+1−s²)/(n)_2 for the center's signed partial score s, whose square is read by the products. Equality D=0 forces J=b, one nontrivial component, and all physical pairs in it incident. Such an edge family is a star or a three-edge triangle, giving exactly the exceptions stated.

Three archive parallels: [range, star and triangle flip banks](https://github.com/eliottcassidy2000/math/commit/eac4aa0a36b4df25780d2c60239642de01ee38f4) motivate distinguishing a sign intervention from a product report; the [source blue-line formula](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8) is a contrasting deterministic one-arc read; [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df) illustrate why one must charge the higher terms against the actual candidate gap, rather than against an unrelated absolute envelope.
