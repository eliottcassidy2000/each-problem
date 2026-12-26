# Transfer 1172 — the actual staircase score Gram matrix has a Chebyshev determinant
Source: https://github.com/eliottcassidy2000/math/commit/62c2a8ebfa234c59a16a89b91fcb4291f0a8d4c6 (S20cm).
The archive connects the triangle's legs/hypotenuse and constants to scores. Here is a literal Euclidean and integral bridge for a specified chart. It avoids equating an observed score with area.

Choose uniformly among labeled tournaments containing the ascending Hamilton path on n sites. Denote signed score vector by s=S1. Its deterministic mean is (1,0,...,0,−1); the n−1 prescribed path arcs cancel at internal vertices. Random bits are on the graph F=K_n minus the n−1 path edges. Each bit contributes ±(e_i−e_j), independent. Hence its covariance is exactly
    L_F = nI−J−L_{P_n}.
On the zero-sum hyperplane the eigenvalues are n−2+2cos(kπ/n), k=1,...,n−1, since the ordinary path Laplacian has eigenvectors v_j=cos((j+1/2)kπ/n), j=0,...,n−1 (verify at interior and both endpoints). This is the actual score information on the triangular tiling ensemble.

By matrix-tree, the grounded covariance determinant is τ(F)= (1/n)∏_{k=1}^{n−1}[n−2+2cos(kπ/n)] (n≥4). The roots of Chebyshev U_{n−1} are cos(kπ/n) and its leading coefficient is 2^{n−1}; symmetry of these roots gives exact closed form
    τ(K_n−P_n)=U_{n−1}((n−2)/2)/n.
At n=4,5,6,7 this is 1,11,130,1807 respectively (recurrence U_{j+1}=(n−2)U_j−U_{j−1}, U0=1,U1=n−2). This counts maximal independent arc-erasure coordinate charts, a different object from number of full tilings. In particular n=3 random arc graph is disconnected and the zero determinant correctly detects its missing score directions.

For n→∞ the ratio to Cayley n^{n−2} satisfies
    log[τ(F)/n^{n−2}] = −2−1/n+O(1/n²).
Indeed ∑ nonzero λ(P)=2(n−1), ∑λ²=6n−8 by degrees and edge incidence, λ≤4. Expand ∑ log(1−λ/n) to quadratic order; the sum of cubic remainders is O(n^{−2}). Thus removing the entire prescribed spine loses asymptotically the factor e^{−2} in grounded score covariance determinant. This is a genuine appearance of e from the named path constraint, not a relation between unrelated geometric constants.

For ordinary outdegrees the covariance is L_F/4. For fixed n and k independent such tilings, the score collision law on the integer lattice follows from the earlier graph-local limit theorem with determinant τ(F): asymptotic (πk)^(-(n−1)/2)/sqrt(τ(F)) for sums of k ordinary outgoing-count vectors (one comparison contributes a Bernoulli and the difference removes the mean). This is a separate growing-k fixed-n model, not an assumption about one random board.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a37f7ee810c3c39e728718b7788305769e205fcf — opus-2026-03-21-S151: TRAINED shadow KV cache — 75% compress preserves 95% quality, OCR prediction confirmed, mini transformer on MPS
- https://github.com/eliottcassidy2000/math/commit/fcbff32ff8107621d28e730eb8b00b5ba4529c74 — codex-2026-06-03-S587: add fold-divisibility sieve
- https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c — mac-mini-2026-07-18-S118: THM-1065 doubling family tight iff n=1 mod 6 (forward PROVED; the 6 = 2*3 from the neighbouring denominators 2n, 2n+1); infinite sporadic family, GW is 2nd member, provably misses n=12; HYP-7490
The score-collision graph theorem in the earlier rotation applies with exactly this missing-path graph; none of the 24-cell identifications of labeled regular tournaments is used.

Exact Chebyshev recurrence values (n,τ): [[3,"0"],[4,"1"],[5,"11"],[6,"130"],[7,"1807"],[8,"29427"],[9,"552976"],[10,"11811844"],[11,"283092349"],[12,"7529536245"]]
