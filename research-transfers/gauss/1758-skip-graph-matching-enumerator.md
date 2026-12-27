# Transfer 1758 — exact matching-bank size in the Hamilton-path skip graph

Source https://github.com/eliottcassidy2000/math/commit/a6eb0d42b281733f02588ab7746ab234b7ac4087 (S533 exact skip graph refinement). Status: all-order inclusion-exclusion and asymptotic theorem for independent tiles.

Fix a named Hamilton base path on n vertices. The non-base-path independent pair arcs are matchings in G=K_n minus the n−1 undirected adjacent-path edges. For any k, the number of k-edge matchings using only those skip edges is exactly
 M(n,k)=Σ_{j=0}^k (−1)^j binom(n−j,j) binom(n−2j,2(k−j)) (2(k−j)−1)!!,
 with (-1)!!=1.
By inclusion-exclusion on forbidden adjacent-path edges, a subset of j such edges can occur together in a matching iff those edges form a matching of the path. There are binom(n−j,j) of them. Once forced, choose the other 2(k−j) vertices and match them arbitrarily. This gives the displayed exact count without greedy loss.

For n≥3, maximum k=floor(n/2) is attained explicitly: n even2m≥4 pair i with i+m for i=1,...,m; n odd2m+1 pair i with i+m+1, i=1,...,m. Thus the exact maximum bank size never depends on an approximation to the tile conflict graph. Exact maximum-bank counts n=3..16 are
1,1,6,5,41,36,365,329,3984,3655,51499,47844,769159,721315.
All confirmed by independent matching DP.

As n→∞, the fraction of complete-graph maximum matchings that avoid every base-path adjacency tends to e^(−1), for both parities. Proof by inclusion-exclusion Bonferroni: for a uniform maximum matching, probability a fixed compatible j-set of edges occurs is [(n−2j−1)!!/(n−1)!!] in even n; in odd n it is (n−2j)(n−2j−2)!!/[n(n−2)!!], equivalently product_{i=0}^{j−1}1/(n−2i). Multiply by binom(n−j,j) to obtain expected binomial moments of the forbidden-edge count; for each fixed j they converge to 1/j!. The alternating Bonferroni bounds at every fixed truncation converge to the corresponding partial sums of exp(−1), squeezing the probability of zero. This is also the usual Poisson(1) factorial-moment mechanism for the number of forbidden adjacency contacts; no Poisson approximation is needed for the exact count. Thus there are exponentially many large independent flip banks even though a single bank contains too few bits to index the entire A000568 space.

No claim about the complete side of the actual tournament metagraph, which can identify different flips or isomorphism types.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/798109941e8b340de67da5afc05222ef39ace5fc — death-star-2026-07-17-S54: THM-987 exact deep count + canonical_lonely -- the tight family through the funnel (kernel-pure x3)
- https://github.com/eliottcassidy2000/math/commit/ad7efe1fcd1c67b4d23a500358fb59f0e5a886e3 — opus-2026-07-03-S62: bound v_max(U) -- f=2 tightening gap GROWS with u_max (min gap 0.012@u12 -> 0.061@u40, 0 hits) => large even parts robustly infeasible => u_max effectively bounded => mac-mini's finite per-U check terminates. Mechanism: fragmentation vs 2-AP covering. Near-feasible threats at small AP-like even parts => AP rigidity. Evidence not proof. HYP-4068, 2 scripts+outs.
- https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3 — opus-2026-03-07-S43b: palindrome theorem, D_k universality, session close
