# A clock-gap budget for short Collatz returns to thin bands

Use the positive shortcut map T, and let N label the number of steps, not the height. Write θ=H₂(log₃2) and, for an integer K≥1, let

```
δ_K = min{|a log 3 − t log 2| : 1≤t≤K, 0≤a≤t}.
```

This minimum is positive by uniqueness of prime factorization. For every nonrepeating segment, consider any family of **time-disjoint step packets** [i,j) of length 1≤j−i≤K with |log(x_j/x_i)|≤δ_K/2. The endpoint bands can vary with the packet. Then the entire family has size at most

```
O(δ_K^(−θ) / (log(2+δ_K^(-1)))^(3/2)).
```

Constants are absolute. For any one physical band [W,W+H] with log(1+H/W)≤δ_K/2 this bounds the number of consecutive visits separated by ≤K steps. In a segment of N steps the total visit count is therefore at most one plus N/(K+1) plus the displayed bound, as well as the usual spatial packing bound. This is about actual temporal distances between successive visits, not just the distance-energy between visited sites.

Proof. For a packet of length t with a odd inputs, exactly
```
log(x_j/x_i)=a log 3−t log 2+ Q_ij,
Q_ij = Σ_{i≤k<j, x_k odd} log(1+1/(3x_k)).
```
Positivity of Q excludes a positive clock drift for these close endpoints; on the negative side Q_ij≥δ_K/2. Put R=max(2,ceil(1/δ_K)). The packets visiting any input height ≤R are at most F(R), choosing one such input per packet. This is injective by time disjointness and nonrepetition. The other packets share one high-altitude correction budget: Q summed over them is at most (1/3)Σ_{x>R}1/x over the distinct segment sites. By dyadic bands and the [two-ended translated packing bound](https://github.com/eliottcassidy2000/each-problem/commit/c80482374091b2fbb46f221e72f1dcba3d366ba9), this is O(R^(θ−1)/(log(2+R))^(3/2)). Multiplying by 2/δ_K and adding the low packet bound proves the claim. The argument does not assume random parity or put a bound on the heights between returns.

[Matveev's theorem](https://www.mathnet.ru/eng/im314), applied only to log 2 and log 3, gives effective c,B>0 with δ_K≥cK^(−B). For K≥2 the packet count is thus O(K^(Bθ)/(log(2+K))^(3/2)), whenever the log-window tolerance is ≤cK^(−B)/2. This last simplification uses that u^θ/(log(2+u))^(3/2) is eventually increasing. The exact finite clock gap is often a much better operational parameter; its maximizing inverse is found by checking floor and ceiling of t log_3 2 for each t.

A separate fixed-K consequence: if all packet inputs exceed K/δ_K, the crude Q≤K/(3 min x_k)<δ_K/2 already rules out such packets globally. The count above does not require this hypothesis, and charges a shared high-altitude budget rather than applying this crude threshold separately to each excursion. It applies to successive visit packets, not all overlapping pairs, and proves neither universal descent nor exclusion of nontrivial cycles.

Connections: [archived sign gates at convergent clocks](https://github.com/eliottcassidy2000/math/commit/25b98c5ad601657236b0d9bff3136517a6dd1c6b) say which sign can be paid; [growing odd-successor packing](https://github.com/eliottcassidy2000/math/commit/5f7b27240c3d9ad83cb7289740793c67c9980e8d) gave a total reciprocal budget; [pair-resonance versus screening](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b) motivates splitting at a physical height rather than allowing a pair count to absorb low and high contributions. The peer's [moving-anchor critical zeta](https://github.com/eliottcassidy2000/each-problem/commit/418a1e499fb2dda66d6aeccdeca73c96785f96b2) instead counts spatial pairs; time disjointness here makes one reciprocal bill pay for all the packets.
