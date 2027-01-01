# Exact uniform asymptotic for balanced-controller mean

The independent [mean formula](https://github.com/eliottcassidy2000/each-problem/commit/691c529f7f569a414f2a43baf9fc6c85a9c49bef) and Nemenyi's disjoint-block lower bound (Slack 1798819063.784039) actually determine the entire limit.

**Theorem.** Uniformly over ALL controller tournaments C of size m→∞,
E_lift[F]/m! → exp(1/2),
where the lift is uniform among regular odd converse lifts with that fixed labelled controller. Same proof applies whenever the balanced sign banks have the identical independent law (e.g. the peer's prescribed near-regular even lift). Overlapping interior double tests and the terminal double tests vanish in the normalized limit. This is not a pointwise or extremal Hamilton statement.

Proof. From the exact mean formula, average over a uniformly random controller permutation and expand the product of factors 1+ε_i on its double tests. Let D_k denote the expected kth elementary symmetric increment (D_0=1). Distinct interior double tests cannot be at neighboring positions, since they would prescribe opposite controller directions on the common edge. A selected collection splits into clusters of adjacent-in-the-selection interior triples sharing an endpoint, i.e. peaks separated by two positions in the actual permutation. A cluster of l interior tests is an alternating ordered path of 2l+1 labelled vertices. A possible terminal double test belongs to a special terminal cluster, which includes l−1 preceding interior peaks if its total size is l; that block has 2l vertices. Distinct clusters are disjoint in labels and positions.

For an interior peak at i the weight ε_i is ≤1/(d_i−1), d_i≥2. Given the previous endpoint x, the total weight for choosing a center i beating x and a *different* next endpoint it beats is ≤Σ_i (d_i−1) ε_i≤m. Hence, by ignoring all other distinctness conditions, the sum of weights of ordered l-peak cluster labels is ≤m^{l+1}: choose its first endpoint in m ways, then extend peak by peak. For a terminal cluster first choose its terminal center i and its preceding endpoint; the sum of their terminal weights is Σ_i d_i ε_i^terminal≤m, then extend backwards along the preceding interior peaks, each at cost≤m. Total weight ≤m^l.

If all k selected tests are interior and form c clusters, collapse each ordered vertex block to a single macro-vertex. The probability that all the prescribed block orders occur in a random permutation is (m−2k)!/m!, since the k tests remove exactly 2k slots. For each ordered composition l_1+...+l_c=k, label weights are at most m^{k+c}. Dividing by c! accounts for all cluster orderings. Therefore their total contribution is ≤
(m−2k)!/m! Σ_{c=1}^k binom(k−1,c−1)m^{k+c}/c!.
If one terminal test is selected and there are c ordinary clusters, the analogous bound is
(m−2k)!/m! Σ_{c=0}^{k−1} binom(k−1,c)m^{k+c}/c!,
because the terminal cluster's length together with c positive ordinary lengths is a composition of k into c+1 pieces. Collapse the terminal block and fix it at the last position; the probability is again (m−2k)!/m!. These bounds hold for k≤m/2; larger k has D_k=0.

For fixed k, every term with c<k in the first bound and every term in the second is O_k(1/m). The remaining disjoint-interior term tends, uniformly, to (1/2)^k/k! by Nemenyi's weight count (details: total unordered peak triple weight W=m²/4+O(m), each label's incident weight O(m), so removal of overlapping k-tuples costs O_k(m^{2k−1}); their probability is 2^k(m−2k)!/m!, and divide by k!). Thus D_k→(1/2)^k/k!.

To exchange limit and sum no unproved exponential-tail assumption is needed. Since (m)_{2k}≥(m/e)^{2k} (geometric mean of the largest 2k factors ≥ that of 1,...,m), the first bound is at most
e^{2k}/k! Σ_{j=0}^{k−1} binom(k−1,j) (k)_j/m^j ≤ (3e²/2)^k/k!.
In the second put j=k−1−c: the corresponding bound is e^{2k}/[m(k−1)!]·(1+(k−1)/m)^{k−1}≤(3e²/2)^k/(k−1)!.
Both are summable independent of m. The uniform fixed-k limits and uniform tails prove Σ_k D_k→Σ_k (1/2)^k/k!=e^{1/2}. QED.

Three archive connections: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [marked overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The uniformity is across controller shapes, not over arbitrary dependent or unbalanced signs.
