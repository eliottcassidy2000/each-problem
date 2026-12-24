# One named deletion can release an arbitrary AP-free conflict graph

This extends the [path/square blocker theorem](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) in a different direction. The blockers *of one candidate* are simple. But after one named deletion, the conflicts *between the released candidates* can be any simple graph. This is a local construction, not an extremizer for Erdős #142.

## Realization

Given an s-vertex simple graph G, there is a 3-AP-free integer set A, owner x∈A, and a specified s-element candidate set Y disjoint from A, with the following properties.
1. Each y∈Y is blocked before deleting x, with exactly one blocker pair, and is legal after deleting x.
2. Y is 3-AP-free itself.
3. For any T⊆Y, replacing x by T is 3-AP-free iff T is an independent set of G (using the specified labelling of Y).
4. A∪Y lies in an interval of length O((s+|E(G)|+1)³). All candidates can be placed on either side of x.

Work first in the free integer lattice with basis e_i. Put x=0 and y_i=e_i. The old set A consists of 0, every −e_i, and exactly the witnesses w_ij=2e_i−e_j for each edge i<j of G. All vectors are distinct. To check A is AP-free, an old midpoint of type w_ij has coefficient +2 in coordinate i, so both endpoints must have +2 there; the endpoint −1 coordinates must then also agree. If a midpoint is −e_i, both endpoints must have −1 in coordinate i. Any +2 outside i is then impossible, so both endpoints equal −e_i. If the midpoint is 0, any +2 at an endpoint cannot be cancelled (the other endpoint's coefficients are ≥−1). Two negative unit vectors cannot average to zero either.

For the only possible blockers of y_i, if y_i is the midpoint, the sum of two old vectors cannot be 2e_i: any +2 outside i cannot be cancelled, and a +2 at i without any other +2 leaves an uncompensated negative coordinate. Two +2 entries at i overshoot. If y_i is an endpoint and e_i+a=2b with a,b old, b cannot have a +2 (doubling gives +4, the left side is ≤3), and it cannot have a −1 (the left side is ≥−1). Thus b=0 and a=−e_i. This gives exactly the advertised blocker. Three distinct e_i never form an AP. With two candidates, their midpoint is not integral in the lattice, and the only other completions are 2e_i−e_j and 2e_j−e_i. Exactly one of those is in A iff ij is an edge. This proves the entire simultaneous-insertion rule, not only tests for pairs.

To realize this in integers, let m=|A∪Y|=1+2s+|E(G)|. Choose the integer images of e_i in {1,...,L} with L>m³+m². For each nonzero relation u−v or u−2v+w amongst the m vectors, the choices causing its accidental vanishing form at most L^(s−1) tuples, by freezing every coordinate except a nonzero one. Union bound avoids all such relations at once. The image is contained in [−L,2L], and translation or reflection gives the asserted interval and side. A deterministic implementation can select coordinates in order and discard the one bad value for each relation whose last nonzero coordinate is being chosen.

An independent symbolic replay checked all 1,099 labelled graphs on 1 through 5 vertices, comparing their pair conflicts with the actual progression tests before compression.

## What actual extremality adds

In a cardinality-maximal 3-AP-free set, the graph on all holes individually released by deleting a named point x must be complete: two compatible holes would produce a set larger by one. If the extremizer also maximizes the sum of its elements, every such hole is below x, since replacing x by a higher hole keeps size but raises the sum. The realization above shows completeness cannot be deduced from the one-blocker geometry alone, even if all holes have the correct orientation. It does not prove that large release cliques actually occur in extremizers and gives no signed-mean bound. The missing step is to exploit density or maximality to obtain useful quantitative control of the number and placement of these holes.

## Archive lenses

- [S158 binary bank and density obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S158.md) separates exact recognition of a restricted finite carrier from a claim about its population.
- [S182 physical returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S182.md) retains literal names during a change of one seed, as the witness 2e_i−e_j does here.
- [S225 fixed-length joint law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S225.md) distinguishes exact singleton statistics from an arbitrarily different joint report.
