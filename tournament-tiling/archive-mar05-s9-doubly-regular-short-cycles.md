# March 5 S9: correcting the doubly regular short-cycle ledger

[Historical audit](https://github.com/eliottcassidy2000/math/blob/d6c0052a624d76ee9c062e2238eeccd10eb6bb84/03-artifacts/drafts/tex-deep-analysis.md) records incompatible triangle formulas and warns that Hamilton counts modulo four need more than triangles. Here is a corrected local ledger that also determines all directed four-cycles.

In a doubly regular tournament on n=4k+3 vertices the outdegree is 2k+1 and any two vertices have exactly k common out-neighbors. Fix an arc x→y. Among the other vertices, k are common out-neighbors, and x has 2k remaining out-neighbors after excluding y. Thus exactly k directed two-step paths go x→z→y. Conversely y has 2k+1 out-neighbors, k shared with x, so exactly k+1 directed two-step paths go y→z→x. The two path classes are disjoint.

Consequently each arc belongs to exactly k+1 directed triangles, and each unordered opposite pair lies on k(k+1) directed four-cycles. A cycle through opposite vertices is determined by one two-step path in each direction; the two interiors cannot coincide. Counting triangles three times and four-cycles twice gives

    C₃ = n(n−1)(k+1)/6 = n(n−1)(n+1)/24,
    C₄ = n(n−1)k(k+1)/4.

The triangle formula also follows for *all* regular tournaments by subtracting the transitive-triple count Σ_v binom(d⁺(v),2). The four-cycle formula uses double regularity, not merely equal scores. The exact triangle 2-adic valuation is v₂(k+1), so its parity is odd iff n≡3 mod 8. Numerically n=7 gives C₃=14 and C₄=21; n=11 gives 55 and 165. This distinguishes the local arc count from the obsolete unsigned density guess. In a doubly regular tournament C₃ parity can be read from the order, but the mod-four Hamilton-path observer reads the sum of all odd-cycle parities, not just C₃ (see S263). This correction therefore does not assert the audited Hamilton congruence.
