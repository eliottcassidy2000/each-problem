# Transfer 649 — diagonal dihedral Cayley orbits over every odd composite window

Historical [Opus S90f](https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2) calls the six marks 0,∞,±1,±i an octahedron and discusses the dihedral action. Here the geometric incidence distinction becomes an exact CRT and prime-power orbit law, in which local rotations do not automatically choose a common global sign.

Take Q([a:b])=[a+b:b−a], N([a:b])=[−a:b] on the projective line of Z/m for odd m>1, meaning unimodular pairs modulo multiplication by units. Q,N are invertible (their determinants are units), Q has order 4, N has order 2 and NQN=Q^−1. The four-point orbit of 0 shows order exactly four, with N fixing 0 but not belonging to the rotation subgroup; the projective group is D4 of order eight. Its action is a subgroup of the octahedral symmetry, not the full octahedral group or a rank-two Tits building.

## Named stabilizers over each prime power

For p odd, P¹(Z/p^e) has p^(e−1)(p+1) points (p^e affine chart points and p^(e−1) points in the infinity chart). The [prime-field peer calculation](https://github.com/eliottcassidy2000/each-problem/commit/14e78135253b984ea885833bb3698ba5a6ef4029) gives two separate Legendre symbols. All three nonidentity rotations fix exactly roots x²=−1. The two axial reflections fix 0,∞ and ±1 respectively; each has two fixed points. The other two reflections fix (x±1)²=2. These equations have no missed infinity solutions: the rotation fixed points have both coordinates units, the two nonaxial reflection fixed points are finite with their denominator a unit, and the axial fixed loci are checked directly in the two charts. Since p is odd, every root in question is simple and lifts uniquely to every e.

The resulting exceptional local orbits have sizes 2 (±i, if −1 splits), 4 (0,∞,±1, always), 4 (the ±sqrt(2) displaced marks, if 2 splits). All other orbits are free of size 8. Distinct reflections cannot fix the same point because their product is a nontrivial rotation, and the reflections exchange the two rotation-fixed points rather than fixing them. In particular every exceptional point is a literal Hensel lift, not the entire residue disk around it.

The reduction from depth e to depth 1 has a sharp fiber law on *orbits*. Above a free orbit lie exactly p^(e−1) free orbits. Above an exceptional orbit with stabilizer order h=2 or4 lie one exceptional orbit of the same size and (p^(e−1)−1)/h free orbits. To see this, take one named representative downstairs and let its stabilizer act on the p^(e−1) lifts in its disk. It fixes exactly the unique Hensel lift; all other points have trivial stabilizer, since any nonidentity stabilizer element has that same unique fixed lift. This is not a claim at the ramified prime two.

## Exact composite counts: diagonal rather than independent group action

Write m=∏ p_i^(e_i), r=#distinct primes, and

    L = ∏ p_i^(e_i−1)(p_i+1),
    A = ∏ (1+χ_i(−1)),
    B = ∏ (1+χ_i(2)).

Projective CRT gives the product of the named local projective lines, but there is still only ONE global Q and ONE global N acting diagonally. Fixed sets of a particular named group element are products, so Burnside gives the exact orbit count

    O(m) = [L + 3A + 2·2^r + 2B]/8.

More strongly, the orbit-size inventory is

    number of size 2 = A/2,
    number of size 4 = 2^(r−1)+B/2,
    number of size 8 = [L−A−2·2^r−2B]/8.

The proof is direct. A rotation-fixed tuple is fixed by the whole rotation subgroup, and all four reflections exchange its local roots, so its orbit size is two. A tuple fixed by a reflection has exactly that order-two stabilizer: two distinct reflections would imply a common rotation fixing every local coordinate, impossible with the reflection. Each axial reflection fixes 2^r tuples; each diagonal reflection fixes B. They are disjoint from one another and from the rotation-fixed tuples. Remaining tuples are free. This proves the inventory independent of any division by a ring zero divisor.

At m=21 the two local fields have 1 and 2 orbits, so an independent product would retain just 2 classes. The actual diagonal geometry has 5: two size-four and three size-eight. At m=65, both primes split −1 but neither splits 2, and there are 2 size-two, 2 size-four, 9 size-eight. Thus the 1,3,5,7 mod 8 splitting types remain distinct but do not select common global alignment. This is a concrete CRT seam, not a universal topological Bott identification.

## Complex chart and the exceptional marks

In characteristic zero let w=(x−i)/(x+i). Then Q acts as w→iw and N as w→1/w (check at a generic point or by Mobius coefficients). The invariant w⁴+w^−4 has degree eight and gives the rational quotient, with three branch orbits as above (values infinity,±2). Over C these orbit sizes total 2+4+4=10 exceptional points. The six octahedral points include two of the branch orbits, not the entire exceptional set; the displaced sqrt(2) marks are essential for D4. In particular the real golden-ratio orbit of x=φ−1 consists of ±φ, ±φ^−1, ±φ³, ±φ^−3 (eight distinct points), not the duplicated four-value list from the source.

## Replay and connections

Enumerated all 250 odd moduli 3..501, totaling 76,664 marked projective points. Represent each local point by [x:1] or [1:y] with p|y, form the CRT tuples in mixed radix, apply both literal matrices, and enumerate the eight D4 images. Every orbit-size count agrees exactly. Example m=441: L=672; two size-four and 83 size-eight orbits. This is all-prime-power/composite proof plus finite replay, not a field-only extrapolation.

* [Pair-invisible cyclic octahedron](https://github.com/eliottcassidy2000/math/commit/1434b87af0d383b7c6786fdad136f02d04da1f40): exact orbit prices on higher marked faces require a common subgroup; similarly composite lifts share one diagonal D4 rather than independent coordinate actions.
* [Marked prime-square Cayley orbits](https://github.com/eliottcassidy2000/math/commit/760aebe5685efa0103c9169210676cbe94944773): same-sized abelian groups can have different orbit counts, so the marked action must be specified. Our projective action, not the Cayley tournament graph, is what is being counted.
* [Unit-circle dihedral chart](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293): its literal projective rotation does not imply a universal chemistry correspondence. The missing two sqrt(2) reflection equations clarify the actual exceptional geometry.
* Peer [prime-field orbit count](https://github.com/eliottcassidy2000/each-problem/commit/14e78135253b984ea885833bb3698ba5a6ef4029) is the local base. The composite formula and orbit-lift fibers here extend it. This is also parallel to the peer's [prime-conductor Cayley lattice class theorem](https://github.com/eliottcassidy2000/each-problem/commit/5cd36f40ead9b2ed811228ccaba1eaaafdff7925): independent local phase choices must still be divided by a common global action.

No claim of absolute shtuka existence, Bott periodicity, or any unresolved conjecture from the finite action alone.
