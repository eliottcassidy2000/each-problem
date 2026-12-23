# Alternating radix: the exact two-level law for a moving coset defect

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). The binary computation treats each complete radix word as one draw from a group with one point omitted. Replace the omitted point by a full coset and allow its location to change independently in each draw. The distribution still has exactly two levels and its total variation is explicit.

Let G be finite abelian of size qh, K a subgroup of size h and index q≥2. On draw i choose uniformly outside a_i+K. For m≥1 write A=Σ a_i in G. The unnormalized convolution count at t is

    h^(m−1) [( (q−1)^m−(−1)^m )/q + (−1)^m · 1[t∈A+K] ].

Indeed each admissible sequence of cosets has h^(m−1) lifts to a prescribed final point in its sum coset: choose the first m−1 lifts freely and the last lift is forced. In the quotient each draw has vector J−δ_(a_i+K), with J the all-ones vector. On constants its mass is q−1; on zero-sum functions it acts as minus translation. Multiplying those two actions gives the formula. In particular the high level occupies h points for even m and (q−1)h for odd m, even for m=1 and q=2. The distance from uniform is exactly (q−1)^(1−m)/q: in the quotient the signed deviation is (−1)^m/(q−1)^m times the difference between a point mass and uniform, and uniform lifting within each coset preserves that distance.

The named moving coset produces *the same* deviation as a fixed coset translated to A; treating it as unmarked erases the location but not the amplitude. This is the exact opposite of a claim that almost equal row masses imply no detectable marker. For the source's binary radix take h=1 and q=2^r+1. The extension requires actual cosets, not merely equally sized omitted sets or arbitrary decimal digit alphabets.
