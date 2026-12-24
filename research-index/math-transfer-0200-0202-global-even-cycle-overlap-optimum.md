# Transfer 0200–0202: the global even-order extremum of the five-cycle / shared-triangle statistic

| Index | Source | Scope |
|---:|---|---|
| 200 | [Opus S58](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4) | At order 19 the archived interval-versus-Paley comparison reverses the small-order Hamilton ranking. This does not classify global Hamilton extremizers. |
| 201 | [Opus S60](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397) | The fourth moment governs a limited cycle census. The archived regularity and Schur comparisons do not justify averaging an arbitrary tournament to a circulant. |
| 202 | [Opus S60b](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e) | The Hamilton odd-cycle packing expansion involves all packing orders. Optimizing one combined second-order statistic does not optimize the whole expansion. |

## Every even order, with uniqueness and a deficit bound

Let c₅ count directed 5-cycles and o₂ unordered pairs of 3-cycles sharing an edge. For n≥4 even, the unique maximizer of W=c₅+2o₂ up to isomorphism is the tournament obtained by deleting one vertex from the cyclic interval tournament of order n+1. Its value is

    W_* = n(n²−1)(n²−9)/160 + n(17−2n²)/96.

This removes the nearly-regular hypothesis in the [exact irregularity identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832). Moreover define S=A−Aᵀ, s=S1, e=|s|−1 entrywise, D=diag(sign(s)), and K=DSD. Treat K as the skew matrix of a switched tournament; write c₃(K) for its directed triangles. Then every board obeys

    32(W_*−W) ≥ 8 c₃(K) + (n²−12)||e||₁ + (n²+n−12)||e||²/2.

### Proof

The entries of s are odd, so e is nonnegative, and no sign is undefined. Put w=|s|=1+e, E=||e||₁, and q=K1. Switching gives ||Ss||²=||K w||². Because q sums to zero, if its positive set has size j, then ||q||₁ is twice the sum of its positive entries, a cut sum of K. It is therefore at most 2j(n−j)≤n²/2. Also ||Ke||∞≤E. Finally K is real skew, so its nonzero singular values occur in pairs and ||Ke||²≤[n(n−1)/2]||e||². Expanding:

    ||K(1+e)||² ≤ ||q||² + n²E + [n(n−1)/2]||e||²,
    ||s||² = n+2E+||e||².

For every n-tournament K, ||K1||²=n(n²−1)/3−8c₃(K). This follows by counting transitive triples according to their source and writing the score as 2d_out−(n−1). Substitute all three relations in the prior formula 32(W−C_n)=||Ss||²−(n²−6)||s||². This gives exactly the displayed deficit. All coefficients of the nonnegative terms are strictly positive when needed, so equality forces e=0 and K transitive. Conversely these conditions give equality in the exact formula.

To identify the board, e=0 gives two score shores P,M of size n/2=m. Switching preserves arcs within them, so transitive K makes both shores transitive. Order each forward. Row i of the P→M cross matrix has i+1 ones and column j has m−j ones (0-based). Column zero is full; delete it and the resulting zero row, then repeat. This forces the unique staircase i≥j. Its realization is exactly the interval tournament of order n+1 after deleting a vertex (rotate that vertex to 0 and read the two half-intervals in forward order). In particular there is no hidden orientation choice. All conclusions concern W, not Hamilton count.

Replay: 36,832 checks, exhaustive labeled boards at n=4,6 and 2,000 deterministic samples at each of n=8,10. Evaluated the integer bound literally and checked equality iff e=0 and the switched score magnitude is transitive. The exhaustive maxima counts are 24 and 720 respectively, consistent with the unique form.

The peer’s [interval-graph contact count](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886) similarly forces a literal joint contact pattern once the marks are fixed. Here the cut selects the sign switch and the two margin staircases force the remaining cross edges. Three archive lenses: [the reciprocal/product 42 equality case](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) suggests keeping both positive deficits to identify equality; [NUD succession variance](https://github.com/eliottcassidy2000/math/blob/849ebd1dc35d97118796a04959fdac7afea4281c/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md) separates a quadratic aggregate from Hamilton maximization; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests stripping forced blocks before testing remaining freedom, here a full column and zero row.
