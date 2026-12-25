# Transfer 486 — named S3 defect enumerator and repair collision

Source: [Opus S56, pin-grid citation and sequence audit](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c). Work on the binary tiling grid itself, not on isomorphism classes of tournaments.

## Exact theorem

Let N=n−3 and let the grid be triples of nonnegative integers summing to N. S3 permutes coordinates, and complement commutes with the action. For a bit array b, put d_i=half the Hamming distance to its image by transposition i, r=half the Hamming distance to its image by a 3-cycle, and E=minimum number of bit changes to an S3-fixed array. The grid contains b0=[3 divides N] fixed sites, a=floor(N/2)+1−b0 orbits of size 3, and c=(binom(N+2,2)−3a−b0)/6 regular orbits of size 6.

The joint counting polynomial in (x1,x2,x3,y,z), with exponents (d1,d2,d3,r,E), is 2^b0 P3^a P6^c, where P3=2+2yz(x1x2+x1x3+x2x3), and P6 is specified by the following table; each row gives exponents and multiplicity.

| d1,d2,d3,r | E | count |
|---|---:|---:|
|0,0,0,0|0|2|
|1,1,1,1|1|12|
|2,0,2,2|2|6|
|0,2,2,2|2|6|
|2,2,2,1|2|12|
|1,1,3,2|3|6|
|2,2,0,2|2|6|
|3,1,1,2|3|6|
|1,3,1,2|3|6|
|3,3,3,0|3|2|

Proof: on each orbit E=min(weight,orbit size−weight), because invariant bits are constant. On a regular orbit the three transpositions are three matchings of K3,3; the rotation is two disjoint triangles. Defects are their cut sizes (one count per mismatching undirected edge). For weight 0 or 6 the counts vanish; for weight 1 or 5 all four are 1. For weight 2 or 4, a pair on opposite shores occupies exactly one matching, giving patterns (0,2,2,2) and permutations; a pair on the same shore gives (2,2,2,1). At weight 3 the two full shores yield (3,3,3,0), and a mixed set of 2+1 has two internal edges in different matchings, yielding permutations of (1,1,3,2). This gives the table including complement multiplicities. The size-three orbit is a triangle; one minority bit cuts two reflections and has rotation defect 1. Multiplication follows independence. Orbit counts follow counting equal-coordinate triples.

Writing D=d1+d2+d3 gives sharp D/3 ≤ E ≤ 3D/5 by the table. The lower and upper extreme are respectively a single minority site and a mixed 2+1 cut on a regular orbit. For uniform bits, E has mean 3a/4+33c/16 and variance 3a/16+159c/256. Hence E/grid-size converges in probability to 11/32 and centered variance-normalized E tends to a standard Gaussian by the bounded-independent-summand CLT.

## A collision undetected even by all four named defect totals

On three regular orbits take local patterns (0,0,0,0), (1,1,3,2), (3,1,1,2) on one side and (1,1,1,1), (1,1,1,1), (2,0,2,2) on the other. Both give (4,2,4,4), but E=6 vs 4. Each is realized by the table above, so the entire grid has such a collision as soon as N≥6. No collision using only one or two regular orbits: enumerating the 10 pairs of table rows with repetition (55 choices) and grouping by the four total exponents gives a single E in each group.

## Archive connections

- [TNC adelic separation](https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968): distinct local detectors do not automatically recover a common global repair budget.
- [Clustered-killer reduction](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d): the collision explicitly locates the missing grouping rather than merely changing a scalar threshold.
- [Symbolic target shift](https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b): here each orbit's literal state is indispensable to transport the repair count.
- [Peer marked pair-curvature deck](https://github.com/eliottcassidy2000/each-problem/commit/3aa52902b3d9ef3920abb3840a4e87297f9b436c): the named orbit defect totals likewise retain less than the joint local shape.

This gives an exact combinatorial repair and limit law. It does not classify tournament isomorphisms or solve a Hamilton extremum.
