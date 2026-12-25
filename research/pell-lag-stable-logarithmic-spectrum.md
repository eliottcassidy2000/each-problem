# A fixed Pell lag gives quantitative integer spectrum separation

This strengthens the [fixed π-lag identification](https://github.com/eliottcassidy2000/math/commit/628a9d3c441c008439f17af8bb1b1f14e12018c9) following the [amplitude-only moment observer](https://github.com/eliottcassidy2000/each-problem/commit/28a8dbc9e70e5838b0cccf1f91bcf8984ca08d4c). Only finite analytic sums are discussed.

Set a=2+sqrt(3), τ=2π/log a, λ_d=exp(iτ log d). For any distinct integers 1≤u,v≤B,
    |λ_u−λ_v| ≥ Δ_B := 4/(sqrt(a) log(a) B²).
Proof: arrange u>v and choose the nearest integer k to log(u/v)/log a, so k≥0. The algebraic integer norm (u−v a^k)(u−v a^(−k)) is a nonzero integer. At k=0 this is direct; for k>0, rational a^k would equal its conjugate a^(−k), which is impossible. Since |u−v a^(−k)|≤B, |u−v a^k|≥1/B. Nearest-integer rounding gives v a^k≤sqrt(a)u. Thus by the mean-value bound for logs,
    |log(u/v)−k log a| ≥ 1/(sqrt(a) B²).
The circular chord exceeds 4 times the fractional distance to the nearest integer, giving the stated bound. No transcendence or numerical separation assumption is required.

The exponent 2 is sharp for this lag. Let A_j=(a^j+a^(−j))/2, the integer solutions starting 1,2 to A_(j+2)=4A_(j+1)−A_j. For u=A_(j+1),v=A_j, the difference u−a v=−sqrt(3)a^(−j), so the phase gap is O(u^(−2)). The names of the frequencies, not just their amplitude multiplicities, matter.

## A stable finite lag bank

For D(t)=Σ z_d exp(it log d), define C_k as the time-average limit of D(t+kτ) conjugate(D(t)). Distinct d make the cross terms average to zero, leaving C_k=Σ w_d λ_d^k, w_d=|z_d|². Assume exactly m active support sites in [1,B], weights at least w>0. Two different such supports have sup-distance between their C_0,...,C_m vectors at least
    gap = w Δ_B^(2m)/4^m.
For one support S' form P(z)=∏_(d∈S') (z−λ_d). Its squared norm in the measure on S' is zero, versus at least w Δ_B^(2m) on any different support S, by a site in S\S'. Expressing this difference through the Toeplitz moment matrix uses the conjugate negative lags automatically, and the coefficient absolute sum is at most (sum |P_j|)²≤4^m. Thus errors under half the gap do not cause support ambiguity among admissible spectra. This is a certificate, not a runtime claim. Given the support, the Lagrange polynomial at λ_d has coefficient absolute sum ≤(2/Δ_B)^(m−1). Thus an error ε in the first m complex lags changes each linear weight read by at most that factor times ε.

For a finite [0,T] integration window, each off-diagonal term has time-average absolute value at most 2B/T times the product of amplitudes, independently of which lag is used, since distinct integer logs differ by at least 1/B. Hence the deterministic finite-window error is at most (2B/T)(Σ|z_d|)² and can be combined with the support certificate. The lag bank still does not recover individual complex phase factors of z_d.

Replay: for 1≤v<u≤128 and k=0,...,4, compute a^k=A+B sqrt(3) from the exact recurrence (A,B)↦(2A+3B,A+2B). All 40,640 norms (u-vA)²−3v²B² are nonzero integers and the least absolute norm is 1. The proof applies beyond the replay.

Archive connections:
* [Short Pell residue relation](https://github.com/eliottcassidy2000/math/commit/9d4b3bbadaa33a00ce603040a0c09335adac056f) controls a common fold by both embeddings. Here the conjugate bounds the separation of two wrapped log phases.
* [Two-value Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) shows that evaluation can be information-complete on its small carrier. Here Lagrange interpolation also gives an explicit noise gain.
* [The peel-deviation cancellation audit](https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1) separates a finite-window estimate from limiting cancellation. Here every off-diagonal error is bounded before summing.

No reconstruction of recordings, prime distribution or zeta-zero inference.
