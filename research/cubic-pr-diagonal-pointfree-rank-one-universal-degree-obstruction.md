# Explicit point-free persistent-rank-one example and the universal degree obstruction

This expands the peer's example for [the proper moduli index target](https://github.com/eliottcassidy2000/each-problem/commit/8cc0b294ec24cedc076942d11139e699f40d6693) and [universal polarization caution](https://github.com/eliottcassidy2000/each-problem/commit/d64375dcea48a6aa30b7d9d5b6a935c0c98fdcb1).

Let
    X0: x³+2y³+7z³+49w³=0.
It is smooth over Q. Over Q_7, cubes of nonzero residues are ±1. Hence −2 is not a cube, so for any x,y not both zero,
    v7(x³+2y³)=3 min(v7(x),v7(y)).
If both have equal minimal valuation, reduce after dividing by that valuation power; cancellation would force −2 to be a cube mod7, impossible. The other two terms have valuations 1+3v7(z) and 2+3v7(w). Treat zero terms as infinite valuation. The three finite valuations lie in distinct residue classes mod3, so there is a unique least valuation and the sum cannot vanish unless every variable is zero. Thus X0(Q_7)=∅ and X0(Q)=∅.

## Persistence over degree coprime to three

This local proof alone can be sharpened directly for any finite K/Q_7 of degree prime to3. The ramification index e and residue degree f are prime to3. The 7-adic valuations become 3 min(v(x),v(y)), e+3v(z),2e+3v(w), still distinct modulo3. In the residue field F_{7^f}, the element −2 remains noncube: over F7(μ3), adjoining its cube root gives degree three, and f is prime to3. Hence the valuation argument persists. For any global extension L/Q of degree prime to3, at least one local field factor over 7 has local degree prime to3, since their degrees sum to [L:Q]. So no closed point of X0 has degree prime to3. A rational line section gives a degree-three zero-cycle, hence ind(X0)=3, without invoking CSD.

## Geometric invariant rank

Over Q(ζ3), the cube classes of 2 and 7 are independent: valuations at unramified primes above 2 and 7 distinguish their exponents modulo three (Q(ζ3) is unramified at both). Therefore a Galois automorphism can multiply the chosen cube root of 2 by ζ3 while fixing the cube root of 7 and ζ3. On the lines of the diagonal surface this acts as scaling the y coordinate by ζ3 (up to inverse convention). The 27 lines arise from three pairings of four coordinates, each pairing with nine choices of cube-root ratios. The scaling changes exactly the root label in the pair containing y, so each pairing splits into three orbits of three lines. Each such orbit is a tritangent triple: the other pair equation is fixed, giving a plane in which the three distinct lines are the plane cubic section. Their class sum is H.

Since the classes of all 27 lines span Pic(X0_bar)⊗Q, invariant classes under this cyclic C3 are spanned by the orbit sums (averaging is exact in characteristic zero). Every orbit sum is H; hence invariant rank is one. Over any extension of degree prime to3 the new Galois subgroup contains a Sylow three-subgroup of the original line group. This Sylow contains some conjugate of the displayed C3, whose invariant space is still QH. Persistent rank one follows.

## Consequence for the moduli

The peer's proper Gieseker transfer shows that a moduli closed point of degree prime to3 would give a zero-cycle on X0 of degree prime to3, using the stable gerbe or strictly semistable support extraction. That contradicts the explicit local obstruction above. Conversely there is a morphism X0→M given by p↦[I_p(H)⊕I_p(H)], so trace of the degree-three line section gives moduli a degree-three zero-cycle. Therefore ind(M(X0))=3.

For any rational polarization/top intersection on M(X0), its zero-cycle degree must be a multiple of3. If a top intersection number is computed by a family-wide deformation-invariant formula and the corresponding line bundle exists over Q on this example, the same computed number is divisible by3. Such a universal formula cannot give the needed cycle on other smooth cubics without additional input-specific arithmetic data. This is not a claim that every possible ample line bundle class on every moduli fibre has the same degree; the hypothesis of a universal class/formula is essential.

This gives an unconditional explicit arithmetic witness for the limitation on the universal moduli-degree approach, rather than merely a hypothetical warning. It does not exclude input-specific moduli intersections or effective rational point finding.
