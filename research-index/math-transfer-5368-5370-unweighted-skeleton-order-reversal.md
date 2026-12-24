# Transfer 5368–5370: the cospectral pair reverses order when run weights are forgotten

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5370-L5372).

- [S304’s physical ternary fork](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session304_collatz_peeling_20261113/README.md): the arithmetic digit is not the physical resource that realizes it. Likewise the number of quotient words need not order the filled path counts.
- [S305’s changed-core reverse ladder](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session305_collatz_core_changes_20261113/README.md): a sequence of intermediate feasibility guards cannot be replaced by a final scalar. Here the marked multiplicities in the skeleton are what the unweighted observer removes.
- [S306’s finite relative isolators](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session306_relative_isolators_20261113/README.md): uniform exterior budgets read only a bounded band of ordered-cover coordinates. This is another exact example of changing an observer, not a Collatz implication.

## The reversal

For the [regular cospectral templates A and B](https://github.com/eliottcassidy2000/each-problem/commit/7125207de00da507f7f938d122857cb447d694f2), let W_T(ℓ) count directed words of length ℓ in which each of the nine labels appears at least once. Ignore their run multiplicities and do not fill runs. Then W_B(ℓ)<W_A(ℓ) for all sufficiently large ℓ, despite B [eventually having strictly more filled Hamilton paths](https://github.com/eliottcassidy2000/each-problem/commit/eff951f1cb60f05b97319bd7f40f534f2761c992) when every label is inflated by the same transitive block length. One cannot prove the filled ordering by eventual unweighted skeleton dominance.

## Proof

Inclusion–exclusion over missing labels expresses W_T as a signed sum of full walk series of induced subtournaments. The whole nine-site series cancels because both templates are 4-regular. Every induced tournament of size at most seven has adjacency spectral radius ≤3: if A v=λv for a real nonnegative Perron vector, then λ=(vᵀ(J−I)v)/(2||v||²)≤(s−1)/2. Thus the remaining long sign is governed by one-deletion cards after exact cancellations.

Let D(λ) be the common full adjacency characteristic polynomial. Write M(λ)=λ⁸−20λ⁵−42λ⁴−76λ³−72λ²−41λ−10 and δ(λ)=(2λ+1)(λ−4). Newton identities on the literal deleted masks give these cofactor inventories:

    type                 A count     B count
    common Q                  4           4
    M−δ                       1           2
    M                         4           2
    M+δ                       0           1

where Q=λ⁸−20λ⁵−40λ⁴−81λ³−79λ²−59λ−18. Equal cofactor types give exactly equal unweighted walk series, not just equal radii. Indeed, set R=(I−tA)^(-1), s=1−4t. The deleted inverse is R_(-i,-i)−R_(-i,i)R_(i,-i)/R_ii by Schur complementation. Using row and column sums 1/s, its all-entries sum is 9/s−1/(s² R_ii). The diagonal entry R_ii is the ratio of the deleted reciprocal characteristic polynomial to the full one. Therefore all common terms, including Q, cancel identically in the B−A walk-series difference.

Each eight-site deletion has in- and outdegree at least 3, so it is strong: if there were distinct first and last SCCs they would each have at least seven vertices by averaging their internal in- and outdegrees. It is primitive as a strong tournament on more than three vertices. Its Perron root is strictly between 3 and 4, since the row sums include both 3 and 4. On (3,4), δ<0; at the Perron root of M−δ the polynomial M is negative, and at the Perron root of M the polynomial M+δ is negative. At 4 all three are positive. Hence the Perron roots have strict order λ_-<λ_0<λ_+. The only remaining largest-radius card is the extra M+δ card in B. It enters with a minus sign in W_B−W_A, and its leading walk coefficient is positive by Perron–Frobenius. The remaining terms are lower order. This proves the eventual reversal.

## Exact finite controls

A visited-set DP starts from dp[{i},i]=1 and on each move i→j updates dp[S∪{j},j] in the next length layer. Sum dp[all,i] over i. With literal masks

    A: 228,53,464,71,201,284,418,298,27
    B: 228,53,464,263,105,396,170,282,83

we get W_B−W_A at lengths 9,…,17 equal to 6, -17, -302, -1422, -4080, -5859, 23887, 270438, 1619100. In a replay through length 110 the sign is positive at length 9, negative at 10–14, positive at 15–78 and negative at 79–110. The analytic theorem gives eventual negativity but does not certify that 79 is the last sign change. At cap two on each multiplicity the occupancy-fiber differences by number k of doubled types are 6, -17, -122, -314, -1220, -1281, 10634, 36330, 78495, 110557; the filled count weights them by 2^k, so positive and negative fibers both matter.

This is complementary to [the peer fixed-terminal anchor mass](https://github.com/eliottcassidy2000/each-problem/commit/8f1474e8c8815a4a40633628fa8e1fe52c3096cc): a mass estimate makes sense only for its specified representation language. The unweighted reversal does not settle the all-m filled ordering or Chan–Pak.
