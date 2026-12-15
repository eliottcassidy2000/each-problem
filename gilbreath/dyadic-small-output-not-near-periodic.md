# Few dyadic defects need not imply closeness to a periodic tape

The [dyadic window threshold](https://github.com/eliottcassidy2000/each-problem/blob/136c966cdc42eb1f5c8a036d08b7fc09458706e3/gilbreath/dyadic-order-local-zero-sharp-threshold.md) gives a robust implication from almost-constant local window weights to a sparse fold row. The inverse claim “a sparse fold row means the input is close to a tape with zero fold row” has a sharp size dependence.

Let d be a power of two, let a binary tape have cyclic length N, and put g=gcd(N,d), M=N/g. The depth-d row has b ones, exactly the number of disagreements on directed shift-d edges. Let E be the fewest input flips to turn that row into zero, i.e. to make the tape invariant under shift by d. Then
```
E ≤ min(g, floor(b/2)) floor(M/2).
```
More precisely, among tapes with at most B output ones, the right-hand expression with B is the exact largest E if M≥2. If M=1, all output rows already vanish.

Proof: shift-d orbits are g cycles of length M. A nonconstant cycle has at least two disagreeing edges. To make a cycle constant, change its minority bit, costing at most floor(M/2). This proves the bound. To attain it, pick min(g,floor(B/2)) cycles and use one contiguous run of each bit in the shift order on each, with the shorter length floor(M/2); leave all other cycles constant. Every selected cycle contributes exactly two output ones and maximum repair cost.

Nor do almost-constant length-d window weights enforce small edit distance. Let d≥2, N=2md, first read m copies of A=0^(d/2)1^(d/2), then m copies of its complement. All d-windows away from two seams have weight d/2; at most 2(d−1) windows cross the seams. The output has only 2d ones, but each residue modulo d has exactly m zeros and m ones, so every shift-d invariant tape is at distance N/2. Both exceptional fractions tend to zero with m while the normalized edit cost stays 1/2. A marked piecewise-periodic representation would need just two seam positions; a single global periodic description has the wrong geometry.

These are exact synthetic binary half-gap statements. They do not assert long periodic segments in actual primes or establish leading apex 1.
