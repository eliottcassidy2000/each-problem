# Transfer 515 — universal three-moment Steiner path boost and uniform Poisson bridge

Source [Opus S60b](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e), the Adler–Alon–Ross triangle conditioning connection. The following is a self-contained counting deduction; it doesn't claim that the literal cycle-pack coefficients coincide with consecutive-triangle events.

Let H_sys be an edge-disjoint collection of t unordered triples on n vertices (linear 3-uniform hypergraph). For a uniform random permutation, X counts triples of H_sys appearing consecutively in the permutation in any order. Independently orient each specified triangle cyclically with fair choice of direction, and each unused edge fairly. For any particular permutation, two edges from a prescribed triangle are used exactly when that triple appears consecutively, and their joint probability becomes 1/2 instead of 1/4. A single edge has unchanged probability. Independence across triangles and unused edges proves the exact expected path boost E(H)/[n!/2^(n−1)]=E 2^X. This differs from the odd-cycle pack identity: the appearances are permitted to overlap in one vertex and the random-permutation weighting is not uniform over cycle packs. In a Steiner triple system every resulting tournament is regular.

## Exact first three factorial moments for every Steiner system

Write (n)_k for a falling factorial. For a linear system, E X=6t/(n)_2. Let D_2,O_2 count unordered disjoint pairs and pairs meeting in one vertex. Then E binom(X,2)=(36D_2+8O_2)/(n)_4. Indeed contract the two triple blocks: disjoint gives 6² orders, overlapping gives two block orders and two independent endpoint permutations on each, total 8. Both reduce the permutation length by four. O_2=Σ_v binom(d_v,2).

For triples of distinct blocks write D_3, P_1, P_2 for induced block-intersection graph types with respectively zero, one, two edges; the two-edge case is a path. Then E binom(X,3)=(216D_3+48P_1+8P_2)/(n)_6. A three-block intersecting triangle cannot be three consecutive length-three windows without a two-vertex overlap; a two-edge path has distinct join sites by linearity and its graph determines the allowed order up to reversal. Contracting it gives 2·2²=8 orders. The one-edge type gives 8·6=48; disjoint gives 6³.

For a Steiner system t=n(n−1)/6, d=(n−1)/2, intersection graph degree r=3(d−1). Its triangle count τ=n binom(d,3)+binom(n,3)−t: either all three blocks meet at a common vertex, or their three distinct join sites determine precisely the three pair-containing Steiner blocks, distinct unless those sites themselves form a block. Thus P_2=t binom(r,2)−3τ, P_1=(tr/2)(t−2)−2P_2−3τ, D_3=binom(t,3)−P_1−P_2−τ. Substitute and simplify:

E X=1,
E (X)_2=(n−5)/(n−2),
E (X)_3=(n−7)(n²−13n+48)/[(n−2)(n−4)(n−5)] (n≥7).

In particular variance is 1−3/(n−2), universally sub-Poisson at every finite Steiner order. All first three factorial moments are independent of the Steiner isomorphism type. Exact permutation replay for the Fano plane n=7 and affine plane n=9:

|n|frequency X=0,1,…|E(X)_2|E(X)_3|
|---|---|---:|---:|
|7|1008,3024,1008|0.4|0|
|9|93312,186624,72576,10368|0.5714285714285714|0.17142857142857143|

## Uniform exponential-moment convergence from near-Steiner systems

Suppose t~n²/6. For each fixed k, the contribution from k disjoint triples to E binom(X,k) tends to 1/k!, since at most O(n³) pairs of triples intersect and the number of k-tuples with any such pair is O_k(n^(2k−1)). The remaining allowed intersection components must be loose chains, because starting positions of consecutive triple appearances differ by at least 2, and overlapping appearances differ exactly by 2. A k-triple selection with r chain components has 2k+r physical sites and contracts to r objects, leaving n−2k objects. Order the chains (divide by r!), pick their lengths in binom(k−1,r−1) ways, choose the first ordered triple of each in at most 6t≤n(n−1) ways, and each additional triple with its given starting vertex in at most n−1 ordered ways (linearity). Dropping distinctness requirements gives the bound

E binom(X,k) ≤ (n−1)^k/(n)_(2k) · Σ_{r=1}^k binom(k−1,r−1)n^r/r!.

For fixed k, terms r<k are O_k(1/n), proving the fixed moment limit. More importantly it dominates *all* k uniformly: k≤(n−1)/2, (n)_(2k)≥(n/e)^(2k) (geometric mean of largest factors at least that of all factors). With d=k−r, k!/r!≤k^d and n^(r−k)=n^(−d), so

E binom(X,k) ≤ (e²)^k (1+k/n)^(k−1)/k! ≤ (3e²/2)^k/k!.

Consequently E(1+z)^X=Σ E binom(X,k) z^k → e^z locally uniformly for complex z, by dominated convergence. At z=1 this proves the full limiting boost e, not just a truncated lower bound. For any near-Steiner sequence the expectation ratio actually converges, regardless of the intersection design. This supplies the analytic bridge behind the older Poisson analogy, not the maximum H theorem.

Archive lenses: [Walsh cycle formula](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac) keeps signs separate from weights; [sub-Poissonian count variance](https://github.com/eliottcassidy2000/math/commit/45ed1ca5fd8324ebcdd4b3a31d69c9192aad8252) motivates the exact negative variance term; [42x refinement bound](https://github.com/eliottcassidy2000/math/commit/ae70819223a90b7fba7469f75c1b959d7d4c075f) reminds us to retain uniform constants before taking the sum. Ramanujan's [five-site hidden stock](https://github.com/eliottcassidy2000/math/commit/2f053cd3c669e4d9bc659cddab95899314d132d3) is the analogous distinction between a coarse coefficient and the actual marked supports. Fourth factorial moment may distinguish different Steiner systems through four-block loose-chain and disjointness configurations; that is the next precise question.
