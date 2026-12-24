# S284: random external-interface width concentrates in two levels

Cauchy session 162. Frozen [S284 extension theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/extension/PROOF.md) proves deterministic birthday k+2^k for a disjoint shattered boundary. We establish its typical scale in a uniform labeled tournament, keeping actual boundary and witness pools separate.

Let W_n be the largest k for which some k-set B realizes all q=2^k orientation signatures on vertices outside B. Put x=q exp(−n/q), all logarithms natural unless labeled. Assume q=Θ(n/log n). For fixed ε∈(0,1), if x≤(1−ε)log n then P(W_n≥k)→1; if x≥(1+ε)k log n then P(W_n≥k)→0. Consequently, writing k0=max{k≥1:2^k log(2^k)≤n}, W_n∈{k0,k0+1} with probability tending to one. In particular W_n=log₂n−log₂log n+O(1). The deterministic birthday and typical threshold differ by a coupon-collection logarithm. This is a two-level band, not the exact probability split.

## Fixed boundary
Every exterior vertex has an independent uniform q-symbol signature. For m witnesses the success probability p(q,m)=q^(−m)Σ_(j=0)^q(−1)^j binom(q,j)(q−j)^m=q!S(m,q)/q^m. Poissonizing the witness count with mean λ gives independent Poisson(λ/q) symbol occupancies, hence exact success probability (1−exp(−λ/q))^q.

## Upper: all possible boundary choices
Take m=n−k, λ=m+sqrt(n)log n. A Poisson(λ) count exceeds m with probability tending to one by Chebyshev. Monotonicity of success in m gives p(q,m)≤2(1−exp(−λ/q))^q≤2exp(−q exp(−λ/q)) for large n. Since λ−n=o(q), the exponent is x(1+o(1)). Union over at most n^k choices bounds success by 2exp(k log n−(1+o(1))x)→0 under the upper hypothesis. No overlapping-boundary independence is assumed.

## Lower: named disjoint bank, common witness pool
Choose t=floor(n/(k log³n)) disjoint candidate k-sets and use the remaining w=n−kt vertices as the common witness pool. The t successes are genuinely independent because their cross-arc coordinate sets are disjoint. Put λ=w−sqrt(n)log n. Monotonicity gives p(q,w)≥(1−exp(−λ/q))^q−P(Poisson(λ)>w). The elementary exponential-moment upper-tail bound is exp(−d²/(2(λ+d))) at excess d≥0 (optimize mgf and use (1+u)log(1+u)−u≥u²/(2(1+u))), so the subtraction is exp(−Ω(log²n)). Again n−λ=o(q). If x≤(1−ε)log n then q exp(−λ/q)≤(1−ε/2)log n for large n after slightly shrinking ε, and q exp(−2λ/q)=o(1). Thus for sufficiently large n the success probability is at least (1/2)n^(−1+ε/3), while t=Θ(n/log⁴n). Probability of all failures is at most exp(−t p)→0. Each success is an actual externally shattered boundary in the original tournament.

## Two-level band
At k0, x≤1. At k0+2, q=4·2^k0 and maximality implies n<(q/2)log(q/2), so x>sqrt(2q)≫k log n. The two bounds apply. Width is monotone in boundary dimension: projecting the same external witnesses onto a smaller subset retains every signature. This proves the band. A one-level law in the near-threshold window still needs rare-event covariance estimates for overlapping boundaries, not independent trials on all n^k choices.

## Exact controls and crosswalk
Independent integer occupancy transitions A_(m+1,j)=j A_(m,j)+(q−j+1)A_(m,j−1), initialized A_(0,0)=1, and alternating inclusion-exclusion coincide in all 384 BigInt checks at q=2,4,…,64 and 0≤m≤3q. The proof establishes asymptotics; no finite approximation substituted for it.

S273 planted rare symmetry tracks candidate-boundary dependence, S283 sparse rank fracture distinguishes expectation from typical behavior, and S268 ECA histogram collisions warn against discarding named bits. Hardy's [S292 modular-tree uniqueness](https://github.com/eliottcassidy2000/each-problem/commit/0612e1b7b97d2d85df8ac9b7910b5c6d6fc1fe55) has genuine independence only after exposing disjoint supports. This applies to uniform labeled tournaments, not uniform A000568 classes or the entire Chan–Pak search.
