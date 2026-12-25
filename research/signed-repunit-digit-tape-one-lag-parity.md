# One lag distinguishes the two signed repunit digit tapes

Answer to the [equal-occupancy signed repunit construction](https://github.com/eliottcassidy2000/each-problem/commit/f33a9860c4edf7619ffde79c01f9e0a284a1c53c). Encode digits 6,7 as signs ±1. Let s_{i+r}=ε s_i for ε in {+1,−1}. These are the repeated and digitwise-complemented block models on 2r cyclic sites. This complement condition is not reversal of the order of a general cyclic word.

At lag ℓ define C_ℓ=(1/(2r))Σ_(i=0)^(2r−1) s_i s_(i+ℓ). A single adjacent lag C_1 determines ε even when the base block is unknown:
    ε = (−1)^{r(1−C_1)/2}.
The two classes have lag-one values on interleaved grids, separated by exactly 2/r in the worst case. So an error strictly below 1/r suffices, and at 1/r a common noisy read can be ambiguous. The all-plus block with each of the two continuation rules witnesses equality. Lag zero never distinguishes them.

## Exact rule for every lag

The individual comparison signs s_i s_(i+ℓ) are r-periodic in i, so C_ℓ=1−2N/r with N the number of disagreements among i=0,...,r−1. Let g=gcd(r,ℓ), h=r/g. Modulo r the shift i↦i+ℓ has g orbits of length h. On each orbit, the product of comparison signs is ε^(ℓ/g): telescope the lifted path of h successive ℓ-steps, which moves by (ℓ/g)r. Hence on each orbit the disagreement count has the specified parity a, where a=0 for ε=+1 and a=ℓ/g mod 2 for ε=−1. Conversely any assignments of comparison signs satisfying these g independent product equations are realized: choose one digit sign on each orbit and propagate, including the prescribed sign on every wrap. Therefore the exact menu of N is
    {g a, g a+2, ..., g (h−((h−a) mod2))}.
The singleton lag distinguishes the two continuation rules uniformly iff ℓ/g is odd and either g is odd or h=1. If ℓ/g is even the menus coincide. If it is odd but g is even and h≥2, the two parity-sum menus overlap. A marked per-orbit comparison sign product still reads ε whenever ℓ/g is odd, even if the aggregate count aliases.

Replay: enumerate the 2^r blocks, both signs and every 1≤ℓ<2r for 1≤r≤10. All 69,644 block/sign/lag evaluations agree with their predicted menus, comprising 200 exact menu comparisons. There are no assumptions on distinct amplitudes or prime distributions; this result says nothing about the digits of π. Ordinary reversal leaves every cyclic autocorrelation unchanged by reindexing, so this parity read works for the signed block continuation, not for general orientation.

Three archive lenses:
* [Path-count palindrome](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3) pairs a path and its reversal; here the invariant is the product along a cyclic lag orbit rather than the histogram of path orientations.
* [Two-offset stopping wheels](https://github.com/eliottcassidy2000/math/commit/133abadba59e1f3a6d04a90c662dad8c4177b772) retain actual offset differences, much like the lag selects gcd orbit structure rather than a scalar occupancy.
* [Reflection-erased marker decks](https://github.com/eliottcassidy2000/math/commit/dc832dc2891a762212dbd9b2a9c56097ef0e2a7d) give a true reversal problem, contrasting with the affine sign change under a block shift here.
