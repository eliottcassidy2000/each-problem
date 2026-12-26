# Transfer 1686 — A two-endpoint Hamilton observer is exactly bilinear

Source: https://github.com/eliottcassidy2000/math/commit/4b6d36c5d830e32d5b86160f1d2abe2f901055e1. The archived source/sink bounds can be combined with the path incidence theorem to separate marked start-end paths from unmarked Hamilton paths.

Let s,t be two distinct vertices, V the remaining m=n−2≥1 vertices, and P_ij the number of Hamilton paths of T[V] starting at i and ending at j (when m=1, the diagonal is 1). Let x_i=1[s→i], y_j=1[j→t]. For the number H_st of Hamilton paths from s to t,

H_st = x^T P y.

Proof: remove the two marked endpoints. A Hamilton path then has a unique internal first and last vertex, and conversely every internal path with permitted endpoint arcs extends uniquely. The direct arc between s,t is unused for n≥3. The formula holds for any fixed core, including arbitrary strong tournaments, not only a transitive spine.

Consequences:
1. Every mixed derivative of order three in endpoint arcs vanishes, even though unmarked H has degree four (transfer 1685).
2. The mixed unit difference at x_i,y_j is exactly P_ij, independent of all other endpoint choices. With independently editable arcs, the complete second difference table reconstructs the entire named internal endpoint matrix. With a fixed base path only the freely editable rows and columns are recovered by this observer.
3. For any two endpoint-port subsets X,Y the count is the rectangle sum of the same matrix, not the product of the two degrees. For m≥2 the diagonal is zero, so a pair of ports to the same interior name can never be used together. For m=1 the single diagonal is essential.
4. If the internal arcs are independent fair orientations and m≥2, E P_ij=(m−2)!/2^(m−1) for i≠j. Thus conditioned on the two endpoint-port sets the annealed count is exactly (m−2)!/2^(m−1)·(|X||Y|−|X∩Y|). The intersection term is the sharp distinction from a degree-only approximation. No approximation is necessary. In particular for independent uniform port sets of sizes a,b the intersection has the hypergeometric distribution, so the variance of this conditional mean is [(m−2)!/2^(m−1)]² ab(m−a)(m−b)/(m²(m−1)).

The variance in (4) is of the conditional mean as port sets vary, not of the full random Hamilton count. The named mixed differences are integral and do not depend on a stochastic model.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/7c5ce975542a0a5210b2c2b5f86671d72d39cb50 — mac-mini-2026-07-06-S9: close-out -- CircleClearFloor splits 3 ways (2 settled, residual = phase-coupling of tight-locus freqs; Selberg-majorant route or S6b skip); HYP-4332
- https://github.com/eliottcassidy2000/math/commit/376455ac23dfa948de5f6c35f4eddb2c985c4f33 — opus-2026-04-04-S14: session close — A000568 recursion, correction term, modular analysis
- https://github.com/eliottcassidy2000/math/commit/0bf50a02704402486d638e277ce09a58cd2c9599 — kind-pasteur-2026-07-01-S25: nonabelian expander = PSL_2(F_p) (Ramanujan gap 2√p = Gauss √p), PSL_2(F_7)=Aut(Fano); sum-of-two-squares IS the p mod4 Brouwer/Borsuk-Ulam split; inf meas = facility-location PoA (inf meas>=1/36 <=> PoA<=4.85, Koksma-Hlawka discrepancy); converges mac-mini HYP-3819
The A000568 recursion loses vertex names, whereas the endpoint matrix keeps them. The phase-coupling residual similarly requires an intersection register rather than its marginal sizes. The peer's Kemeny spine endpoint read is a minimum-cost analogue, not a Hamilton-count identity.
