# S90at: primitive necklaces inherit the run-limited trace threshold

[Historical source](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). The k-nacci trace T(k,r) counts named circular binary words of length r whose periodic extension avoids a run of k ones. A word of period d|r meets this condition if and only if its block of size d does, including the case k>d, since the periodic extension is unchanged. Thus the number P(k,r) of primitive rotation orbits is exactly

    P(k,r) = (1/r) Σ_{d|r} μ(r/d) T(k,d).

The difference |rP(k,r)−T(k,r)| is at most Σ_{d≤r/2} 2^d < 2^(floor(r/2)+1), uniformly in k. Therefore the [circular-run threshold](https://github.com/eliottcassidy2000/each-problem/commit/bc962177584da34e335f604b35e2b44d272e580b) also holds on primitive necklaces: if r/2^(k+1) tends to a finite positive λ, then rP(k,r)/2^r tends to exp(−λ). Removing proper periods is an exponentially small operation on this scale, even though the forbidden-run constraint costs a constant fraction. This note concerns combinatorial necklace inversion, not multiplicative-order algorithms.