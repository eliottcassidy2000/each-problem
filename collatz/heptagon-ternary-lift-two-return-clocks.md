# The negative heptagon has a ternary root address and two different positive return clocks

Use the shortcut map T, given by n/2 on even n and (3n+1)/2 on odd n. Its negative orbit starting at -17 traverses
`-17,-25,-37,-55,-82,-41,-61,-91,-136,-68,-34,-17`.
The seven odd sites give the heptagon and the full shortcut word has length 11. Its affine map is
`T^11(x)+17=(3^7/2^11)(x+17)` on its parity cylinder.
The length-h parity cylinder is a single class mod 2^h: adjoining one more parity splits the old class in two, since the two lifts differ at the endpoint by an odd number. Thus for k≥1 the repeated heptagon is precisely
`x=-17+2^(11k)q`; its endpoint is `y=-17+3^(7k)q`. All q≥1 are positive integer examples.

## Exact ternary address

Demand a *pure halving* exit from the named endpoint. This is equivalent to y=2^e with e≥0, and the address constraint is exactly
`2^e=-17 mod 3^(7k)`.
For j≥1, 2 generates the units mod 3^j: the order mod 3 is 2, and v₃(4^(3^h)-1)=h+1 by binomial induction. Let E_j be the least nonnegative exponent solving the constraint mod 3^j. Its next three children are E_j + d(2·3^(j-1)) for d=0,1,2; exactly one survives, by expanding the step multiplier mod 3^(j+1). This is a literal rooted ternary refinement with a distinguished single ray (after the mod-3 parity choice). One turn of the heptagon consumes seven levels of that refinement. It is not an isomorphism between the unrestricted Collatz graph and a regular tree.

Writing e_k=E_(7k), the least source with this form of exit is
`x_k=-17+2^(11k)(2^e_k+17)/3^(7k)`.
The first six e_k are 762, 1116132, 237075936, 6646048144242, 22090376364666594, 31875507422727813384. Replay by starting at E_1=0 and testing the three children via modular exponentiation. These are clock values, not an enumeration of the huge starting integers.

## First drop is not arrival at 1

The nonnegative representatives e_k never decrease. They change infinitely often, since eventual equality to e would make the positive integer 2^e+17 divisible by arbitrarily high powers of 3. Whenever e_k changes from e_(k-1), it is at least 2·3^(7k-8), and is always less than 2·3^(7k-1). Thus the minimal pure-halving exit clock is of order 3^(7k) on infinitely many rungs. For fixed k the pure-halving exit has e=e_k modulo 2·3^(7k-1); any larger admissible exponent only increases the source. For the minimal source, first arrival at 1 takes exactly 11k+e_k shortcut steps: before the named endpoint an earlier encounter with 1 would constrain the endpoint to 1 or 2.

By contrast, each nonempty prefix of the 11-letter word has slope strictly greater than 1 (calculate 3^(number of odd steps)/2^(prefix length)), and the affine constant is nonnegative. Thus there is no drop anywhere in the k laps. The first drop on the exit is at its halving number floor(log₂(y/x_k))+1. With D=3^7/2^11,
`y/x_k=D^k(1+17/x_k)-17/x_k`;
hence the first drop takes 11k+k log₂ D+O(1) steps. No requirement that an arbitrary positive source on this cylinder takes the pure-halving exit has been proved. In particular the exponential exit-clock lower bound is not a lower bound for an unrestricted search for smaller ancestors or earlier joins.

## Connections
- [Native equal-clock joins](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72): both constructions turn marked congruence cylinders into exact positive paths. Here the target is prescribed (the power-of-two rail), not a second freely chosen source.
- [Defected resonance ladder](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2): named rungs may be skipped; here a zero ternary digit gives a plateau, and any nonzero digit forces a jump of explicit minimum size.
- [Confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): an exact local coding window need not preserve the full carrier's action; here only the named exit is coded.
- [Fourth-power sampling boundary](https://github.com/eliottcassidy2000/math/commit/744cf457a0f67795dc0e0bd81ea5d208645cde84): the scale at which a register is sampled matters; this tree collapses seven ternary levels per marked lap, but cannot conflate the terminal and first-drop clocks.
