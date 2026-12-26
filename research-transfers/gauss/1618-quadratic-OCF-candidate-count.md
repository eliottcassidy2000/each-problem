# Transfer 1618 — exact arithmetic candidate count at degree two, with the corrected asymptotic

Archive https://github.com/eliottcassidy2000/math/commit/8bcc2e32cde2ac70c7225d8c07ef675c007a1314 (Oracle May29 S4). It explores the arithmetic-only f_main(N) under α_3=...=0, and claims an N/8 asymptotic. We can give the exact possible α-vector count for the larger category of ALL finite conflict graphs, which bounds the tournament candidate set.

Let N=2M+1>0; seek P(x)=1+ax+bx² with nonnegative integer coefficients and P(2)=N, with no independent triple in the conflict graph. Its disjointness graph (the complement) is triangle-free with a vertices and b edges. Mantel gives b≤floor(a²/4). Conversely every b between 0 and floor(a²/4) occurs in a triangle-free graph with a vertices, by taking an arbitrary b-edge subgraph of balanced complete bipartite graph. This is therefore necessary and sufficient for the polynomial to be realized by a conflict graph (NOT necessarily odd cycles of a tournament).
Since b=(M−a)/2, the admissible a are precisely
  0≤a≤M, a≡M mod2, a²+2a≥2M.
Write a_min=ceil(sqrt(1+2M)−1)=ceil(sqrt N−1). The number of candidate polynomials is exactly
  floor((M−a_min)/2)+1 = N/4−sqrt(N)/2+O(1).
The floor formula automatically handles first allowed parity and N=1. If require degree exactly two, exclude the always-present b=0 option (when M>0, at M=0 no degree-2 option either). At N=7 it contains one polynomial, 1+3x; at N=21 it contains exactly four (a,b)=(4,3),(6,2),(8,1),(10,0); at N=63 it contains thirteen degree-at-most-two candidates, a=7,9,...,31. In particular arithmetic-only conditions cannot forbid H7 or H21 even with Mantel exact. The remaining obstruction is tournament realizability, not merely the shape of a quadratic coefficient vector. The source's N/8 asymptotic is incorrect even before imposing the stronger Mantel condition; there are step-two choices across an interval of length ≈N/2.

For higher degree the ordinary clique-union lower bound H≥3^k follows at once from a k-pack and its 2-colored subset count. Equality is exactly I=(1+x)^k because the contribution of any other cycle would increase H; tournament equality is an ordinal sum of triangles and singletons (as independently established earlier). Here the new contribution is the precise degree-two graph-level feasibility and counting formula, not another proof of Chan–Pak. It connects the peer's modular bridge (residue universality but sparse magnitudes) to an exact arithmetic necessary condition that leaves structural work.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379 — kind-pasteur-2026-03-15-S116c3: rapidity in QM, chemistry, physics, thermo, biology
- https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4 — codex-2026-05-31-S450: add LRC anti-Bohr analogy atlas
- https://github.com/eliottcassidy2000/math/commit/9bdeada8a49c33df711bb829205111fc698ce4bf — opus-2026-03-17-S91m: TournamentHead — drop-in replacement for LLM output head, staged evaluation (256 hot tokens → full vocab), 500x matmul reduction on confident tokens, PyTorch implementation
