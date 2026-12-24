# Three simultaneous changes are genuinely needed in the Pollock Walsh height grammar

For the [prime-power height rule](https://github.com/eliottcassidy2000/each-problem/commit/6731af42d43713f62d96a5afda086bf5c3c0c8b5), let F(z)=(z³−z)/6 and H(u,v,w)=2+F(u+v+2)+F(u+w+2)+F(v+w+2), where uvw is the prescribed gap. Pairwise balancing is insufficient for composite gaps, even when a move may redistribute all prime occurrences between the two selected positions.

At gap 360 the triple (6,6,10) is a strict local minimum up to permutations. Holding 10 fixed leaves the equal pair (6,6) of product 36. Holding 6 fixed leaves (6,10) of product 60, already the closest integer pair (there is no divisor of 60 strictly between 6 and 10). The strictly convex height increases on every other splitting of either pair, by the source's fixed-product majorization. Yet (5,8,9) has height 2382 rather than 2395. In fact the unique global minimizer up to permutation is (5,8,9): the possible smallest factors are 1 through 6. Their best pairs are respectively (18,20), (12,15), (10,12), (9,10), (8,9), (6,10). Their sorted pair-sum triples either dominate (13,14,17) coordinatewise, or are (12,16,16), the explicitly more expensive case.

## Infinite family with known allocation

Take a prime P>60 and t=P^j, j≥0. The triple (6t,6t,10t) remains pair-local for gap 360t³. To improve the unequal pair, a divisor of 60t² would have to lie strictly between 6t and 10t. Writing that divisor as d P^i with d|60, the inequalities force i=j (if i<j the normalized divisor is ≤60/P, and if i>j it is ≥P). No suitable d exists. The equal pair cannot be improved.

For the global optimum, if the P-exponents are not all j, one factor is at least Pt; its height penalty exceeds 3F(17t+2)+2. Indeed P>60 and for z≥1, F(3z)≥27F(z), while 60t+2>3(17t+2). So only uniformly scaled base allocations are contenders. The preceding coordinatewise comparisons persist, and direct expansion gives

    H(6t,6t,10t)−H(5t,8t,9t) = 11t³+2t² > 0.

Thus the local gap grows cubically and the unique global optimum is (5t,8t,9t). The scope is this independent-filler height grammar; no assertion for unrestricted Pollock representations.

## Minimal control at t=1

An exhaustive small check gives no lower example. Enumerate sorted positive triples via a³≤h, a b²≤h, and c=h/(ab) integral. For each coordinate value x, retain the least H among triples containing x. A nonoptimal triple is pair-local precisely when it equals those retained minima for every one of its coordinates. For h=1,...,359 no such triple occurs; at 360 it is (6,6,10).

## Archive connections

- [S152 ear-cut reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S152.md): the least cost on a two-coordinate slice is a valid response but not a global optimum.
- [S167 transport cover composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md): regular behavior in named local stages need not imply the same property after composition.
- [S247 safe-swap selectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S247.md): preserving the product in every safe swap still fails to connect a local minimum to a descending route.
