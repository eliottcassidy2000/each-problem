# Sharp large-guard depth tail at a fixed odd modulus

Fix odd m divisible by 3 and d≥1. Among all variable-clock periodic shortcut-Collatz colorings of period dividing 2^a m, let D_{a,d}(m) be the largest density of seeds whose macro-color depth is at least d. A limit exact up to an explicit dyadic tail complements the [opposite endpoint of minimal dyadic precision](https://github.com/eliottcassidy2000/each-problem/commit/7f5f7627be84ebe9cf494cd29f66ccebf5d0fef3).

On each doubling orbit O among multiples of 3 modulo m of length l≥2, use phase labels 0,…,l−1 with halving decreasing by one. Let
```
  t_d(phi,l) = (d−1) + floor((d−1 + l−1−phi)/(l−1)),
  P_d(m) = (1/m) sum_{orbits l>=2} sum_{phi=1}^{l−1} 2^(-t_d(phi,l)),
  S(m) = (1/m) sum_orbits(l−1).
```
Then `P_d(m)−2^(−a)S(m) ≤ D_{a,d}(m) ≤ P_d(m)`. For d=1 one has equality D_{a,1}(m)=P_1(m)=S(m) for all a. Thus P_d(m) is the exact infinite-dyadic limit, not just a bound on a fixed chart. If 3 does not divide m, every exactly periodic factor is constant.

## Upper bound

In any chart each odd orbit of multiples of 3 has a whole dyadic fiber colored root. For proof, take a lift of any odd phase with enough factors of 2 to reach the fixed root by halvings and still be congruent to zero mod 2^a; the total time to the root is bounded on the finite state tree. Its odd phase is the same orbit. For an arbitrary lift y of that root odd phase, multiply by 2^j where j is a sufficiently large common multiple of the root clock and orbit length. The result is in the known high root fiber, so the root macros halve it back to y, proving the claim for the entire fiber.

Name one such phase 0 on each orbit. A transient seed starts at phi nonzero. Until the first d−1 macro arrivals, each of those arrivals has to be transient, so no odd step can have occurred; all arrivals use different positive times with odd phase nonzero. The earliest possible time for the (d−1)st such arrival is t_d(phi,l): it skips time phi and then one forbidden checkpoint every l steps, i.e. one skip per l−1 permitted slots. Thus v2(n)≥t_d(phi,l). Since the odd and dyadic residues are coprime, this phase accounts for at most 2^(-t_d)/m. Ignoring any additional root phases can only increase the bound.

## Matching construction with a controlled loss

Reserve phase 0 at every odd orbit and put it and every 3-unit at the root. At a nonzero phase with exact valuation v<a, give each pair (phase,v) its own color. Its clock jumps to the first strictly later nonzero phase along halving if it occurs by time v, and its parent is the corresponding lower-valuation color. If there is no such time, its clock is v+1, forcing the first odd step into the root. These states have depth exactly one plus the number of nonzero phases at times 1 through v, so the bound is attained for every starting valuation v<a.

At each nonzero phase, all valuations v≥a have a single auxiliary color of depth one: give it the positive halving distance to phase 0 as clock. If the orbit takes an odd step before then, it also lands at root. The root uses a common multiple of the doubling orbit lengths as its clock. An all-even run preserves its reserved phase, and any odd step leaves the multiples of 3 permanently. The construction is literally periodic mod 2^a m, including the entire high-valuation dyadic fiber. The only potentially lost optimal mass is the set of nonzero phases with valuation at least a, of density 2^(-a) S(m).

The exclusion is a resource count at named physical checkpoints. It does not classify nonperiodic automatic factors or imply integer Collatz convergence.
