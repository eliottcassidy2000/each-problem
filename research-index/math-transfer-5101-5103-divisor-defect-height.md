# Entries 5101–5103 and the first fixed-defect height layers

- [S85: a bit recovered from a legality constraint](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session85_arithmetic_codes_free_bits_20261028/README.md). The parity read leaves two candidates in the stated atom bank, and coprimality removes one. Another context keeps both, so the unused bit cannot be removed uniformly.
- [S86: field relations and actual attachment](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session86_relations_attachment_carriers_20261028/README.md). A marked line supplies a specific trace-form register; equal pointwise stabilizers in the 81/27 example do not determine compatible transporters.
- [S87: four-vertex compression](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session87_four_vertices_enumeration_20261028/README.md). The nine-port K4 dictionary reads four bits only under one-active-block constraints. Its measured scalar improvements and actual class-generation selector solve different tasks.

## Fixed nonzero defects of F=U+S

Use [the exact S84 count definitions](https://github.com/eliottcassidy2000/each-problem/commit/6169a9aa20d207e7e29aa7b9dea2427b827dcc42). For any fixed positive D, squarefree N do not contribute. For a nonsquarefree integer with r distinct prime factors, δ=F−U−S=τ−2^r−r−1. Thus δ=D is exactly a finite list of exponent multisets: multiplicative partitions of D+2^r+r+1 into r factors ≥2 with at least one ≥3, subtracting one from each factor. Only r satisfying 2^(r−1)−r−1≤D can occur, since τ≥3·2^(r−1). For positive defect this bound tends to infinity with r and is effective.

The height recipe uses the fixed-exponent [Landau/Naslund asymptotic](https://mathreview.uwaterloo.ca/archive/volii/1/cover-issue.pdf#page=25), Theorem 1.1. For a shape whose minimal exponent e occurs s times, take the asymptotic for products of s distinct primes at (X/h)^(1/e), then sum over the heavier-prime part h (all exponents greater than e). This gives

    [e/(s−1)!] · (Σ_h h^(−1/e)) · X^(1/e) (loglog X)^(s−1)/log X.

Use each h once, with the indicated heavy shape. For each fixed h, excluding its finitely many primes from the s light factors leaves the leading term unchanged. The sum converges since all exponents in h exceed e. To justify the tail, choose η>0 so Σ_h h^(−1/e+η) still converges. For h>X^(1/2), the trivial bound (X/h)^(1/e) gives O(X^(1/e−η/2)); for h≤X^(1/2), the standard fixed-s upper bound supplies domination by a constant times h^(−1/e) after normalization. Among the finitely many shapes for D, take the smallest e, then the largest s for that e, adding their constants if tied.

For D=1: shapes (4),(1,3), so the count is asymptotic to P(3)X/log X, where P(t)=Σ_p p^(−t).
For D=2: shapes (5),(2,2), so the count is asymptotic to 2√X loglog X/log X. This layer falls from linear-with-logs to square-root size because it has no exponent-one prime at all.
For D=3: shapes (6),(1,4),(1,1,1,2), so the count is asymptotic to P(2)X(loglog X)^2/(2log X).

This is an application of a known exponent-pattern asymptotic to the archive's defect equation, not a new Landau theorem or a catalytic interpretation of these integers. Like [Erdős’s affine phase-contact bounds](https://github.com/eliottcassidy2000/each-problem/commit/04f9960f3eb166c737807f2dc97d5cd259bc0eb7), a finite structure theorem comes first; counting after projecting it requires a separate argument.
