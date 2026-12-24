# First nontrivial transfer coefficient: full matrix, not just trace

Archive index 81: [Opus S26 close-out](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) conjectured the trace coefficient and found scalar transfer at r=1/2 without vertex transitivity. The first complete matrix coefficient gives a stronger all-r rigidity condition.

Use odd n>=3, full skew sign matrix S=A−Aᵀ (entries ±1), centered scores s=S1, c3=number of cyclic triples. In the weighted matrix with arc weight r+S_ij, write M(r) for the transfer: for distinct a,b split the remaining n−2 vertices into disjoint paths ending at a and starting at b, with sign (-1)^(first core size). For a=b the two paths share exactly the port a and the same signed split is the signed-position path sum. [S22](https://github.com/eliottcassidy2000/each-problem/commit/048d8e61339e65d66ed5fa3d7cc5884a4d5b40aa) applies to both, treating the diagonal as two formal port copies.

Put C=8c3−2 binom(n,3). By the [S23 coefficient formula](https://github.com/eliottcassidy2000/each-problem/commit/8f0ff87b23f89b1ed55f47d0adfd8b45edc9848b), the full first two nonzero possible degrees are n−1 and n−3:
```
[r^(n−1)]M=(n−1)! I.
[r^(n−3)]M_ab/(n−3)! = s_a+s_b,                           a≠b;
[r^(n−3)]M_aa/(n−3)! = C+2(s_a²−(n−1)).
```
Proof: for distinct ports m=n−2 is odd, top allowed r exponent is m−1, so the coefficient is (m−1)! times sum (S_ai+S_bi) over the core. The omitted port arcs cancel each other, leaving s_a+s_b. On the diagonal m=n−1, the next coefficient is (m−2)! times F_a²'s degree-two coefficient plus the sum of skew triple paths in the core. The latter gives +6 for a cyclic triple and −2 otherwise. For i,j in the core, the degree-two F_a² coefficient is 2(S_ai−S_aj)S_ij+2S_aiS_aj, while the skew triple on {a,i,j} contributes 2(S_ai−S_aj)S_ij−2S_aiS_aj. Difference: 4S_aiS_aj. Summing yields 2(s_a²−(n−1)); adding every triple gives C. This proves the full matrix formula.

Since sum s_a=0, summing the off-diagonal entries in row a recovers (n−2)s_a, after factoring (n−3)!. Thus the first possible off-diagonal coefficient recovers every named score, even without diagonal data. A transfer polynomial scalar for ALL r requires regularity, though regularity does not suffice (non-self-converse F21 warning). Specialization at one r can cancel the coefficient, explaining why the n=5 exceptional scalar examples need not be regular.

Trace consequence by sum s²=n(n²−1)/3−8c3:
```
tr([r^(n−3)]M)=(n−2)! (8c3−2 binom(n,3)).
```
In the archive's skew normalization S/2 the coefficient has skew degree two, hence divide by four: (n−2)!(2c3−binom(n,3)/2). In particular the unexplained constant is −(n−2)! binom(n,3)/2, giving −1/2, −30, −2100 at n3,5,7. This is an exact score-recovery result; it does not classify position-uniform boards or unmarked Hamilton counts.

## Replay
36 sampled labeled tournaments at each n=3,5,7. Enumerate each directed weighted path's polynomial via its arc products r+S_ij. Compute coefficient r^(n−3) by the two signed path splits for every ordered marked pair (including diagonal), compare to the formula, then compare traces. 2,988 exact matrix entries checked.

## Cross-archive lenses
[Finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) marks the score vector rather than a scalar average. [Support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) distinguishes named coefficients from aggregate count. [Level-11 modular clock uniqueness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md#8-t5-clock-uniqueness-and-the-witness-size-question) is another explicit inverse from a small register. [Fermat's marked moment inverse](https://github.com/eliottcassidy2000/each-problem/commit/769d3a86fe22e68fe41e3da9ff3b3995f2691c57) motivates recovering physical incidences: here the first nontrivial coefficient exactly recovers the named score vector, not all arcs. Next: invert further defects within a fixed score class.
