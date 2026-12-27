# The sharp four-dimensional unit-spine tournament threshold is 26

Let p_0,...,p_(n−1) be points in Euclidean four-space. Assume all distinct pairs have distance at least 1 and consecutive points have distance exactly 1. Direct unit edges forward in this order and all other edges backward. The resulting tournament is strongly connected for n≥26, and this is sharp. This is a four-dimensional extension of the [unit-spine threshold construction](https://github.com/eliottcassidy2000/each-problem/commit/d1b4f48cdf10dd23314a55976b3cecc2bcdb8fc0), not a claim about the ordinary unit-distance graph's chromatic number.

## Cuts

If the tournament is not strong, there is a nonempty partition A→B. A consecutive B,A pair would be a forward unit arc, so all A precedes all B. Every cross distance is therefore exactly 1.

If a side is a singleton, [Musin's four-dimensional kissing theorem](https://annals.math.princeton.edu/2008/168-1/p01) bounds the opposite side by 24.

If both sides have at least two points, their affine direction spaces are orthogonal: subtract the four equal squared cross distances arising from two points on each side. Thus the two dimensions are positive and sum to at most four. Each side lies on a sphere of radius at most sqrt(3)/2 in its own affine span: intersect the two unit spheres about two opposite points, whose separation is at least one, and then restrict to the affine span.

A one-dimensional affine side has at most two points. A two-dimensional side has at most five: among six points on its circle two would subtend an angle at most 60 degrees and have chord strictly below 1. For a three-dimensional affine side, normalize its circle's higher-dimensional counterpart to the unit two-sphere. Pairwise dot products are at most 1/3. The open caps of half the minimum angular distance are disjoint; the cosine of that half-angle is sqrt(2/3). Their area gives a cardinality bound 2/(1−sqrt(2/3)) = 6+2 sqrt(6) < 11, so the side has at most ten points. The combined dimension cases are therefore at most 5+5 or 2+10. In particular a non-singleton cut has at most twelve points, much smaller than a possible singleton cut.

## Witness at 25

Use the origin first, then the 24 signed permutations of (1,1,0,0), all scaled by 1/sqrt(2). The order below is a unit cycle on the 24 nonzero points (the last also meets the first), so prepending the origin is a unit spine:

    (-1,-1,0,0), (-1,0,-1,0), (-1,0,0,-1), (-1,1,0,0), (-1,0,1,0), (-1,0,0,1)
    (0,-1,0,1), (0,-1,-1,0), (0,0,-1,1), (0,1,-1,0), (0,1,0,1), (0,0,1,1)
    (1,0,0,1), (1,0,-1,0), (0,0,-1,-1), (0,-1,0,-1), (1,-1,0,0), (1,0,0,-1)
    (1,1,0,0), (0,1,0,-1), (0,1,1,0), (1,0,1,0), (0,0,1,-1), (0,-1,1,0)

In unscaled coordinates, consecutive differences have squared norm 2, and every distinct pair has squared distance at least 2. The origin is a source since its 24 distances are all 1. Exact integer verification also gives 120 unit edges including the origin contacts. For this order the unit-edge sum of spans is 862 and the sum of squared signed unit degrees is 920, hence the archived threshold identity gives 402 directed triangles. None of these auxiliary counts is needed for the threshold.

## Earlier lenses

- [Cuboctahedron alternating-group graph](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/07-reflections/the-alternating-group-graph-is-the-parity-key-AG4-is-the-cuboctahedron-unit-distance-s683b.md): the three-dimensional kissing shell already has a literal unit graph, while this proof needs the analogous 24-site shell plus an actual order.
- [Four-tournament score solids](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/hardy-tournament-score-solids-four-state-parity-quotient.md): its 24 signed permutations are three-dimensional score sites, not the four-dimensional contacts used here. The numerical echo does not identify the carriers.
- [Platonic pole flags](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/nim39_fraction_dynamics_20261210/platonic_pole_flags.py): checking actual coordinate distances before the discrete read avoids guessing the contact graph from its symmetry name.
