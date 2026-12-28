# Exactly two-thirds transitive triples: all orders and deletion rigidity

Source [S18t](https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae29599c4830d5034ce5849ad9f30d) notes that an eleven-site regular tournament has transitive-triple fraction 2/3. The following exact structural statements identify the finite score and deletion mechanism. No causal connection to the reported neural-network layer ratio or a modular generator ratio is assumed.

**Theorem 1.** A tournament of order n>=3 has exactly two-thirds of its triples transitive iff one of the following holds:
- n=9 and its score multiset is 3,3,4,4,4,4,4,5,5;
- n=10 and its score multiset is five 4s and five 5s;
- n=11 and it is regular.

Proof. Let d_i be outdegree and t_i=2d_i−(n−1). Since each transitive triple is counted exactly once by its winner, its count equals Σ binom(d_i,2). The mean score is (n−1)/2, and Σ t_i=0. Expanding gives transitive count n(n−1)(n−3)/8+Σ t_i²/8. Equality to (2/3)binom(n,3) requires
[
\sum_i t_i^2=\frac{n(n-1)(11-n)}9.
]
In particular n<=11. For 3<=n<=8 the right hand side is nonintegral (direct check); at 9,10,11 it is 16,10,0 respectively. At n=9 the t_i are even and sum zero; sum of squares 16 forces two +2 and two −2, all others zero (a lone ±4 cannot sum to zero). At 10 all t_i are odd, so each is ±1 and there are five of each sign. At 11 they all vanish. Conversely these multisets give the displayed equality. All three occur by deleting zero, one or two sites from the Paley tournament on 11 vertices (step set {1,3,4,5,9} mod 11); the two-deletion counts follow from the next theorem, or from its two common out- and two common in-neighbors per pair.

**Theorem 2 (deletion rigidity).** For n>=5 the transitive-triple fraction is unchanged after *every* pair of vertex deletions iff the tournament is transitive or doubly regular. Every doubly regular tournament also preserves that fraction after each single deletion.

Proof. Let C be the number of directed cyclic triples, C_i those containing vertex i, and C_ij those containing both. Equality of the fractions after every pair of deletions implies all values C−C_i−C_j+C_ij are equal. Sum over j!=i. Since Σ C_i=3C and Σ_(j!=i) C_ij=2C_i, the sum equals (n−4)(C−C_i). Thus n>=5 forces every C_i equal and then C_ij is a uniform λ. If λ=0, C=0 and the tournament is transitive (any directed cycle in a tournament contains a directed triangle). Otherwise each outgoing edge from i and each incoming edge from i occurs in λ cyclic triples, each cyclic triple through i using one of each. Hence λ d_i=λ(n−1−d_i); all scores are (n−1)/2. For an arc i→j, among the out-neighbors of j exactly λ beat i, the rest are common out-neighbors of i,j. Hence the common out-neighbor count is constant m−λ (m=(n−1)/2). This is the doubly regular condition. Its cyclic pair incidence is λ=(n+1)/4 by either counting or the regular transitive-triple formula. Conversely doubly regularity gives this constant cyclic pair incidence and hence constant vertex incidence. Deleting any single vertex or pair leaves a constant cyclic fraction, which must equal the original by averaging all deletion cards. Transitive boards are immediate.

For n>11 no score choice makes the transitive fraction 2/3. In particular the 9→10→11 Paley deletion chain exhibits the exact constant with three distinct score types; the pair-incidence design, not the abstract generator orders, explains its retention.

Three lenses: [S18t two-thirds](https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae32399c4830d5034ce5849ad9f30d), [score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [literal deletion rank](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The peer's [degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) is a useful caution that a uniform lower-order deck need not read higher Hamilton structures.
