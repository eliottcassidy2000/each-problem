# Math transfer 470–472: Hamilton volume and named facets

Pinned archive sources: [S116n6: carry and position](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18246d4d622b8e68c5), [S116n7: parity-sector shift](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2), [S116n8: cube simplices](https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9). Next manifest entry: 473.

- Divisibility by 7 identifies a zero residual digit, not a carry from an unspecified addition (both 0+0 and 6+1 give residual zero). Oddness gives a fixed parity residue, not a claim about binary carries. Neither is an exact count obstruction, as the previous transfer's seven-vertex examples already show.
- Addition by 21 exchanges the two parity sectors while fixing residues modulo 3 and 7. Multiplying by a coordinate prime zeroes its own coordinate but does not generally fix the other two. A CRT coordinate projection is instead multiplication by an idempotent: 22 kills mod 2 only, 15 kills mod 3 only, and 7 kills mod 7 only, while each of these is 1 in the other two fields. The numerical equality 4·21=84 does not identify a group action on a hyperbolic surface.
- The cube model is rigorous if one says *one chamber per permutation, selected iff its consecutive arcs form a directed path*. Not every permutation is a Hamiltonian path of the fixed tournament. The regular parity tetrahedron in the 3-cube contains no full chamber: every chamber includes the opposite vertices 000 and 111, whereas the parity tetrahedron contains just one. By permutation symmetry its one-third volume occupies the same fraction of **each** of the six chambers. The random-tournament mean n!/2^(n−1) is not a bound on the maximum.

## Exact Hamilton chamber facet register

Let C(T) be the union of the closed ordering chambers of all directed Hamilton paths of T in the unit n-cube, n≥2. Its n-dimensional volume is H(T)/n!. No two selected chambers share a facet: crossing one interior facet swaps consecutive vertices and reverses the direction their path would require. Thus the internal boundary has (n−1)-measure

    H(T)(n−1) sqrt(2)/(n−1)!.

More precisely, on the diagonal x_u=x_v the boundary measure is sqrt(2)/(n−1)! times the number of Hamiltonian paths using the named arc between u and v. Contract that one tied pair into one ordered variable: the simplex has volume 1/(n−1)! in the n−1 variables, and duplicating its tied variable gives metric Jacobian sqrt(2). Relative interiors of distinct facets are disjoint. On x_u=0 and x_u=1 the outside boundary pieces are respectively the start and end counts at u divided by (n−1)!. Thus the scalar perimeter retains no more than H, but the directional boundary register retains every named one-arc usage and endpoint count. It does not assert recovery of the tournament or higher-order joint path incidences.

For comparison the [forward-edge MGF](https://github.com/eliottcassidy2000/each-problem/commit/c5cebff5c80bae39516fa5ab6c9fc81a2197bedf) attaches an entire distribution to the same uniform chamber, ranked by how many consecutive edges point forward. The top-mass boundary calculation above replaces uniform permutation samples by the top event and marks the actual swapped pair; the forward count alone does not mark it.
