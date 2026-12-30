# Four isolated singular points cannot be coplanar

This closes the general-position check left in [the singular-surface compiler audit](https://github.com/eliottcassidy2000/each-problem/commit/ceb79c2478be3227e1e82462eff8842f8e4252ac). Work over an algebraically closed field of characteristic zero. Let X be an integral cubic surface with isolated singularities.

Any three distinct singular points are noncollinear: every first partial derivative restricts to a binary quadratic on their line, vanishes at all three, and hence vanishes identically. Euler's identity then puts the whole line in the singular locus, contradiction.

Suppose four isolated singular points P1,...,P4 are coplanar in H. No three collinear. The plane restriction C=F|H is a nonzero cubic (otherwise the surface has a plane component). At each P_i all tangential derivatives of C vanish, so all four are plane singularities. More directly, for each pair P_i,P_j the line in H through them is contained in C: restriction of C to that line has two distinct roots of multiplicity at least two, exceeding degree three. Because no three of the points are collinear, the six connecting lines are distinct. A nonzero degree-three homogeneous polynomial on a plane cannot be divisible by their six different linear equations. Contradiction.

Thus any four distinct isolated singular points are noncoplanar. The direct argument avoids any exceptional-curve or genus classification, and applies to nonreduced plane restrictions as well. This justifies the four-axis reciprocal-linear parametrization in the audit, once the classical at-most-four bound is imported. The affine avoidance in that parametrization uses a dense rational inverse chart, so no separate smooth-point theorem is needed in the transitive four-point case.
