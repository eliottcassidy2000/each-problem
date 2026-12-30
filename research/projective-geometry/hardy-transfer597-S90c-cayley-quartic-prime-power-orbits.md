# Transfer 597 · S90c: Cayley tetrad quotient over odd prime powers and CRT

Archived source: [opus S90c, a9a67d0adba96d0fc41bb4311b81103e37fb8373](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373), including [monad_cayley_s90c.py](https://github.com/eliottcassidy2000/math/blob/a9a67d0adba96d0fc41bb4311b81103e37fb8373/04-computation/monad_cayley_s90c.py). Its order-four action is correct. The actual ordered orbit of 2 is (2,-3,-1/2,1/3), not (2,3,-1/2,1/3). The cross ratio (a-c)(b-d)/((a-d)(b-c)) equals 2, and is 2 for every free ordered Cayley orbit, by conjugating to (w,iw,-w,-iw). The archived 8/7 is the ratio after changing the sign of the second point. The asserted product equality of independence-polynomial evaluations also fails already for P=1+x: (1+2)(1-1/2)=3/2, whereas (1-3)(1+1/3)=-8/3. The trace of the companion of x³-x²-x-1 has trace sequence initialized 3,1,3 and indeed gives 131 at exponent 8 by Newton identities and the recurrence. No categorical monad or covering of tournament path counts is inferred.

## Actual quotient

For an odd prime p and R=Z/p^e, define Q on projective line by [X:Y] -> [X+Y:Y-X]. The matrix determinant 2 is a unit. Q² acts by -1/x and Q^4=Id. Define its invariant degree-four map
T([X:Y])=[4XY(Y²-X²):X⁴-6X²Y²+Y⁴].
This is well-defined: over the residue field simultaneous vanishing of the coordinates would require XY=0 or X=±Y; in all these cases the other coordinate of a primitive pair is nonzero. Over a ring containing i²=-1, the unit determinant change w=(Y+iX)/(Y-iX) conjugates Q to w→iw. Applying that same change to the output of T gives w^4, by directly expanding (Y+iX)^4.

### Nonsplit p=3 mod4

In the unramified quadratic extension S=R[i] each primitive projective point has Y-iX a unit. Its w lies in the norm-one group of S units. Conversely any norm-one unit w corresponds uniquely to a projective point: if w+1 is a unit solve X/Y=(w-1)/(i(w+1)); otherwise w-1 is a unit and solve its reciprocal. Conjugation fixes the returned base-ring coordinate. The fourth-power map on this group has kernel exactly {1,i,-1,-i}: this holds in the residue field and each root lifts uniquely because 4 is a unit. Consequently every nonempty T fiber is exactly a Q orbit, of size 4. There are (p+1)p^(e-1)/4 fibers.

### Split p=1 mod4

Hensel lifts i in R. The change w is an invertible projective coordinate. Unit w gives fibers of size 4, with (p-1)p^(e-1)/4 image values. Near w=0 an element has valuation t≥1 (w=0 treated as infinite valuation). If 4t<e, w^4 has valuation 4t and its unit part is known only modulo p^(e-4t). Any prescribed fourth-power unit part has exactly four roots modulo that precision, each lifting to p^(3t) units in the source modulo p^(e-t). Thus there are (p-1)p^(e-4t-1)/4 distinct nonzero fiber values at that valuation, each with exactly 4p^(3t) points and p^(3t) actual Q-orbits. Near ∞ the identical description holds in reciprocal coordinates. The branch-zero fiber consists exactly of w divisible by p^ceil(e/4), hence has p^(e-ceil(e/4)) points, one fixed point and the rest in free 4-orbits. Branch-infinity is symmetric. There are just two fixed points, even for Q²; the total orbit count is ((p+1)p^(e-1)-2)/4+2.

This proves a strict loss of the invariant quotient over thicker split rings, despite its exactness over fields. E.g. p=5,e=5: each branch fiber is 125 points, precisely 32 actual orbits; each t=1 nonzero ramified fiber is 500 points, precisely 125 orbits. The 125/32 relation is a literal ramification count, not an identity with the tournament or Moore constructions.

### CRT is another loss shore

For odd n, projective points and the quartic map factor over prime powers via CRT; a fiber size is the product of the local sizes. But Q acts *diagonally* with one common phase, not independently at each prime. Every global orbit has length one or four. A fixed point can occur in a fiber only if every local coordinate is a split branch value; in that case precisely one fixed point lies in it. With F the number of points and f=0 or 1 that fixed-point count, the number of diagonal Q-orbits in the fiber is (F-f)/4+f. In particular at n=15 there are 24 projective points, six actual Q-orbits, and invariant fibers of sizes 4,4,16. The last fiber's 16 and the archived floor defect 32 are actual counts on separate objects; the loss of synchronized phase explains why one cannot identify the invariants. All primes nonsplit and e arbitrary give exactly 4^(omega(n)-1) diagonal orbits per nonempty map fiber.

## Replay
Direct homogeneous projective enumeration for all p in {3,5,7,11,13,17} through exponents e<=6 with p^e<=65000 compared Q^4, T invariance, entire fiber histogram and orbit count: 103,714 projective points. Representative outputs:
|p|e|actual orbits|fiber size : multiplicity|
|---:|---:|---:|---|
|3|1|1|4:1|
|3|4|27|4:27|
|3|5|81|4:81|
|5|1|3|1:2, 4:1|
|5|4|189|4:125, 125:2|
|5|5|939|4:625, 125:2, 500:2|
|7|1|2|4:2|
|7|4|686|4:686|
|7|5|4802|4:4802|
|11|1|3|4:3|
|11|4|3993|4:3993|
|13|1|5|1:2, 4:3|
|13|4|7691|4:6591, 2197:2|
|17|1|6|1:2, 4:4|
Use representatives [x:1] for all residues x and [1:y] for y divisible by p. Compute Q and T using the homogeneous formulas, normalize by whichever coordinate is a unit. Count distinct targets and group Q orbits explicitly.

## Archive transfer
- [unit-frame integral masks](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md) separate the nonunit valuation shore.
- [marked Kummer seams](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) distinguish finite branch multiplicities and true inverse-limit torsion.
- [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) remind us that diagonal and independent clocks are distinct.

Erdős's recent projective Paley inversion result uses the actual point at infinity to restore endpoint marks; the quartic invariant here instead *forgets* phases, giving exact branch and CRT collision tariffs. The result does not require identifying a geometric monad with tournament homology.
