# Optimal dependence on separation in circular-strip Fourier inversion

Let A and B each be a union of at most m circular intervals, with all successive boundary points of each set at circular gaps at least ρ>0 (the empty or full circle is allowed). Put ε=max_(0≤k≤m)|hat(1_A−1_B)(k)|. Then
```
|A Δ B| ≤ C_m ρ^(-(2m−1)) ε,
C_m = 4(4m)^(2m) 8^(2m−1) suffices.
```
The power 2m−1 cannot be improved uniformly as ρ tends to zero, even for infinitesimal shifts of the endpoints of exactly m intervals.

## Global bound

Write δ=|A Δ B|. The [spacing-free sign test](https://github.com/eliottcassidy2000/each-problem/commit/6ebecdfba31e904f60b9f29485676df94fe4153c) proves ε≥δ^(2m)/[4(4m)^(2m)]: remove δ/(4L)-radius arcs around the L≤2m sign separators, using one separator in a largest zero gap when L=2m and δ≤1/2. Consequently δ≥ρ/8 already gives the claimed estimate.

For 0<δ<ρ/8, each boundary point of either set has an opposite-set boundary within 2δ: otherwise the opposite indicator is constant on the adjoining two 2δ intervals, while the first indicator changes there, causing disagreement at least 2δ. This matching is unique and cyclic since 4δ<ρ. Matched boundaries have the same sense: otherwise disagreement from one side of the pair out to distance ρ/2 from a boundary already exceeds δ. Thus each mismatch piece is a short paired displacement arc, and their separating zero gaps have length at least ρ−4δ>ρ/2.

Place sign separators at gap midpoints. The sine-test polynomial has Fourier l¹ norm at most one; all factors are at least ρ/2 on the mismatch. If it has L≤2m−2 factors, ε≥δ(ρ/2)^L, which suffices. If L=2m all intervening gaps qualify, and the largest has length at least (1−δ)/(2m)≥1/(4m); its sine factor costs only 1/(4m), not a power of ρ. This yields ε≥δ(ρ/2)^(2m−1)/(4m), proving the local branch and hence the global claim.

## Sharp infinitesimal example

Place 2m alternating endpoints at x_j=x_0+2ρj, j=0,…,2m−1, in a short arc. Shift endpoint j to x_j+λ binom(2m−1,j), λ>0 sufficiently small. Both charts remain ρ-separated and δ=λ 2^(2m−1). At λ=0 the k-th Fourier difference derivative is, up to an overall sign and unit phase,
```
Σ_j (−1)^j binom(2m−1,j) exp(−2πi k·2ρj)
   = (1−exp(−4πi kρ))^(2m−1).
```
Its magnitude for |k|≤m is O_m(ρ^(2m−1)). Taking λ→0 proves sharpness of the separation exponent. This does not say the constant C_m is optimal.

Archive lenses: [residue-separated Gilbreath marks](https://github.com/eliottcassidy2000/math/commit/29438613180bc40916be919b077e02502a731650) retain endpoint identity; [multiclock Lipschitz inversion](https://github.com/eliottcassidy2000/math/commit/721943fa257d853c36486f8ea08744127bf45210) prices a strict geometric margin without differentiating noisy inputs; [balanced-split matching inversion](https://github.com/eliottcassidy2000/math/commit/78efc32753df6bbaae9e59285c112e9f785d89f9) uses high finite differences to annihilate low-order observations, as in the sharp example.
