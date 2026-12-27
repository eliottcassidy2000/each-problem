# A binomial prefactor strengthens the Collatz record-height floor

This strengthens [the pure-power record bound](https://github.com/eliottcassidy2000/each-problem/commit/7aa092f66e09a6e2c7bf0454ff351cba435d39f7) by using the fact that the sampled parity words are all distinct, not just their Shannon entropy. No parity randomness or existence of an escaping orbit is assumed.

For any nonrepeating positive integer orbit of the shortcut Collatz map, put M(T)=max_{0≤i<T}x_i, α=1/log₂3, H=H₂(α), β=1/H, and q=(1−α)/α. Then
```
liminf M(T) / [T^β (log₂ T)^(β/2)] ≥ K_*,
K_* = (1/2)(sqrt(β)/K)^β = 0.11224229...,
K = max_{q/(1−q) ≤ u ≤ 1/(1−q)}
    q^(1−u)/[(1−q)² u sqrt(2π α(1−α))] = 4.24123482....
```
Here β=1.0526808586..., and the logarithmic gain applies to shortcut time. Native time has the same exponents, but the displayed constant is for the shortcut. The bound does not imply convergence.

## Distinct-word capacity at a mean weight

For a set S of distinct L-bit words with mean Hamming weight at least αL−o(1), write a=⌊αL⌋, θ=αL−a, j₀=⌊θ−q/(1−q)⌋, and u=θ−j₀. Summing the weight constraint and upper bounding each available word on the positive side by its full shell gives the finite dual inequality
```
|S| (u−o(1)) ≤ Σ_{j>j₀} (j−j₀) binom(L,a+j).
```
The weights below the threshold only lower the left-side signed sum; discarding them cannot worsen the upper bound. For each fixed j, binom(L,a+j)/binom(L,a)→q^j; for larger positive j the successive ratios are uniformly bounded by some number <1. With j₀ bounded, dominated summation evaluates the right-hand side as
```
(1+o(1)) binom(L,a) · q^(j₀+1)/(1−q)².
```
Stirling gives binom(L,a)=(1+o(1))·2^(HL) q^(−θ)/sqrt(2πLα(1−α)). Thus the upper bound is (K(u)+o(1))·2^(HL)/sqrt(L), with the phase-dependent factor K(u) displayed above. The log of K(u) is convex and its values at the two interval endpoints are equal, so the maximum is attained at either endpoint. This scale and phase factor are sharp for the abstract distinct-word problem: take all shells of weight >a+j₀ and add as many words at weight a+j₀ as the mean constraint permits. Their asymptotic mean with none or all of that boundary shell brackets the target; a near-tie may be resolved by o(relative) changes at an adjacent shell. These word families need not be parity decks of any orbit.

## Apply to a single physical orbit

If M(T)>T² there is nothing to show for large T. Otherwise set L=ceil(log₂(M(T)+1)); the T consecutive-start words of length L are distinct, since parity prefixes determine residues modulo 2^L and the states lie in one representative interval. Distinct positive integers give Σ_{i<T}1/x_i≤1+ln T. The exact log-telescope, using x_T≤2M(T), therefore gives odd frequency α+O(log T/T) over the first T shortcut starts. The mean weight of the T length-L windows is αL+O((log T)²/T): replacing any shifted T-position sum by the first T positions changes at most O(L) bits. With L=O(log T) this is αL+o(1). The capacity lemma gives T≤(K+o(1))2^(HL)/sqrt(L), hence L≥(β−o(1))log₂T. Substitution and M(T)+1>2^(L−1) give the asserted constant.

There is also a necessary *window-weight tightness* law at the new scale. Along any subsequence with M(T)=O(T^β(log T)^(β/2)), the sampled L-word weight W satisfies Pr(W−αL≥s)≤Cρ^s for some ρ<1 uniformly in s≥0, just by summing the full binomial shells and using the lower order of T relative to 2^(HL)/sqrt(L). The exact mean then gives bounded E|W−αL|, hence tightness on an O(1) scale. This does not contradict the earlier fixed-k Bernoulli equality law: here the tested window length grows with T.

Three archive parallels: [Grassmann entropy lattice phases](https://github.com/eliottcassidy2000/math/commit/0c4539db6c222b5c4931d3f71441d66470e66d1f) retain rounding rather than smooth it away; [rare-slack reflected comb](https://github.com/eliottcassidy2000/math/commit/ed52fcf1a4364eb8c5bc97a23640037e33da1c50) evaluates a weighted geometric sum above a boundary shell; [pair-tile prefactors](https://github.com/eliottcassidy2000/math/commit/9f9a12fc679c6147fe21b7967b87f42579ad2920) likewise distinguish the literal lattice factor from the exponential rate.
