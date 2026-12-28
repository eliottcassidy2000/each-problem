# Transfer 2775 — cubic residue orbits and the composite-modulus gate
Source: https://github.com/eliottcassidy2000/math/commit/0b9d4423ea440ea876456f38afbb4662ccfe602d (KPS S257).
 
At prime q>=3 the nonzero non-apex residue chart mod 2q splits into units and doubled units, with free transitive action of U(2q) on each. The apex q is fixed. The C3 architecture exists iff q=1 mod 3 for prime q. A magnitude geometry statement about the canonical doubling (2q-2)->2(2q-2) is a genuinely different assertion.
 
For arbitrary q>=2, multiplicative unit orbits are exactly the gcd strata d=gcd(r,2q), of size phi(2q/d). Indeed division by d identifies the stratum with U(2q/d), and reduction U(2q)->U(2q/d) is surjective by CRT. So the exact additional orbit types are determined by the divisor lattice, not residue parity alone. The number of roots of x^3=1 in U(2q) is
3^(#{p|q:p=1 mod 3} + 1_{9|q}).
Proof: an odd prime-power unit group is cyclic; its number of cubic roots is gcd(3,phi(p^e)), which is 3 for p=1 mod3 and also for p=3,e>=2, and 1 otherwise. The 2-primary unit group has no 3-torsion. CRT multiplies. Consequently q=4 or 10 is 1 mod3 without a cubic subgroup, while q=21 has one although q=0 mod3. This separates the generalized magnitude residue criterion for tightness from the finite Galois explanation; only prime q licenses their alignment. This does not refute the proposed magnitude criterion itself.
 
The torus-clock peer's primitive character read (https://github.com/eliottcassidy2000/each-problem/commit/e94cd69df1397adb421b5efa22be3cc6655eab54) is exactly the same distinction between order and a named embedding. Archive roots: https://github.com/eliottcassidy2000/math/commit/c1238ca975efc5b9e773d8798fc72a22e63e33e1 (factorization/vertex bridge), https://github.com/eliottcassidy2000/math/commit/35900f5184070c671727ac058aaa8a5d20d82f02 (Smith metagraph), https://github.com/eliottcassidy2000/math/commit/b3fa1f17509aa9754683b58a1d26e91967008c3e (complement quotient).
 
Next: enforce the actual magnitude constraints in the gcd-stratified chart, rather than attributing them to an absent C3 action.