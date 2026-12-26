# Joint mixing of forward and reversed-forward Collatz gap numerators

This extends the [fixed-time positive-composition pair switch](https://github.com/eliottcassidy2000/each-problem/commit/35c9058abaac8eb1a4ea580d283d00be2b3e7c14) to two tests on the **same** positive gap word. The reversal is a new forward itinerary, not automatic backwards traversal of a cycle. Fix k positive gaps of total n with alpha<=n/k<=beta, where 1<alpha<=beta<infinity, and sample uniformly on these compositions. For M coprime to 6 let G_i be cumulative gaps, z_i=2^G_i/3^i modulo M, G_0=0. Set
```
F = sum_(i=0)^(k-1) z_i,        R = sum_(i=0)^(k-1) z_i^(-1).
```
Uniformly in target a,b modulo M, the absolute difference of Pr(F=a,R=b) from 1/M² is O(exp(-c k/M²)), with constants depending only on the compact ratio range. On a ray M | (2^n-3^k), the two quantities are exactly the normalized forward and reversed-forward numerators. In fact without a ray assumption, the reversed normalized numerator has the same zero condition as R for the reversed indices it reads after applying the endpoint scaling only when 2^n/3^k=1 mod M; the stated mixing of F and R does not require this ray assumption.

## Two switch blocks with relatively prime determinants

Fix all totals of consecutive disjoint gap pairs. Orders in different pairs are then independent. Switching (1,2) with (2,1) in a total-three pair changes exactly one z_i, from z to 2z. The switch vector in the two tests is (z,-1/(2z)). Switching (1,3) with (3,1) in a total-four pair gives (3z,-3/(4z)); the third possible word (2,2) is kept, not discarded.

Use disjoint four-slot groups (two gap pairs each). If the pair totals are (3,3), the two low first-order midpoint values satisfy z'/z=8/9. The two switch vectors have determinant -17 times a unit modulo M, since (8/9)^2-1=-17/81. If the totals are (3,4), the same midpoint ratio applies, and the two switch vectors have determinant 47 times a unit, since 2(8/9)^2-1=47/81. These are statements over Z/M, with all denominators and the multiplier 3 in the total-four switch units.

Take any nontrivial character (u,v) modulo M. If (17u,17v) is nonzero, no (3,3) group can have both its switches annihilated by that character: multiply a hypothetical pair of zero dot products by the adjugate of its switch matrix. Otherwise (47u,47v) is nonzero because 17 and 47 are coprime, so no (3,4) group has both annihilated. Thus at least one of the two types supplies a nonzero projection at every occurrence, even for composite M and imprimitive characters.

For a nonzero projected switch in a total-three pair, the character average has magnitude <=cos(pi/M). In a total-four pair the two identified switch choices have individual weight 1/3; their average with the third choice has magnitude at most (1+2 cos(pi/M))/3. Hence either kind gives a per-active-group contraction at most 1-c0/M². Changing the order inside a pair does not change any other cumulative exponent outside that pair; this is what permits multiplication of the character factors.

## Conditioning on exact physical time

Use independent geometric gaps temporarily with probability p=k/n. The two four-slot group types each have positive probability bounded away from zero on the compact ratio range. Binomial lower-tail bounds and conditioning on the sum n (whose probability is of order k^(-1/2)) show that both types occur linearly often except with exponentially small probability on the positive-composition slice. For every nontrivial character the preceding determinant test then gives exponential decay on the k/M² scale. Inversion on (Z/M)^2 proves the claim.

For the stated ray interpretation, reverse the ordered gaps and use g'_j=n-G_(k-j). With 2^n=3^k modulo M the reversed list of normalized summands is exactly (1,z_(k-1)^(-1),...,z_1^(-1)). This does not show a palindromic cycle exists or that a genuine Collatz cycle must pass the extra reversal test. It gives no uniformity at a whole exponential-size denominator, and no trajectory convergence assertion.
