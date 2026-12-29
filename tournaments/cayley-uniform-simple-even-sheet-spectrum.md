# All even uniform simple Cayley sheet degrees are feasible

This completes Euler's [odd-sheet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d1ba839beb9d642dbea1ecd9786187a06fb698c8) for the [two 120-point S4 actions](https://github.com/eliottcassidy2000/each-problem/commit/2cde5586a77168f181cd05f5af0cf65efee3df06). There is a simple equivariant bipartite d-regular relation between the fixed P,B sets if and only if d is an even integer between 0 and 120. The sufficiency is constructive and preserves the actual orbit labels.

Necessity: any degree d is at most 120. At a P point with order-four stabilizer H, each orbit of its neighbor set under H has size at least 2 (B stabilizers have order at most 2), hence even. Therefore d is even; the same parity obstruction holds for repeated-edge lifts.

## A local 12-by-12 construction

Let two size-six P-orbits be G/H_1,G/H_2, with |H_i|=4, and let a size-twelve B-orbit be G/K with |K|=2. Assume each H_i contains some conjugate of K. On a fixed P point the H_i-orbits in G/K have sizes 2 or 4, never 1; at least one has size 2 by the containment assumption. Since these sizes sum to 12, the count of size-two orbits is even and at least two. Selecting some H_i-orbits therefore realizes **every even local degree d=0,2,...,12**: the integer weights after division by 2 are 1 or 2, with at least two ones and total six. Each selected union extends to an equivariant relation on G/H_i×G/K. By transitivity and edge counting each B point receives exactly d/2 neighbors from this P orbit. Independently select degree d on each of the two P copies; then the union of the relations is simple and d-regular on the whole 12-by-12 patch. This uses no uniform subgroup assumptions beyond the explicit inclusion.

## Partition into five named 24-by-24 patches

Both P and B split into five invariant packets of size 24. Use their three free orbits as packets 1–3, matched free-to-free. P packet 4 is its two transposition-stabilizer size-twelve orbits; B packet 4 consists of two of its three such orbits. P packet 5 is the four order-four-stabilizer six-point orbits: two mixed Klein-four, the normal Klein-four and the cyclic-four. B packet 5 contains the remaining transposition-stabilizer orbit and the double-transposition-stabilizer orbit.

On packets 1–3 every degree up to 24 is possible: identify the free orbits with G and union that many disjoint right-multiplication matchings, which commute with the left G-action.

On packet 4 identify corresponding transposition-stabilizer orbits. A pair G/H, G/H has H-orbit sizes 1 or 2 on the B copy, with exactly |N_G(H)/H|=2 fixed points. Hence all even degrees from 0 to 12 exist on each diagonal orbit pair (select a union of H-orbits; edge-count balance is automatic). Taking complements within the whole 24-by-24 packet gives all even degrees also from 12 to 24.

On packet 5 use the local construction on the two mixed Klein-four orbits matched to the transposition B orbit, and on the normal and cyclic-four orbits matched to the double-transposition B orbit. Every stated subgroup containment holds. Again every even degree up to 12 exists on these diagonal subpackets, and complement within packet 5 gives every even degree up to 24.

Finally for d=24r+s with 0≤s<24 even, use a partial degree-s relation on each matched packet and add the complete bipartite blocks from P packet i to B packets i+1,...,i+r cyclically mod 5. Every point has s+24r neighbors, no edge repeats, and equivariance is preserved. The complete relation handles d=120. Thus all even degrees really occur, not just repeated unions of one degree-two repair. This strengthens the [minimal 144-site nonuniform lift](https://github.com/eliottcassidy2000/each-problem/commit/0af38f10732f5f413372a7a821436f9e6d1d27d7) by classifying uniform simple feasibility, a different question. The packet parameter also suggests the finer component optimization at degrees 4,6,... without asserting those classifications here.
