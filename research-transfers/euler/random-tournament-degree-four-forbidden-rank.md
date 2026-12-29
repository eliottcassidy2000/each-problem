# Random tournaments: the exact degree-four forbidden rank

In the distinct-vertex convention, with probability 1−O(n⁴(15/16)^(n−4)), over every field simultaneously the rank of the degree-four forbidden-boundary matrix is
```
(number of ordered distinct quadruples with exactly one backward consecutive step)
  − (number of ordered triples (a,c,e) with c→a and e→c).
```
All nonzero Smith factors are one on this event. Consequently the expected rank is 3(n)_4/8−(n)_3/4+o(1), and its leading n⁴ coefficient is 3/8 almost surely. In the regular convention the same leading coefficient holds by a row-count squeeze.

## Private rows and coupled blocks

An allowed path (a,b,c,d,e) has forbidden faces only at its three interior deletions. Each forbidden row has exactly one backward adjacency. Number its broken adjacency from 1 to 3. A type-2 row (a,b,d,e) has a private column by inserting x with b→x→d, a→x, x→e. A type-1 row (a,c,d,e) with c→e has a private column by inserting x with a→x→c and x→d. Likewise a type-3 row (a,b,c,e) with a→c has a private column by inserting x with c→x→e and b→x. Independence across fresh vertices and a union bound give all such pivots together with the stated probability bound. Eliminate these rows first.

Remaining rows partition into blocks labelled by ordered triples (a,c,e) with c→a, e→c. In one block the type-1 bank is indexed by d with c→d→e, and the type-3 bank by b with a→b→c, using fresh sites. These indexing sets are disjoint because they require opposite orientations to c. Each pair b,d gives the column (a,b,c,d,e), with a unit of the same sign in each bank. If it has a middle forbidden face, that entry was already eliminated. Conversely any occurrence of a surviving row in a column forces its partner in the same block. Consequently the surviving matrix of each block is precisely the unsigned incidence matrix of a complete bipartite graph. Both shores are nonempty with the stated high probability by the independent fresh-vertex tests (each succeeds with probability 1/4). Changing the sign on one shore gives an oriented incidence matrix, of rank one below the row count with a primitive image, by a spanning-tree minor. This proves the formula over all fields and the Smith statement.

Each quadruple has probability 3/8 to have exactly one broken step and each block label has probability 1/4. Polynomial bounds on the exceptional event justify the expectation. The normalized quadruple count concentrates almost surely by the bounded-differences inequality: changing an edge affects only O(n²) tuples, and there are O(n²) independent edge bits.

For the regular leading rank a simpler squeeze suffices: the distinct-column/row submatrix already attains 3(n)_4/8−O(n³) almost surely. In the entire matrix every forbidden distinct row still has exactly one backward adjacency, while there are at most O(n³) repeated rows. This avoids any assumption about dependencies after adding repeat columns.

This builds on the [degree-three private pivots](https://github.com/eliottcassidy2000/each-problem/commit/efde1fef2468d845bf821d3f3af875c40a40a7ef) and the [doubly regular degree-four blocks described in the archive](https://github.com/eliottcassidy2000/each-problem/commit/1e9d4ff3bf1b98b517bc49ded993eafa40aeaf32). It is a rank theorem, not a Betti theorem.
