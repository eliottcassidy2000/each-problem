# Every cyclic cover of the tangent-anchor Moore-space register

This is an independent deduction from the restricted source-topology theorem for the tangent-coefficient marked-simple-root family (https://github.com/eliottcassidy2000/each-problem/commit/a86ec43bb94497c38729adcda27b1478d8a6c578), not a claim that general Keller maps have this topology.

Suppose the cited complex source in degree d≥3 has the homotopy type X_m=S¹∪_{degree m}e², m=d−2. Its fundamental group is C_m. For every divisor h of m, the connected h-sheeted topological cover has homotopy type
X_{m/h} ∨ (h−1)S².
In particular its H_1 is Z/(m/h), H_2 is Z^(h−1) and Euler characteristic h. The universal cover is a wedge of m−1 two-spheres, and cubic m=1 is contractible.

Proof: the cover of the 1-skeleton is one h-edge circle; the single 2-cell of X_m has h lifts. Each attaching loop wraps the lifted circle m/h times. Contract a maximal tree in its 1-skeleton, leaving a circle with h 2-cells all attached by the same degree m/h map. This is the mapping cone of the map from a wedge of h circles to a circle with degree vector (m/h,...,m/h), up to the usual based cell-attachment identification. Precompose with a Nielsen automorphism of the free group (realized by a homotopy equivalence of the wedge) that subtracts the first circle generator from each remaining one. The new map has degree vector (m/h,0,...,0). Each zero attachment contributes a wedge S², proving the claimed homotopy type.

Thus the cover spectrum of connected covers is precisely the divisor lattice of d−2. A fixed finite coefficient test Z/a sees H^1(X_m;Z/a) of size gcd(a,m), and a homological field test detects torsion iff its characteristic divides m. Cubic 3 has trivial cyclic register, quartic 4 has order 2, quintic 5 has order 3 (degree-3 universal cover with two 2-spheres). It is possible for the finite-field point count in the original cited family to remain q^d while this entire topological cover tower changes. The field point count cannot identify this marked integral object.

No descent from three-variable complex Keller examples to planar polynomial Keller maps follows. The theorem is conditional on the cited source homotopy calculation and is a complete elementary result for that specific CW model.