# A physical three-fiber obstruction to pairwise coverage at a sevenfold refinement

The [abstract three-window obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798273230240789) really occurs for unit speeds and unit phases in the [shared seven-lift model](https://github.com/eliottcassidy2000/each-problem/commit/47999a061846004242a4b5df0721f5df6d67c13b). It does not use a zero speed or a phase divisible by 7 or by p. At Q=14p and threshold 1/14 on the next grid 7Q, use old phases b=1,3,15. At p=43 an explicit ordered speed set is

    v=(601,411,419,417,409,379,499).

Each pair of phase fibers admits a choice of the seven speed lifts covering that pair, but no choice covers all three at once. Moreover the same marked obstruction can be realized at every prime p≥61, with residues described below. These are local three-fiber cover statements, not a claim that the seven rows cover an entire grid.

### From actual remainders to the offset swap

For each b let c_b(v)=floor(bv/Q+1/2). The quantity bv−Qc_b(v) is its unique centered old residue. It is a p-unit, hence not a dangerous-band endpoint ±Q/2. In the next modulus, a lifted phase b+Qj is bad for lifted speed v+Qt precisely when

    v j+b t ≡ −c_b(v) (mod 7).

Indeed its product must be congruent to that centered old residue; the extra term Q²jt vanishes modulo 7Q. In the phase-b fiber normalize its label by b⁻¹. With X the danger label in the b=1 fiber, the new label is

    X + v⁻¹(c_1(v)−b⁻¹ c_b(v)).

The concrete offsets for b=3 and 15 are d=(0,1,2,3,4,5,6) and e=(0,1,2,3,4,6,5). For the first two windows take X=d; for the first and third take X=e; for the last two take X=0. These are actual speed lifts via t=−vX−c_1(v) mod7. But if X+d and X+e are both permutations, their last two values must swap (no other values change). Since the offset difference there is +1 and −1, this forces X_5=X_6, defeating the first window.

### Exact interval construction at all large primes

Choose each speed in the indicated open interval for v/Q, with the shown residue mod14, excluding multiples of p. The three displayed carries are then constant.

| row | residue mod14 | interval for v/Q | (c_1,c_3,c_15) | (d,e) |
|---:|---:|---:|---:|---:|
| 0 | 13 | (29/30,1) | (1,3,15) | (0,0) |
| 1 | 5 | (19/30,7/10) | (1,2,10) | (1,1) |
| 2 | 13 | (19/30,7/10) | (1,2,10) | (2,2) |
| 3 | 11 | (19/30,7/10) | (1,2,10) | (3,3) |
| 4 | 3 | (19/30,7/10) | (1,2,10) | (4,4) |
| 5 | 1 | (17/30,19/30) | (1,2,9) | (5,6) |
| 6 | 9 | (23/30,5/6) | (1,2,12) | (6,5) |

The shortest interval in v has length Q/30=7p/15>28 at p≥61, so it contains at least two points of each prescribed residue mod14. All intervals have length <p, hence at most one excluded multiple of p regardless of residue. The rows are distinct because they occupy disjoint intervals or different residue classes. At p43 the displayed explicit tuple gives an extra case. Directly multiplying the seven lifted speeds with every phase lift gives coverage-size triples (7,7,5), (7,5,7), (1,7,7) for the three witnesses above.

### Bridges

- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivate tracking the exact two places touched by the swap.
- [All-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) separates pair admissibility from a globally shared lift.
- [Local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) suggest comparing named supports before collapsing them to a number. Here the two changed coordinates alone force the obstruction, but only after establishing that the abstract offset bank has a physical realization.
