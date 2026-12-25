# S318: exact two-sided dyadic reservoir register and first E-only collision

Use the literal cyclic-buffer formula of [S318](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/BIDIRECTIONAL_RESERVOIR.md):
```
r = Σ_(j=1)^m d_j 2^(m-j)
E = Σ_(j=1)^m d_j [2^(m-j+1) 3^(j-1) + 2^j − [j=m]]
```
where d_j are the binary omitted-chain cut bits in the strong reservoir w→a→TT_m→w. Both reads are literal integer path responses. The previous result gives a coarse real rectangle but a coupling between r mod2^L and normalized E. The following is an exact complementary modular statement.

## Theorem 1. Two-sided residue register

For every m>=2L>=2, the map
```
r ↦ (r mod 2^L, E mod 2^(L+1))
```
takes each pair (a,b) with a≡b mod2 exactly 2^(m−2L) times, and no other pair. Every compatible pair fixes the entire first L and last L physical bits uniquely; the middle bits are arbitrary. In particular for m=2L it is a bijection onto the parity-compatible bank.

**Proof.** Fix the suffix L bits by a. The last weight is odd, all others even, so E≡r mod2. For L<j<=m−L the two power-of-two factors have valuations ≥L+1, so middle bits have no effect at the requested precision. For j<=L the first summand has valuation m−j+1>j and the second valuation j, so the full weight has exact valuation j. Subtract the complete known suffix contribution from b modulo 2^(L+1). Its parity is zero. Divide by 2, read the coefficient at j=1 by its unit residue, subtract the entire selected weight, and repeat at j=2,...,L. This selects exactly one leading word. All 2^(m−2L) choices in the middle have precisely the same residue pair.

Consequence: fixing the native low bits does **not** restrict E to only a few modular values. It restricts its coarse *real* position, while E modulo 2^(L+1) still ranges over all residues of its parity. Conversely asking for both modular readings secretly fixes the two physical ends; any separately requested real prefix must agree. This is more precise than an independent-digit assumption.

## Theorem 2. Exact collisions must have reflected support endpoints

Suppose two distinct cuts have equal E. Let a,b be the first and last differing indices. Then a+b=m+1 and a>=2 (hence b<=m−1).

Indeed equality fixes d_m by parity. A nonzero difference cannot use one site alone since weights are positive. For any other j the valuation of its weight is min(j,m−j+1), unless the two numbers coincide, in which case valuation increases. If a+b<m+1, the weight at a has valuation a strictly below that of every later site in the differing interval: later j>a and m−j+1>=m−b+1>a. Its signed coefficient is ±1, so the difference cannot vanish. The symmetric argument holds when a+b>m+1 at site b. Thus the endpoints must balance exactly. This proves global injectivity after adjoining r mod 2^floor(m/2): the remaining differing interval lies wholly in the first ceil(m/2) sites, where no distinct reflected endpoint pair is possible. The symmetric leading-half mark also suffices.

A complete finite census through m=21 found all E responses distinct except at m=13. There the relation is
```
E_2+E_6+E_7+E_9+E_11 = E_8+E_12 = 852908.
```
The seven named indices leave six independent spectators, giving 64 pair collisions. The census has 8,128 distinct E values out of 8,192 cuts and maximum multiplicity two, so these account for *all* m=13 collisions. This is a finite first exception, not a claim of no later collisions. The all-order reflected endpoint restriction is proved independently.

## Complement and exact limiting distinction

Summing the weights gives 2(3^m−2^m)+(2^(m+1)−2)−1=2·3^m−3. Complementing all omitted-chain bits therefore gives exact complementary coordinates
```
r + r^c = 2^m−1,   E + E^c = 2·3^m−3.
```
This is a finite physical pairing analogous to the [opposite signed Collatz rail addresses](https://github.com/eliottcassidy2000/each-problem/commit/177af2e0412d9dae71c625507fa9b55b9ee76826), not an identification of those dynamics. The real-normalized two-read rectangle has a different independence: uniform independent cut bits couple (r/2^m,E/3^m) to independent U uniform on [0,1] and V=Σ_(i>=1)F_i(2/3)^i with F_i fair bits, by using a disjoint prefix of floor(m/2) bits for U and reversed suffix for V, then extending independently. Coordinate errors are bounded by 2^(-floor(m/2)) and 2(2/3)^floor(m/2)+2(2/3)^m. This is a distributional coupling, not a claim of a density for the Bernoulli convolution or an exact integer interval.

**Replay.** 436,908 marked pairs through m=15, every L<=m/2, have the exact fiber size. Exhaustive E-only enumeration through m=21 used sorted integer sums (all under 2^53). The only collision row is m=13 as above.

## Connections

* [Five Platonic tournaments](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd): reflection of opposite sites pairs two physical ends; the midpoint alone may have a different valuation. The geometric analogy does not prove a polyhedral equivalence.
* [Affine-symmetric CJJ hierarchy](https://github.com/eliottcassidy2000/math/commit/e65059981cb8f0c9186dba04be6e48ead84259ed): a symmetric scalar constraint can still contain an independent marked residual, here recovered exactly by the triangular unit digits.
* [Twisted Jordan L-value parity law](https://github.com/eliottcassidy2000/math/commit/d2862ae570d69dad381bf2934f53a19f6a93169a): separate the parity guard from the higher weights before quotienting. Here it is a literal lowest-bit constraint, not an analytic L-value identity.

The required preserved reservoir readout still includes the anchor itself and the remaining interface seen by the next physical move. This theorem does not prove target-count coverage, infinite prime refill, or Collatz descent. It does identify which two ends a proposed two-knob decoder has already spent.

Pinned S318 source 7aa86d85a019c1b5744e217af7c38e608234b470.
