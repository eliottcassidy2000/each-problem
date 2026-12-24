# The Worpitzky transform has an exact odd-packing expansion
Archive pass opus:2026-03-07:S46b. [Original Worpitzky and variance notes](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402).

Let W_T(r) sum the products of centered weights r+B_uv/2 across vertex orders, where B_uv is the skew arc sign, and let F_T(x) be the forward-edge polynomial. Substitute r=(1+x)/(2(1−x)); then F_T(x)=(1−x)^(n−1) W_T(r). The archived signed-trace packing expansion is W_T(r)=Σ_P 2^h G_s(r−1/2), where P ranges over vertex-disjoint odd-cycle families, h is its cycle count, deficit d is its total cycle length minus h, s=n−d, and G_s(t)=Σ_{j=1}^s j!·Stirling2(s,j)·t^(j−1).

After dividing F_T by (1−x)^n the substituted term becomes 2^h G_s(x/(1−x))/(1−x). Its coefficient at x^m is exactly 2^h[(m+1)^s−m^s]. Indeed the coefficient of x^m in x^(j−1)/(1−x)^j is binom(m,j−1), and
`Σ_j j! Stirling2(s,j) binom(m,j−1) = (m+1)^s−m^s`
by the falling-factorial expansion of m^s and Pascal's identity. Thus the full Worpitzky polynomial, including the coefficients the source left open, is
`a_m(T) = Σ_{P} 2^h [(m+1)^(n−d) − m^(n−d)]`.
The empty packing gives the transitive polynomial.

In particular the coefficient of m^(n−5) differs from the transitive case by
`2 binom(n−2,3)t3 + (n−4)(2t5+4p33)`,
and that of m^(n−6), for n≥6, by
`2 binom(n−2,4)t3 + binom(n−4,2)(2t5+4p33)`.
These answer the fifth/sixth coefficient question using the exact same two quartic families recovered separately by the four-position decoder. Here they necessarily merge, and *no other Worpitzky coefficients* can distinguish them if the complete weighted deficit row agrees. The degree-ordered basis of differences Δm^s is independent, so a descending triangular read recovers exactly that weighted row and nothing more. The ordered-position split from S43b is the extra observation required to tell two fundamentally different underlying cycle patterns apart. This is a scalar compression identity, not an Ehrhart-realizability claim.
