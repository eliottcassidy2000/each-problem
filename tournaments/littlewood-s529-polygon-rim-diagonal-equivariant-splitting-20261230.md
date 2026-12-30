# Polygon rim/diagonal cycle extension: exact equivariant splitting at every order

Transfer 1814, reconciled index 1550, [Oracle S529](https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213). The source's literal "sides=cut, diagonals=cycle" is false. Here is the correct exact sequence and its complete subgroup splitting criterion. All spaces below over F2 and n>=3.

Let V be the edges of K_n with an n-gon order, R its rim cycle, D the vector space with basis non-rim diagonals, Z the cycle space (even vertex degree), and B the cut space.

## 1. The actual rim/inside exact sequence

Restriction to the diagonal coordinates gives

    0 -> F2 R -> Z -> D -> 0.

Indeed every diagonal ij can be completed to a cycle by either rim path from i to j; their difference is R. This proves surjectivity. An even subgraph supported on a simple n-cycle is either zero or the entire rim. Thus the dimensional mismatch in the archive is exactly one: dim Z = n(n-3)/2+1, whereas the diagonals alone number n(n-3)/2. In particular one additional named rim-edge bit suffices for reconstructing every cycle from its diagonal pattern.

The cut space instead restricts isomorphically to the even-parity rim words: a binary vertex coloring x produces edge word x_i+x_j, and its consecutive differences telescope around the polygon. Any even rim word determines the coloring up to common complement, hence determines the entire cut including diagonals. The sides alone are not a cut subspace (the rim itself is a cycle).

## 2. Exact dihedral splitting theorem

Let H be any subgroup of the dihedral group of the n-gon. An H-equivariant linear section of Z -> D exists iff every diagonal stabilizer fixes a lift of that diagonal. Proof: the columns of a linear section are lifts of individual basis coordinates, each with exactly two choices differing by R. Transport from orbit representatives determines the whole map, and is well-defined exactly when all representative stabilizers preserve the chosen lift. If it exists, the number of equivariant sections is exactly 2^(number of H-orbits on diagonals).

A non-diameter has a unique shorter rim arc, so its two possible lifts are distinguishable without arbitrary labeling. Thus for odd n every H admits a section; the full dihedral group has one orbit per skip 2,...,(n-1)/2, giving exactly 2^((n-3)/2) sections. For n=3 this is the unique zero section.

For even n the only exceptional coordinates are diameters. A half-turn rotation fixes a diameter as an unordered edge and exchanges its two rim paths. A reflection through its endpoints likewise exchanges the two paths. A reflection perpendicular to that diameter swaps the endpoints but preserves each rim path (the perpendicular reflection may itself be vertex-axis when 4 divides n). Other rotations/reflections do not stabilize that diameter. Hence:

    H-equivariant section exists iff H contains neither the half-turn nor any vertex-axis reflection.

Any vertex-axis reflection obstructs its own fixed diameter; conversely all remaining stabilizers preserve both lifts. Thus full dihedral symmetry cannot choose a linear section in even order. If the diameter coordinates alone are omitted, full symmetry returns and there are exactly 2^(n/2-2) sections on the non-diameter diagonals.

### Explicit count for allowable even-order subgroups

Let q=n(n-3)/2. An allowable rotation subgroup has odd order d and acts freely on diagonals; hence q/d orbits and 2^(q/d) sections. An allowable dihedral subgroup has odd rotation order d and all its d reflections are edge-axis. Each such reflection fixes n/2 unordered exchanged-vertex pairs, of which exactly two are rim sides, and no individual vertices. Hence it fixes n/2-2 diagonals. All nonidentity rotations fix none. Burnside gives q/(2d)+(n/2-2)/2 orbits and that exponent in the section count. This is an exact count for every allowable subgroup, including the trivial group.

## 3. Orthogonal cut/cycle distinction

The incidence matrix partial of K_n has B=im partial^T, Z=ker partial. The intersection is indexed by vertex vectors in ker(partial partial^T) modulo the constant vector. In F2 that Laplacian is nI+J. If n odd its kernel is exactly constants and B+Z is a direct orthogonal sum of V. If n even it is J of rank one, so dim(B intersect Z)=n-2 and the nominal direct split fails. Thus the rim/diagonal sequence is a different, always-exact object even when orthogonal cut and cycle do not independently glue.

## 4. What the polygon can and cannot say about Lonely Runner

Cyclotomic chord product n is correct. But the rotational interval tournament is generally not Paley (at p=7 the interval steps 1,2,3 differ from quadratic residues 1,2,4; for p=1 mod4 the nonzero squares do not even select one of each opposite step pair). A fixed polygon shell cannot determine the speed-dependent higher resonance. At n=4 the AP speeds {1,2,3} have zero safe mass and exactly -1/12 cubic-order contribution, since independence plus pair terms is (1-1/3)/8=1/12. By contrast {1,3,9} has identically zero cubic term by half-period parity and safe mass 1/18, on the same polygon. The relevant distinction is the actual speed relation lattice, not diagonal count. Moreover S525's infinite non-AP tight ladder refutes uniqueness at n=14. The correct binary geometry reveals where an equivariant register loses a bit, not an unconditional LRC bound.

## Connections

- [Archived even-graph cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) is the algebraic distinction.
- [S523 signed boundary completion](https://github.com/eliottcassidy2000/proven-conjectures/commit/0826608265cefccacd8a0fe1c2a0455e1e8baafd) retains physical ties.
- [S526 parity safe mass](https://github.com/eliottcassidy2000/proven-conjectures/commit/33b2cfa1ea551f348747f3a92e2783a77a103c98) gives the two exact different resonance shells above.
- The odd/even midpoint obstruction in spherical cycle-state refinement is a direct structural analogue: a stabilizer exchanges two otherwise valid lifts. The polygon proof retains the literal rim cycle and diameters rather than asserting the two constructions are identical.

This closes a precise symmetry and dimensional question; not a full Lonely Runner proof.
