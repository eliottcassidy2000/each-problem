# Math transfer 413–415: actual unmarked substitution at 243 and 729

Archive lenses: [S90e, local reversed-arc portal](https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5), [S90f, paired symmetry evaluations](https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2), and [S90g, “remove the null state, retain the correction”](https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8). Here actual count-preserving padding removes a redundant local coordinate, parity pairs the unit evaluations, and the next residue detects an explicitly different correction. No homology or spectral identification from those sources is assumed.

Let Q be the tournament path-cover polynomial, H=Q(1) a 3-unit, and pad by ordinal sinks, which multiplies Q by t^r without changing H. For M=3^a take r≥a−1 normalizing to parity epsilon and Q(2)=epsilon H modulo M. Such an r exists in the interval of length 2·3^(a−1) beginning at a−1 by the [normalization at 81](https://github.com/eliottcassidy2000/each-problem/commit/d303990701f96060ae04924c72165d0018ce9620). Below all Taylor coefficients refer to the normalized polynomial. Put E=Q^[2](1), F=Q^[3](1), J=Q^[4](1).

* At 243 the stable unmarked context class is exactly H mod 243 and E mod 9.
* At 729 the stable unmarked context class is exactly H mod 729, E+9J mod 27, and F mod 3.

“Stable” means that the two sources may be independently sink-padded to become equivalent in every unmarked context. A common desired final parity can be prescribed. These classifications describe equality; no claim that every formal jet value is physically achievable is needed.

## Proof

By the [double-factorial criterion](https://github.com/eliottcassidy2000/each-problem/commit/1a3f53b50ef0a7c8846f2541e034f831d38134a6) both moduli truncate at c=9. Equality of weighted Newton differences (c−1)!Δ^c Q(0) at c≤8 is equivalent to equality of weighted values (c−1)!Q(c) at 1≤c≤8: the change is triangular and each earlier value's factorial divides the current multiplier. The two unit readings 1,2 are normalized, and multiples of 3 vanish.

Since Q(−2)=H, expand Q(1+3u) around u=0 and −1. In comparing the weighted values, precision no greater than 243 is required at 4,5 and no greater than 81 at 7,8. Modulo 243 this expansion eliminates the slope as

    Q(1+3u)−H ≡ 9E (u²+u) + 27F (u³−u) + 81J (u⁴+u).

Use u=1,−2,2,−3, reflecting the negative arguments by parity to get 4,5,7,8. The first two residuals are 18(E+9J) and 18(E+9J)−162F before applying the common parity sign to the second. The latter two are each 54E modulo 81 before that sign. At M=243 the factorial multipliers on positions 4,5 have valuation one, so the first pair sees E mod9 and does not see F,J. Positions 7,8 have valuation two and supply no new distinction. At M=729 positions 4,5 see E+9J mod27 and F mod3, while 7,8 see only E mod3, already determined.

For necessity even if equality first holds after arbitrary paddings, the equal context registers imply equal H and Q(2). Since H is a unit this also forces common parity mod 3 from Q(2)/H. Further pad both by the same normalization exponent; congruence persists because sink padding is an unmarked context. Normalizing in a different representative exponent adds a multiple of 2·3^(a−1), which leaves all evaluations on units unchanged and, once r≥a−1, keeps the nonunits zero. Thus the stable tests do not depend on the chosen representatives.

## Actual witnesses

At 243 the [two H=23 boards already used at 81](https://github.com/eliottcassidy2000/each-problem/commit/d303990701f96060ae04924c72165d0018ce9620) now separate: t^6+10t^4+12t² and t^6+12t^4+10t² take respectively 28 and 128 sinks for the even gauge and have E mod9 equal to 4 and 7. Their G4 values are 117 and 198 mod243.

At 729 take outgoing bitmask rows (198,228,224,7,111,73,8,120) and (244,33,50,7,170,136,190,14). Their original Q are t^8+28t^6+140t^4+112t² and t^8+28t^6+146t^4+106t². Both have H=281. After 378 and 390 sinks, respectively, they share E+9J=23 mod27 but have F=0 and 2 mod3. G4 agrees at 252; G5 is 162 versus 405. At 243 these boards are equivalent by the first criterion. To replay Q, enumerate disjoint odd-cycle packs by smallest remaining vertex: either make it a singleton or choose the support of its unique pack cycle and multiply by twice the number of cycles on that support. A pack contributes 2^(number of cycles) t^(number of vertices minus total cycle defect), by applying the odd-cycle formula to each of the t color classes. Newton replay is the same weighted finite-difference computation as in the cited 81 note.

These are uniform context congruences after padding, not bounded integer lifts, strongness-preserving substitutions, or equivalence for marked endpoints.
