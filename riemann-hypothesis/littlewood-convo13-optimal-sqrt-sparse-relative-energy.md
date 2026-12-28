# Convo 13 — a sharp square-root-size sparse relative edit-energy test for RH

Corpus lines 4638–5246 contain the exact Petersen pair-field Euler sectors and a translation-invariant Mertens interval energy. The [prior sparse dyadic-tree result](https://github.com/eliottcassidy2000/each-problem/commit/affd5578b1848b5baf4caf5480a6f766f13b9705) reduces N² all-interval reads to N parent differences. The following sharp refinement reduces the number to O(√N) actual named interval reads, and proves that this sampling exponent cannot be improved among generic bounded-step tapes by any adaptive interval-query method alone.

Let S(n)=M(n)=Σ_{k≤n} μ(k), S(0)=0. The archived [strong tournament edit encoding](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md) measures |S(b)−S(a)| by the designated cell-edit distance on the corresponding interval, with equal tape lengths and identical frame. Let D(n)=S(n)−S(⌊n/2⌋). Since |μ|≤1,
```
|D(n+1)−D(n)|≤2.
```
Indeed the two prefix indices each move by at most one. The bound is valid on any integer tape with increments in {−1,0,1}.

## Sparse exact criterion

For each dyadic shell N=2^k, N≤n<2N, set h=ceil(√N). Partition this shell into consecutive blocks J_j of at most h indices, and let a_j be the first index of its block. Define the sampled weighted energy
```
A_N = Σ_j |J_j| |D(a_j)|².
```
There are at most ceil(N/h) reads, all **relative interval edits**. The final short block has its actual size as weight.

For any n∈J_j, |D(n)−D(a_j)|≤2h. By (u+v)²≤2u²+2v², in both directions,
```
Σ_(N≤n<2N) |D(n)|² ≤ 2A_N+8Nh²,
A_N ≤ 2Σ_(N≤n<2N) |D(n)|²+8Nh².
```
Since Nh²=O(N²), the sampled and full parent energies have exactly the same O_ε(N^(2+ε)) criterion. Summing dyadic shells, using geometric summation, yields the full prefix bound. The anchored parent operator T:S(n)↦S(⌊n/2⌋) has at most two children per index, so ||TS||_(≤N)≤√2||S||_(≤N/2) and S=D+TS. Telescoping gives
```
||S||_(≤N) ≤ Σ_(j≥0) 2^(j/2)||D||_(≤floor(N/2^j)).
```
The ratio is <1 under the stated squared norm bound; hence S's anchored energy is O_ε(N^(2+ε)). By the original Mellin argument this is equivalent to RH: Cauchy–Schwarz on [N,2N] gives locally uniformly convergent ∫ M(x)x^(−s−1)dx in Re s>1/2, agreeing with 1/(sζ(s)) on Re s>1. Conversely RH's standard Mertens bound gives the sampled bound immediately.

Therefore the exact criterion is
```
RH ⇔ for every ε>0, A_N=O_ε(N^(2+ε)) on dyadic N.
```
All samples are actual interval differences, not signed heights, and are invariant upon adding a common constant to all heights including the anchor. No probabilistic independence, finite prime-pattern inference or actual prime bound is used. Even the unweighted sum of sample squares with uniform grid weights h gives the same equivalence, because each block except the last has full length and the final sample adds at most one block's Lipschitz-scale error.

## Sharp information barrier for bounded-step tapes

Suppose any deterministic adaptive algorithm can query q relative interval differences S(b)−S(a), or their absolute values, with 0≤a,b≤2N. On the transcript in which all answers are zero, retain their endpoint indices in [N,2N], also include N and 2N. At most 2q+2 marked indices partition the shell into at most 2q+1 gaps of lengths g_i summing to N. Construct a tape height zero at every marked endpoint and outside the shell, rising by +1 to the middle of each gap, then falling by −1, with a possible central flat step. It gives exactly the same zero answers, so the algorithm follows exactly the same adaptive transcript. Its energy in a gap is Σ_{j=0}^{g_i} min(j,g_i−j)² ≥ c g_i³−C g_i for absolute constants c,C. Convexity yields
```
Σ |S(n)|² ≥ c N³/(2q+1)² − C N.
```
Consequently if q≤N^(1/2−δ) for fixed δ>0, a zero-answer tape can still have energy Ω(N^(2+2δ)). This contradicts the desired RH-scale bound for small ε, despite perfectly vanishing samples. The lower bound applies even to adaptive choice of interval endpoints after every read, includes exact integer increments and does not depend on the graph encoding. The O(√N) grid is therefore sharp in the exponent among all deterministic relative interval-query schemes that must certify an RH-scale energy estimate for arbitrary bounded-step tapes. It does not prove any lower bound on algorithms exploiting the specific arithmetic of μ; that is precisely the missing ingredient.

One may use the actual minimum gap-energy formula to keep nonuniform costs: if g=2u, the height-square sum is u²+2Σ_{i=1}^{u−1}i²=(2u³+u)/3; if g=2u+1 it is 2Σ_{i=1}^u i²=u(u+1)(2u+1)/3. Thus sparse sampling loss is governed by the cube sum of unobserved gaps rather than their maximum. Balancing gaps is optimal at fixed endpoint count by discrete convexity.

## Cross-links

Three roots: [tournament edit-fractal energy](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md), [marked finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The peer's [physical interval-bank method](https://github.com/eliottcassidy2000/each-problem/commit/cc9a93c6fa3d42d4d0795b7727c48e51828cf084) distinguishes actual query support from the ambient dimension. Here the sqrt-scale cutoff comes from bounded slope and energy; the next step is arithmetic cancellation at the named samples, not still further compression without arithmetic. The [Petersen Frobenius two-sector dictionary](https://github.com/eliottcassidy2000/each-problem/commit/a92b94c6366c72907ae9f3519543832d620edfe8) is compatible with this general sparse observer but inverse Artin coefficients need their own step-height bounds.

No proof of RH or GRH is claimed.
