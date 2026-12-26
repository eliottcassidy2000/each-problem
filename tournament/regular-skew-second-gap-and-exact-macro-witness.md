# The second regular skew gap and an exact-norm witness for square-root edit stability

These are two scales of the same finite stability problem. The maximum skew norm is cot(pi/(2n)), with the equality class characterized by [Deng–Li–Shader–So](https://doi.org/10.1080/03081087.2017.1357676) (switching and relabeling of the transitive tournament). For regular odd tournaments the alternating sign word makes this precisely the carousel class; in the transitive order, regularity says the upper sign sum equals the lower sign sum at every site, so consecutive signs are opposite.

## Microscopic: the second regular class has gap of order n^-2

For odd n>=7 take the regular carousel in its switched transitive chart. Its signs in that chart are (-1)^(i+j) for i<j, with indices beginning at zero. The triple (0,1,4) is cyclic, so reversing its three arcs keeps every named score. After undoing the alternating sign switch the four-card (0,2,4,5) has exactly one changed arc, (0,4). Its Pfaffian is 3, whereas all transitive four-cards have Pfaffian 1 and switching or permuting can only change its sign. The repaired tournament therefore lies outside the carousel class.

Test the new skew matrix against the exact old top plane, whose coordinates have radius sqrt(2/n) and projective angular spacing pi/n. Its Rayleigh loss at the three edges is
`(4/n)(sin(pi/n)+sin(3pi/n)+sin(4pi/n)) <= 32 pi/n^2`.
Together with the [general second-class lower bound](https://github.com/eliottcassidy2000/each-problem/commit/1a1b9e4bb56ae08714afa1bf97489edbd89b37b2) this proves an order-n^-2 gap also on the regular slice. The three edits are minimum in number: the difference of regular tournaments is an Eulerian set of changed arcs, so a nonempty difference has at least three arcs. This is not the exact numerical second norm.

## Macroscopic: exact deficit, triangle-only fibers

Here is a complementary construction to the local Paley-slot examples. Let m,h>=3 be odd, b=3h and n=mb. Start with a regular m-carousel and substitute identical regular b-vertex fibers, each a cyclic triangle of three regular h-vertex subfibers. The coarse and internal regularities give regularity of the whole tournament. The orthogonal decomposition into fiber-constant vectors and fiberwise zero-sum vectors gives the exact norm `b*cot(pi/(2m))`: the first summand multiplies the founder skew matrix by b; on the second the cross-block action vanishes and the norm is at most b. Hence the normalized deficit is
`cot(pi/(2n))/n - cot(pi/(2m))/m = pi*(1-b^(-2))/(6*m^2) + O(m^-4)`.
No Rayleigh approximation is needed to get its leading constant.

Any carousel repair, under any relabeling, needs Omega(m*h^2) flips. Charge intra-fiber changes to their fiber; charge a cross-fiber change to the fiber it originally entered, so no such change is double charged. Consider one fiber. If some original outside dominator retains at least h/2 out-neighbors in each of the three subfibers, the retained vertices lie in a transitive out-neighborhood in the final carousel. Initially all triples taking one from each retained group are directed triangles. At least (h/2)^3 must be hit by an internal changed arc, and one such arc hits at most h, costing at least h^2/8. Otherwise each outside dominator lost at least h/2 arcs to this fiber. There are (m-1)b/2 such dominators, also forcing at least h^2/8 changes charged to this fiber. Summing gives the lower bound. Choosing h=m shows the square-root edit exponent cannot improve even allowing additive O(n) errors, now with an explicitly evaluated spectral deficit and without a Paley fiber.

These are norm and edit statements, not Hamilton-count comparisons. The small construction was checked with exact signs at n=7,9,11,31; both proofs apply to every stated size.
