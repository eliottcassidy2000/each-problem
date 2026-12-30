# Sharp continuous and quantized Fourier floors; exact tie spectrum (S539o)

Transfer 1829: [Oracle S539o](https://github.com/eliottcassidy2000/math/commit/bcf8bb6eff4e1281934291b740bbe0e819f02442). Independently audited by arithmetic_bridges. The exact continuous result below is a frame/Dirichlet argument and does not require a Lonely Runner hypothesis until its equality/stability statements. No unrestricted LRC proof.

## Tie spectrum correction

For n points including observer 0, ties are circular pair distances strictly <1/n. Zero ties occurs exactly at the regular n-gon: all cyclic gaps must be at least 1/n and sum to 1, so all equal. Pigeonhole forces a tie only off this equality. Thus the archive's claimed impossible zero-tie slice is actually the tight AP wall.

Every tie count 0≤k≤binom(n,2) is attainable across integer-speed banks. Write k=binom(m,2)+r, 0≤r<m, or take a full n-clique at the top. Make a clique m with one extra vertex adjacent to exactly r chosen clique vertices, and remaining vertices isolated. This is a unit interval graph: put the chosen clique vertices at 1/2, the other clique vertices at0, the extra at5/4, use strict distance threshold1 and place isolates far away. The exact [S535o proper interval menu theorem](https://github.com/eliottcassidy2000/each-problem/commit/9852379e751a8cab8e06c2f1d315c7eff67c2a23) realizes the graph, including rational phases. Repeating with n−1 vertices and a separate isolated observer gives every k≤binom(n−1,2) at closed lonely times. At *strict* lonely times the exact tie range is 1..binom(n−1,2): zero ties would force the regular polygon, and each nonempty graph with an isolated observer has an open strict realization by S535o's margin construction. This is existential over banks, not every-bank visitation.

## Sharp continuous frequency floor and equality

For n−1 phases x_1,...,x_(n−1), define S_m=Σ_j exp(2πim x_j) and M=max_{1≤m≤n−1}|S_m|. Then M≥1, with equality iff the phases are n−1 distinct sites of a rotated regular n-gon.

Proof. Set V_{j,k}=exp(2πik x_j), j=1,...,n−1 and k=0,...,n−1. VV* has diagonal n. Consequently
||V*V||_F²=||VV*||_F²≥(n−1)n².
On the other hand, the exact column Gram calculation is
||V*V||_F²=n(n−1)²+2Σ_{m=1}^{n−1}(n−m)|S_m|²≤n(n−1)²+n(n−1)M².
Comparison gives M²≥1. Equality forces VV*=nI, so any distinct row pair has finite geometric sum zero. Their phase ratio must be a nontrivial nth root. This places all n−1 distinct phases on one rotated n-gon; conversely such a missing-site grid has |S_m|=1 for every indicated m by subtracting the omitted phase from the zero full-grid sum.

If the observer is lonely (closed threshold), its gap among the n−1 runner positions has length at least 2/n. At equality M=1 the sole gap of length 2/n is the missing-site gap, and the observer must be its midpoint. Therefore equality at lonely times forces the canonical x_i∈{1/n,...,(n−1)/n}, up to permutation. In particular strict loneliness implies M>1, but there is no larger uniform bound for strict loneliness, since the nonobserver grid positions can approach the safe wall continuously from the interior. Such lists are realizable by integer speed banks by clearing denominators.

## Quantitative stability near equality

Put E=n(n−1)(M²−1). The same norm calculation gives ||VV*−nI||_F²≤E. Suppose E<1, write η=sqrt(E/2), α=arcsin(η)/π<1/4. Every offdiagonal Dirichlet sum |D_n(Δ)|≤η since the conjugate pair contributes twice its square. Hence |sin(π nΔ)|≤η and dist(nΔ,ℤ)≤α. Anchor at x_1: every phase is within α/n of a rotated n-grid point. Two phases cannot round to the same grid point; their separation would be ≤2α/n<1/(2n), where the Dirichlet bound is |D_n(Δ)|≥2n/π>η (also at coincident phases by continuity), using sin(πn||Δ||)≥2n||Δ|| and sin(π||Δ||)≤π||Δ||.

Thus n−1 occupied grid points are distinct and exactly one is missing. At a closed lonely configuration, let θ be the grid point nearest observer0. Its distance is at most 1/(2n), so it cannot be matched to a runner within α/n while keeping the runner ≥1/n away; θ must be missing. Its grid neighbor toward the other side of zero is occupied and at distance 1/n−||θ||. Safety of that runner implies ||θ||≤α/n. Consequently after permuting runners, every actual phase is within 2α/n of the fixed observer-centered grid with zero omitted. This is a quantitative regular-polygon stability theorem.

## Quantized frequency floor (a different register)

For strict lonely times, n≥3, the half-open occupancy vector c has c_0=c_(n−1)=0, Σc=n−1. The n−2 available cells minimize sum c_k² by using one double and the remaining n−3 cells singly; min n+1. The DFT Q_m=Σ_k c_k exp(−2πimk/n) has Q_0=n−1. Parseval gives
Σ_{m=1}^{n−1}|Q_m|²=nΣc²−(n−1)²≥3n−1,
hence max_{m≠0}|Q_m|≥sqrt((3n−1)/(n−1)).
Energy equality occurs precisely at the one-double profile and is realizable at strict lonely times by [S536o's exact occupancy menu](https://github.com/eliottcassidy2000/each-problem/commit/0a6d97cde061f49b46602a0f8a2163fb2ec9de76). At the regular closed wall c=(0,1,...,1) instead, quantized energy is n−1, matching the continuous equality floor. The distinct energy jump is a consequence of the endpoint convention, not a discontinuity of the continuous Fourier sums. Thus neither sampled average max nor an unmarked largest gap provides the claimed sharper continuous uncertainty bound.

Connections: S535o's cut and exact equality wall, S536o's quantized DFT/boundary correction, S538o's absolute threshold loss under scaling. The continuous frame reads rigidity, the discrete DFT reads occupancy concentration, and tie counts read the local threshold relation. They are complementary, not interchangeable.
