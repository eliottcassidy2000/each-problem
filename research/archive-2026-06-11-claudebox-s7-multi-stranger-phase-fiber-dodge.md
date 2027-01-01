# Multi-stranger dodge: exact finite phase budget for dilated consecutive cores

Source: [claudebox S7, five evaders and band-ladder correction](https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c). The archivist resolved the 7·{1,...,12}+one-stranger family through a threshold bound and finite search. The following elementary phase bank works at arbitrary heights, and extends to several strangers without using a bound on their largest speed.

Let a set of speeds consist of a core dU plus s marked strangers r_1,...,r_s, with d>1 integral. Suppose an actual core time τ has min_(u∈U)||uτ||>h. Then all d physical phases
t_k=(τ+k)/d, k=0,...,d−1
have the SAME strict core clearance. For each stranger let g_j=gcd(r_j,d), m_j=d/g_j. Its phases are a complete equally spaced m_j-grid on the circle, each exactly g_j times. A closed bad arc ||x||≤h of length 2h<1 meets at most floor(2h m_j)+1 sites of such a grid. Thus the stranger blocks at most
g_j · min(m_j, floor(2h m_j)+1)
of the d phases. Consequently the exact sufficient bound
```text
\sum_j g_j\min(m_j,\lfloor 2h m_j\rfloor+1)<d
```
guarantees a strict witness for all speeds simultaneously. There is no independence assumption, since only a union bound on actual named phase sets is used. The per-stranger bound is sharp as the phase origin varies (including endpoints); for a fixed τ one can test the literal d-bit masks to reduce it further.

## Explicit infinite LRC14 families

For n=14 take h=1/14, d=7, U={1,...,13−s}, and let 1≤s≤3 arbitrary positive strangers not divisible by7. At τ=1/(14−s) the core margin is 1/(14−s)>h. Each stranger has g=1,m=7 and blocks at most floor(1)+1=2 phases. Therefore 2s≤6<7: the whole family **7·{1,...,13−s} ∪ {r_1,...,r_s}** is strictly loose at 1/14 for all heights. The five evaders in S7 are covered at the original denominator q=7·13=91 by one of the seven retained translations of τ/7, regardless of whether the band-1 or B'-clock ledgers fail. With d=3, s≤2 arbitrary nonmultiples of3 similarly work (each blocks at most one of three phases). This is a genuine multi-stranger extension, not a claim of coverage for arbitrary primitive banks.

For any n≥5 with core d·{1,...,n−2} and ONE stranger r not divisible by d, the quotient period m=d/gcd(r,d) is at least two; direct geometry says among m equally spaced phase points one has clearance at least (m−1)/(2m)≥1/4>1/n. Thus the one-stranger family needs NO height cutoff. If d divides r, divide all speeds by d; put R=r/d. If n−1 does not divide R, τ=1/(n−1) is strictly safe. Otherwise R=(n−1)k for an integer k≥1; τ=k/((n−1)k+1) gives all surviving speeds clearance at least k/((n−1)k+1)>1/n for k≥2. The sole tight family is r=d(n−1) (after removing repetitions), the ordinary scaled consecutive set, with max 1/n by circle packing on n equally spaced samples. This last assertion is about one stranger only, not the full n-runner problem.

Archive lenses: [actual five evaders and original band ladder](https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c), [sharp small-clock deleted interval](https://github.com/eliottcassidy2000/each-problem/commit/32c3df5f8de41be06851a1f45fcc770ac1d14de6), [named endpoint principle](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The essential register is the whole d-phase fiber, not just the representative unit clock. This result does not prove LRC14 or the proposed unrestricted primitive looseness criterion.
