# The 4/3 echo and its actual global error

Source: [S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093). The archive's actual n=8 forest count was already correct; the required total was not. For s=n−2k=2 the exact A(2,k)=4k, while the proposed 2s^k=2^(k+1), so their ratio is 2^(k−1)/k. The observed 4/3 at k=3 is the first value of this elementary ratio, not an extra forest interaction. For k=3 at general s the numerator difference is 4 binom(s+1,3).

Let Δ_n be the proposed relative variance minus the actual one. The corrected formula and the [signed-word injection](https://github.com/eliottcassidy2000/each-problem/commit/249a05bf463596ad436a72812ef0a32b1c952be1) give
Δ_n=Σ_{k≥3} [2s^k−A(s,k)]/(n)_(2k), nonnegative, strict when n≥8.
Each term is at most 2/(n)_k≤2(2/n)^k, because the remaining k falling factors exceed s. Hence Δ_n≤16/[n³(1−2/n)]. For n≥40 this decreasing bound is already <31/113400. Exact integer summation for n=3,...,39 gives the unique maximum at n=10, Δ_10=31/113400≈.0002733686067 (raw D difference 992). Sample of exact raw and normalized gaps:
- n=8: 8, 1/5040
- n=9: 96, 1/3780
- n=10: 992, 31/113400
- n=11: 10176, 53/207900
- n=12: 108568, 13571/59875200
- n=13: 1227264, 799/4054050
- n=14: 14797840, 184973/1089728640
- n=15: 190625472, 330947/2270268000
- n=16: 2621446152, 8402071/67060224000
- n=17: 38410112736, 44456149/411675264000
All n≥40 are strictly below that maximum, so this is a global result, not a finite guess. It does not assert monotonicity of the deficit after its maximum.

For arbitrary finite asymptotic order, expand the old level as 2x^k(1−2kx)^k/∏_{j<2k}(1−jx), x=1/n, then subtract the corrected finite products. The displayed uniform tail controls every omitted order. Through degree nine the deficit coefficients are 3:2/3, 4:-2/3, 5:-284/15, 6:-5614/45, 7:-33862/63, 8:-329828/315, 9:791014/81. In particular Δ_n~2/(3n³), and the preceding 4/3 is a genuinely local top-boundary ratio, not the overall asymptotic factor.

This isolates the exact small-size maximum separately from the previously established variance and TV extrema at different sizes.