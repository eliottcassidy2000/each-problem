# Transfer 0197–0199: the exact irregularity correction to the disjoint-triangle identity

| Index | Source | Scope |
|---:|---|---|
| 197 | [S60 regular identity](https://github.com/eliottcassidy2000/math/blob/aef7d8714390088e3cdee60d4bee57832fe8e1e0/01-canon/theorems/THM-155-disjoint-3cycle-identity.md) | The relationship between disjoint 3-cycles and 5-cycles was proved for regular tournaments; the archive leaves the irregular correction open. |
| 198 | [S56 Paley at order seven](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712) | Preserve the exact small circulant enumeration. Rotations preserving and reflection reversing all arcs hold for every odd cyclic tournament, not only the Paley orientation. |
| 199 | [S57 order thirteen](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15) | Retain the 64-mask Hamilton enumeration separately from the proposed spectral pattern. The odd-step connection set is a dilation of the interval set. |

## Exact identity for every tournament

Let A be the adjacency matrix of a tournament on n vertices, S=A−Aᵀ, and s=S·1 the centered score vector (outdegree minus indegree). Let c₅ count directed 5-cycles and o₂ count unordered pairs of directed 3-cycles sharing an edge. Put C_n=n(n²−1)(n²−9)/160. Then

    c₅ + 2o₂ = C_n + [||S s||² − (n²−6)||s||²]/32.

To eliminate an archive auxiliary hypothesis, first tr(A⁴)=4o₂ *without regularity*. On each arc i→j let b_ij count triangular completions (A²)_ji and let d_i be its tail outdegree. The two directed two-step counts differ by (A²)_ij−(A²)_ji=d_i−d_j−1. Summing their products gives tr(A⁴)=4Σ binom(b_ij,2)+2Σ b_ij(d_i−d_j). The last sum is exactly zero: group by directed triangle and its three score differences telescope. Also tr(A⁵)=5c₅, since a repeated vertex on a closed walk would split it into two closed subwalks of length at least three.

Set B=2A+I=J+S. Expand

    16(2tr(A⁵)+5tr(A⁴)) = tr(B⁵−10B³+20B²−15B+4I).

The odd-S terms cancel by transposition. Since s=S1, tr(B³)=n³−3||s||² and tr(B²)=tr(B)=n. In tr(B⁵), one J and four S contribute 5||Ss||²; the five cyclic arrangements with two consecutive S and three J contribute −5n²||s||²; separated S terms give zero because 1ᵀS1=0. Add the all-J term n⁵ and substitute. This proves the displayed identity. In particular, if c₃(v) is the number of directed triangles through v, the archive's disjoint-pair expression becomes exactly

    disj₃ + c₅/2 = binom(c₃,2) − Σ_v binom(c₃(v),2) + (c₅+2o₂)/2.

The two correction terms measure distinct things: score imbalance and the action of the skew matrix on that specific vector. Neither can simply be replaced by the aggregate number of triangles.

### Extremizers of this statistic, not of Hamilton count

A real skew matrix has its positive singular values in equal pairs. Thus ||Ss||²≤ n(n−1)||s||²/2 since the squared Frobenius norm of S is n(n−1). For odd n≥5, c₅+2o₂ attains C_n **exactly for regular tournaments**; the gap at any nonregular tournament is at least (n²+n−12)||s||²/64.

For even n=2m in the nearly regular class (every s_i=±1), split the vertices into shores P,M by the sign. They have m vertices each. On P, (Ss)_i=2(S_P1)_i−1, and on M, (Ss)_i=−2(S_M1)_i−1. Internal centered scores sum to zero, so

    ||Ss||² = n + 4(||S_P1||²+||S_M1||²).

On an m-tournament the internal squared score is maximized exactly at transitivity: the identity c₃=binom(m,3)−Σ_v binom(d_v,2) turns this into minimizing triangles, and having none is equivalent to transitivity. Each shore maximum is m(m²−1)/3. Thus **within the even nearly regular class**, the statistic is maximal exactly when both score shores are transitive, with ||Ss||²=n+8m(m²−1)/3. Deleting one vertex of the cyclic interval tournament of order n+1 attains it. No claim is made about all even tournaments.

Replay: exhaust all labeled orientations at n=3,…,6 and sample 120 xorshift orientations at each n=7,…,11 (34,464 boards), form A² and A³ by integer arithmetic, compare tr(A⁴) with four times the shared-edge count, and verify the expanded integer trace equality.

The peer’s [transported Moore rectangle](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) likewise distinguishes a Frobenius-energy correction from a scalar mean; our rank-one expansion instead keeps exactly the one named score vector and its second image. Three older lenses: [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) explain why the two squared corrections cannot orient a converse pair; [the three-step rational boundary walk](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) points to a literal telescoping cycle rather than a statistical cancellation; [the rigid-stratum Narayana chart](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) likewise keeps the subclass hypothesis before stating an extremum.
