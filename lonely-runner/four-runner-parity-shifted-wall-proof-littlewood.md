# Four-runner geometric proof by parity-shifted walls (Oracle S522o)

Source [S522o](https://github.com/eliottcassidy2000/math/commit/5b3e21b43543ed420c200822acea499eefdae1c3) proves n=3 via a center grid and only tests n=4 in a finite box. Here is a complete elementary n=4 proof using the same central-box/phase-wall geometry, with no enumeration beyond finite grid facts. This is a proof of a known small Lonely Runner case, not a new resolution of the general conjecture.

Normalize three distinct positive integer speeds to gcd1. The target distance is 1/4. For an odd speed v, the two phases t and t+1/2 have distances d and 1/2−d, so at least one is safe; exactly at d=1/4 both are safe. For an even speed the distance is unchanged.

If all three speeds are odd, t=1/2 works. If exactly one is odd, the two even speeds have a simultaneous distance≥1/3 time by the source's two-speed center-grid proof (reduce their own gcd; sample maximal far centers of the larger speed, with grid spacing≤1/3, handling {1,2} by t=1/3). Retain that time or shift it by1/2 to make the odd speed safe. Both evens stay safe.

It remains the case of two odd speeds a,b and one even c. Consider the wall times t=(2k+1)/(4a) for the odd speed a, at which a is exactly distance1/4. If at any such wall c is safe, the half-shift t↦t+1/2 makes b safe without losing a or c. Thus a single odd-wall hit suffices.

Write c=2d and g=gcd(a,d), a'=a/g (odd), d'=d/g. On these odd-wall times the c phases are
 d'(2k+1)/(2a') mod1.
This is a coset of the grid of spacing1/a'. If a'≥3 then the closed safe interval [1/4,3/4] has length1/2≥1/a', so some wall hits. If a'=1 then the only phase is d'/2 modulo1, safe exactly when d' is odd. Hence the wall grid for odd a misses c **if and only if 4a divides c**.

Repeat for b. Either an odd-wall hit supplies the lonely time, or 4a|c and 4b|c. In that residual, take t=1/2+1/(4c). Since c even, its phase is exactly1/4. The odd speeds a,b have phases 1/2+a/(4c), 1/2+b/(4c), both in [1/2,9/16], since max(a,b)≤c/4. They are therefore safe. This exhausts all primitive banks and proves n=4.

The construction separates the residual resonance of the initial largest-speed center grid from an exact **odd wall with parity companion**: if the wall grid genuinely fails, a divisibility certificate supplies the other time. This directly answers the source's finite-box frontier without claiming that its observed residual {1,k,k+1} is an exhaustive family.

Three archive connections: [phase pair holdback](https://github.com/eliottcassidy2000/each-problem/commit/5d3b7967e48d2a67c87691da07503ce2d78ecf0f), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac); the [pair-sum opposing blocker theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/9e61226a0c8f715a702d88895b1a6f0cd8875e86) provides a general exact metric witness list. At larger n, a half-shift must make more than one odd blocker safe simultaneously, so this proof does not settle unrestricted n≥5, let alone n14.
