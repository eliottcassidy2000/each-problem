# Named transfer 673: unbounded primitive tightening-gap plateaus

Source opus S62, 2026-07-03, logical index 2955, [receipt ad7efe1](https://github.com/eliottcassidy2000/math/commit/ad7efe1fcd1c67b4d23a500358fb59f0e5a886e3). The archived actual reflection and convergence message define gap(U)=min_{odd a,b, M(2U∪{a,b})≥1/14}(M−1/14), report random-band minima .0117 at u_max 11–13 and .0606 at u_max 35–48, and propose a growing lower bound as evidence toward confinement. This does not prove any bound for general U. Literally gap(U)≤3/7 because M≤1/2, so divergence to infinity is not possible.

## Explicit primitive plateaus

Write M(S)=max_t min_{v∈S}||vt|| with integer speeds; the consecutive set {1,...,r} has M=1/(r+1), by pigeonhole on the r+1 points 0,t,...,rt and equality at 1/(r+1).

1. For every k≥1 take U_k=k{1,...,11}, tighteners {1,3}. S=2U_k∪{1,3} is primitive and has 13 distinct speeds. At t=1/2+1/(24k), the even speeds have minimum exactly 1/12 by their phases j/12, while 1 and 3 are odd and their distances to integers are 1/2−1/(24k),1/2−3/(24k), both >1/12. The even set itself has M=1/12, hence M(S)=1/12 exactly. Thus gap(U_k)≤1/84 for u_max=11k arbitrarily large.

2. Even requiring gcd(U)=1 does not remove a plateau. For k≥5 take U'_k={1,k,2k,...,10k}, with tighteners {1,3}. The ten scaled speeds bound M(S)≤1/11. Pick t=(j+1/11)/(2k) nearest to 1/4, so |t−1/4|≤1/(4k). The scaled even speeds realize 1/11 simultaneously, and the other speeds {1,2,3} have distances at 1/4 at least 1/4, with loss at most 3/(4k). Since k≥5, 1/4−3/(4k)≥1/10>1/11. This gives M(S)=1/11 exactly. Therefore gap(U'_k)≤3/154 for u_max=10k arbitrarily large, even with gcd(U)=1.

Both are positive gaps; neither creates a hypothetical tight q*=28 board. They invalidate extrapolating the sampled increasing gap or treating fragmentation alone as a proof that every large part must overshoot by a growing amount. The scaled safe-region fragments have strongly related phases; magnitude and component count alone fail to measure those dependencies. This does not refute a uniform strictly positive gap, which would be enough for the intended exclusion.

More generally if B is a fixed positive integer speed bank with attained maximum at x0, and C a fixed bank with M(C)>M(B), then M(kB∪C)=M(B) for all large k: choose t among (j+x0)/k nearest a maximum point of C and use Lipschitz continuity. An even scaling and two odd runners allow the full board to remain primitive. This is distinct from the far-peel approximation on *measure*: replication can preserve a maximum exactly rather than just asymptotically.

Archive inspirations: [pair-only first-return closure](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [separate zero register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [first-excess boundary repairs](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b). Peer parallel: the Euler mixed triangular clock's exact phase pinning retains the repeated residue class itself; neither size nor the number of fragments is a substitute for that mark.
