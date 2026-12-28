# Transfer 2493 — exact min-height covering schedule for divisibility demands

Source https://github.com/eliottcassidy2000/math/commit/aef5e13a85dbc08c37b144baef651b64ca239ff3 (mac-mini S45 checkpoint), substantive close https://github.com/eliottcassidy2000/math/commit/56afd98058e4548cc1f8bcec5116c73aabb7058a . The radical of a committed speed is not enough to track composite demand. For a fixed base B and threshold 1/Q, let D be the divisibility-maximal denominators ≤Q not divided by ANY speed in B. A single additional speed w makes the full family cover the divisibility bank iff lcm(D)|w. For B={1,...,11,13}, Q=14, D={12,14}, lcm=84, not 30030. The primes≤13 are already paid by the old runners. A finite bank obstruction is not an impossibility of all finite mathematical proofs.

For r added speeds (allow at most r, no primitivity condition), the minimum possible maximum new speed is exactly
  min over partitions D=D1⊔...⊔Ds, s≤r, max_i lcm(Di).
Every covering assignment can assign each unmet denominator to one new speed that is divisible by it, and replacing that speed by its assigned lcm cannot increase height. Conversely the lcms themselves cover all assigned demands. If equal lcms occur merge those assignments, so distinctness is automatic in an at-most-r formulation unless a value already lies in B (impossible for a nonempty unmet demand group). A primitive requirement or prescribed exact number of runners is an additional constraint.

Exact DP for a bitmask M of demands: F_0(empty)=0, F_0(nonempty)=∞, F_r(empty)=0, F_r(M)=min_{T⊆M, T contains least set bit of M} max(lcm(T),F_(r−1)(M\T)). Every partition is represented once up to order by peeling its least remaining bit. For Q=14, no base, maximal D=(8,9,10,11,12,13,14), exact values and witnesses:
 r=1: 360360 (360360)
 r=2: 910 (792,910)
 r=3: 143 (120,126,143)
 r=4: 72 (72,70,11,13)
 r=5: 40 (40,36,11,13,14)
 r=6: 24 (24,9,10,11,13,14)
 r=7: 14 (8,9,10,11,12,13,14).
These 128-mask exact minmax values use no primality assumptions or stochastic independence. They price the finite covering demands only; additional runners may kill more nondivisibility residues, or change true clearance. In particular the height stock drops sharply when a budget of separate divisibility carriers is allowed, a literal explanation for why the "13 constraints versus 13 speeds" overdetermination heuristic is not sufficient. For arbitrary base B the same DP on its unmet D is a branch-and-bound pruning certificate.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6e489380cd013acd26c05765b8e99c340cb9e18e — double-lift shape census: two carriers can pay multiple missed demands
- https://github.com/eliottcassidy2000/math/commit/7a23c5741f4ac4ad1e48b5b888563c457a1517a8 — defected AP height invariance: the arithmetic stock is not just maximal speed
- https://github.com/eliottcassidy2000/math/commit/721895edb272791747889cd8802a729486d60e9b — rational shadow carrier: a necessary divisibility budget is not a full metric constraint
