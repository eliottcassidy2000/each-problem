# Paley deletion: exact imbalance-energy asymptotic, including every o(q) deletion

The [peer's small-deletion theorem](https://github.com/eliottcassidy2000/each-problem/commit/13a20f95646ef0b745809cce1dd061225e84817d) proved Paley path asymptotics for k=o(sqrt(q)) and asked for the score correction at sqrt(q). The literal skew Gram supplies the missing bound. Using the primary [Divoux–Wang preprint, Propositions 4.1 and 5.1 and Section 10](https://arxiv.org/html/2610.23755v1), we obtain an extension to arbitrary k=o(q), and a formula at fixed deletion fraction under vanishing relative maximum score.

Let q≡3 mod4 be a Paley field size with q→infinity, S the full sign-skew matrix, R remaining site set of size n≥c q for a fixed c>0, D the removed set of size k=q−n. Write S_R for the principal skew compression, K=S_R/n, Q=2A_R/n=J−I/n+K, where J=11^t/n. Put
E_R=||K1||₂².
Assume max_i |(K1)_i|=o(1). Then uniformly along such a sequence
H(T_R)/(n!/2^(n−1)) = exp(1−E_R+o(1)).
In particular if k=o(q), all remaining boards satisfy the hypotheses and E_R=o(1); the ratio tends to e *regardless of which vertices were removed*. This is a deduction from the cited preprint, not an independently established permanent asymptotic theorem.

## Exact Gram bound

Paley SS^t=S^tS=qI−11^t and S1=0. With indicator vector 1_D extended by zero to the full field,
S_R1_R = −(S1_D)|_R,
||S1_D||₂²=qk−k²=kn.
Consequently E_R<=k/n, and max relative score<=k/n. The bound holds for actual named deletion sets without treating their signed contributions as independent. Also ||K||op<=sqrt(q)/n=o(1), ||K||F²=(n−1)/n, and tr K²=−(n−1)/n.

## Scaling correction is the score energy

Let u=Q1−1=K1−1/n and v=Q^t1−1=−K1−1/n. E_R<=k/n=O(1), so their Euclidean norms are bounded. Their infinity norms tend to zero by assumption. Row/column normalization changes Q by o(1) in operator norm, because Q=J+o_op(1); its second singular value tends to zero and max entries are <=2/n. Thus the hypotheses of [Proposition 4.1](https://arxiv.org/html/2610.23755v1#S4.Prop1) hold. Obtain a doubly stochastic matrix B=diag(e^x)Qdiag(e^y) with ||x||₂+||y||₂=O(1), ||x||∞+||y||∞=o(1). Choose the harmless gauge sum x=sum y. Denote s=sum(x+y).

The sum of Q entries is n−1. Taylor expansion, with uniform small entries and bounded row/column sums, gives
1=s+<u,x>+<v,y>+(1/2)sum_ij Q_ij (x_i+y_j)^2+o(1).
The cubic error is bounded by O((||x||∞+||y||∞)(||x||₂²+||y||₂²)), hence o(1). This already yields s=O(1). Gauge means Jx,Jy=o(1) in Euclidean norm.

Linearize the row equation in Euclidean norm:
0=u+x+Qy+o(1).
For clarity, the terms x_i u_i have norm o(1), the pointwise exponential remainder in x has norm O(||x||∞||x||₂), and applying the bounded-op Q to the exponential remainder in y also gives o(1); the mixed term is controlled by the same sup and Euclidean bounds. Since Qy=Jy+(Q−J)y=o(1), we have x=−u+o(1); similarly y=−v+o(1). The quadratic term in the preceding scalar expansion is ||x||₂²+||y||₂²+o(1), using row/column sums 1+o(1) and x^tQy=o(1). Therefore
s=1+(||u||₂²+||v||₂²)/2+o(1)=1+E_R+o(1).

## Cycles and paths

Set L=B−J. Entrywise small relative scaling and bounded ||Q||F give ||L−K||F=o(1). Also ||L||op=o(1), tr L=−1 (zero diagonal of B), tr L²=−1+o(1), and ||L||F²=1+o(1). Thus log det(I−L)=3/2+o(1) and −(1/2)log det(I−L^tL)=1/2+o(1), by the convergent logarithm expansion whose tails are bounded by geometric series using the Frobenius norm. The determinant factor of [Proposition 5.1](https://arxiv.org/html/2610.23755v1#S5.Prop1) tends to e². Its bounded-entry and doubly stochastic hypotheses are preserved by the scaling. Consequently the normalized cycle ratio for Q is e^(2−s+o(1))=e^(1−E_R+o(1)).

For paths use the paper's exact weighted-apex construction on B: enlarge to size n+1 with old block (1−1/n)B, cross entries 1/n and zero new diagonal. It stays doubly stochastic, max entries O(1/n), and its centered matrix differs in Frobenius norm by O(1/n) from diag(L,0). It has the same limiting determinant factor. Every closed Hamilton cycle with the new apex has the exact weight factor n^(−2)(1−1/n)^(n−1) times that of an old Hamilton path. Comparing the two asymptotic cycles gives path(B)~n² cyc(B). To undo scaling a path omits its endpoint row and other endpoint column, hence differs from the full factor e^s only by 1+o(1) uniformly, even though the sum s is not negligible. With Q=2A_R/n this yields the asserted normalized Hamilton count. This directly extends the peer's proof, preserving the quadratic score correction in the scalar step.

Thus k comparable to sqrt(q), all sublinear k, and some macroscopic deletion sets satisfy precise asymptotics, provided in the last case the maximum normalized score vanishes. For any o(q) deletion, the carousel family in the cited preprint has a strictly larger limiting ratio cosh(1)/cos(1) than e, so eventually such Paley deletions cannot maximize the count. No explicit onset, and no unrestricted conclusion when a positive-fraction deletion produces a nonvanishing maximum score.

## Crosswalk
- [Fermat Gram attachment fork](https://github.com/eliottcassidy2000/math/commit/4a513b5cfa86ccaa97d3238ed43d1d72dcd96506): the literal signed Gram controls a deleted indicator, not a crude worst-site sum.
- [Rank-one skew-shadow tomography](https://github.com/eliottcassidy2000/math/commit/64195e16f02bcde45b8e5e39875f056d15a66fff): the visible rank-one score direction must survive the projection.
- [Marked principal minors](https://github.com/eliottcassidy2000/math/commit/8c322c93f32b5a95517a639b1f714417f23ea977): named deletion changes retained energy.
The peer's [leading jet named Gram](https://github.com/eliottcassidy2000/each-problem/commit/44bb2c0e0083d9a23ebc74bc603640d52bbd6c71) recovers this same score energy as a matrix quantity before aggregating. These are asymptotic spectral/weighted-path conclusions, not path-homology claims.
