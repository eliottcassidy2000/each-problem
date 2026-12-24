# Odd-half gluing: the doubled residues impose a reflection graph

Let m be odd, and let a candidate subset of [0,2m) use both lifts of each residue in C, exactly one lift of each residue in U, and no others. C and U are disjoint subsets of Z/m. The variable for u∈U is the parity of its **actual integer lift**, not the bit that says which half. Each residue has one lift of each parity. Write F=2C−C and put an edge xz in the reflection graph Γ_C[U] iff x≠z and (x+z)/2∈C in Z/m.

**Exact centered criterion.** A choice of lifts avoids every nonconstant three-term progression with midpoint over C iff:
1. C is cyclically 3-AP-free;
2. U is disjoint from F;
3. the actual lift parities are a proper two-coloring of Γ_C[U].

Indeed, integer endpoints have an integer midpoint precisely when they have the same parity. If they lift different residues and their modular midpoint is in C, this integer midpoint is automatically an occupied lift; with a doubled endpoint it is always possible to choose its parity to match the other endpoint. When endpoints lift the same residue they can only differ by m, so cannot have an integer midpoint. These observations give all three conditions and their converse.

Thus for a fixed cyclically AP-free C the largest *centered-only* lift size, maximizing over U and its choices, is exactly
[
  2|C|+m-|2C-C|-operatorname{OCT}(Gamma_C[,(mathbf Z/m)setminus(2C-C),]),
]
where OCT is the minimum number of vertices whose removal makes the graph bipartite. This is an **upper bound** for fully AP-free lifts. For specified feasible C,U, the centered-only lift multiplicity is 2 to the power of the number of connected components of Γ, including isolated vertices.

## The first odd seam is already a nontrivial obstruction

At m=13 take C={0,1,4} and U={3,5,10}. Both sets are cyclically 3-AP-free and U misses F={0,1,2,4,7,8,9,11,12}. The three distinct endpoint pairs in U have midpoint residues 4,1,0, all in C. Thus the reflection graph is K3: every centered constraint and every pair of constraints is satisfiable, but no lift exists. This is not a collision detected by a single residue or by the doubled core alone. For minimality of an odd modulus for such a triangle, translate one of its three distinct midpoint residues to 0, run 1≤b<c<m for the other two, discard non-AP-free C={0,b,c}, and test whether the triangle vertices b−c,c−b,b+c all miss 2C−C. For m=3,5,7,9,11 there is no hit. Additional doubled residues cannot rescue a triangle of this type, since enlarging C only enlarges F.

## What remains after centered gluing

With C,U fixed, forbid any actual AP whose midpoint lies over U by the Boolean clause that rejects the corresponding assignment on the participating single lifts. An actual AP with two integer points over the same residue would have them as endpoints (whose difference is the odd number m), or as adjacent terms (whose distance m would require span 2m). Neither is possible. Thus every AP using at least one doubled residue contributes a clause of width at most two. In particular, when U is itself cyclically AP-free, the *full* lifting decision is exactly 2-SAT: use the graph coloring clauses and the remaining mixed clauses. In general the only three-variable clauses are the APs entirely over U.

Exhaustive independent check: all 279,616 subsets for m=3,5,7,9 were tested by direct integer midpoint enumeration and the centered criterion, with zero differences. The triangle minimality scan above used just the stated modular tests.

## Next use in #142

Instead of treating overlap only via its cyclic size, test whether near-maximizers with unusually large overlap force a growing odd-cycle-transversal cost on the actual single-lift support. In particular a packing of disjoint reflected triangles forces at least one missing single residue per triangle in any proposed support. This identifies an actual configuration to bound, not a signed-power estimate. It settles neither signed mean nor the fixed-length asymptotic.

Connections used: Lagrange's [carry checksum with marked boundary state](https://github.com/eliottcassidy2000/each-problem/commit/5fbdddce5ed8779f93e1348e1673f2808c4b5555) motivated changing coordinates before reading consistency. The atlas contributed the [endpoint-specific page partner](https://github.com/eliottcassidy2000/math/commit/b45b1f749b360a9bb963d090e3b4429a8b1531c9), the [two marked matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd), and [batched remote-triangle repair](https://github.com/eliottcassidy2000/math/commit/2428948b41c13bf572a1641b7934eda7756ce418).
