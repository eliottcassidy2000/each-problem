# S529: exact polygon-side gluing of diagonal shell cycles, and the even dihedral obstruction

Actual [S529](https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213) identifies polygon sides with the cut space and diagonals with the cycle space. That literal identification is false: the entire polygon side ring is itself a cycle, and chords need side paths to complete cycles. The following exact dihedral module split replaces it.

Work over F2. In K_n labeled cyclically by Z/n, let E_j be the edge-coordinate space of the chord shell of undirected step j, 1<=j<=floor(n/2). Write partial_j:E_j→F2^n for the endpoint incidence map, I_j=im partial_j and Z_j=ker partial_j. The cycle space Z=ker(total endpoint incidence) contains all pure-shell cycles, but also genuinely mixed cycles. Every shell is invariant under D_n.

For j<n/2 (including every shell of odd n), the shell graph is a union of g_j=gcd(n,j) cycles of length n/g_j; thus I_j is precisely the vectors with even coordinate sum on each residue component mod g_j, dim I_j=n-g_j, dim Z_j=g_j. The even diameter shell j=n/2 is a matching: dim I_j=n/2, Z_j=0. The sides E_1 have image V_0={even total coordinate sum}, kernel the one-dimensional all-side cycle z.

## Odd n: canonical dihedral-equivariant split
When n is odd, the parity map on E_1 takes z to 1. Thus for any b in V_0, exactly one of its two side-chain lifts has even weight. Denote it sigma(b). This is a LINEAR D_n-equivariant section of partial_1: uniqueness and parity are preserved under each dihedral permutation. It supplies a canonical isomorphism
```
Z  ≅  F2*z  ⊕  direct_sum_{j>=2} E_j,
(c,(e_j)) -> c*z + sum_{j>=2}(e_j + sigma(partial_j e_j)).
```
Proof: every displayed term has zero total incidence. Conversely retain the actual diagonal-shell coordinates of any cycle; subtract their unique lifted contributions and the remainder lives on the side ring with zero incidence, hence is 0 or z. This is a direct sum at the level of actual ambient edge modules, not merely dimension. Within each shell the genuine mixed gluing contribution is its boundary I_j; quotient by the pure-shell cycles gives
Z / (direct_sum Z_j) ≅ direct_sum_{j>=2} I_j.
This quotient identification is also dihedral-equivariant, without asserting an additional equivariant splitting of the individual short exact sequences E_j/Z_j.

At an odd prime p, the pure-shell cycles contribute just (p-1)/2 dimensions (one for each skip shell); the entire mixed component modulo those cycles has dimension (p-1)(p-3)/2. This is almost all of the plane's cycle rank, not merely a single inner Gauss sum. The theorem also recovers dim Z=(n-1)(n-2)/2 as 1 plus the number of diagonals.

## Even n: no dihedral-equivariant side-chain section
A nonequivariant split with the same vector-space dimensions always exists: choose a distinguished side, force its coefficient to 0 to pick one lift. But no rotation-, hence no dihedral-equivariant section exists when n is even. Consider the invariant endpoint vector b=e_0+e_{n/2}, fixed by half-turn. An equivariant sigma would give a side-chain fixed by half-turn, whose edge coefficients are pairs repeated after n/2 steps. Quotient by the half-turn: the boundary would be a *single* vertex at the quotient of 0,n/2. No side chain on the quotient cycle (including the two-edge cycle when n=4) has a boundary of odd total weight. Thus no invariant lift of b exists. This is a literal equivariance obstruction, not merely an issue of using averaging in characteristic two.

The familiar cut-cycle issue reinforces the distinction: the intersection of cut and cycle spaces of K_n over F2 has dimension 0 for odd n and n-2 for even n. Indeed the incidence matrix D has rank n-1, so the intersection corresponds to ker(DD^T) modulo constants. The Laplacian DD^T is n I+J over F2: for odd n kernel constants, for even n kernel all even-total vectors. This is a different decomposition from sides/diagonals, although both have the same even-order obstruction to naive equivariant complements.

The cyclotomic chord product product_{j=1}^{n-1}|1-zeta^j|=n is true by evaluating (X^n-1)/(X-1) at 1; it supplies no lower bound on the LRC resonance correction. Likewise [Paley versus carousel](https://github.com/eliottcassidy2000/each-problem/commit/737f768ac575bd046c8a7208244189bbf101fdf7) are different tournaments even at odd prime orders >=7, their comparison cannot be identified with one Gauss sum. This theorem precisely repairs the purely geometric algebra.

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare Weil's [signed centralizer compiler](https://github.com/eliottcassidy2000/each-problem/commit/a5aac3375e9828f2ea61a90367cb9556c1592f23), which also keeps the actual reflection-fixed edges instead of only total orbit counts. No bound on unrestricted LRC or Hamilton extremality.
