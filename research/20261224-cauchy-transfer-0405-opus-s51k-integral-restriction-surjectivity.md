# Transfer 405 — S51k: integral joint lost-cycle surjectivity with at most three triangle signals

Source [S51k restriction result](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) numerically found surjectivity from parent cycle space to the sum of child H1 groups; the attempted "global LES" is not valid. Here is a precise natural integral map and proof of the surjectivity claim, with a sharp-size observer bank.

Let H1(T;Z)=0, B=bad vertices, b=|B|≤3 by [transfer386](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8). Pick root r outside B. Work with signed integral cycles on the complete underlying graph. For each v∈B, contract vertex v to r at the underlying graph chain level: send edge v→x to r→x (with signed orientation of that edge), x→v to x→r, and v-r to zero. All other edges unchanged. This map commutes with ∂1, so gives a homomorphism of cycle lattices c_v:Z1(T)→Z1(T−v). It is not required to preserve tournament-oriented triangles or the path-complex ∂2, and therefore need not descend to H1(T). This is essential: H1(T) is zero.

Compose with the natural child homology projections and take their product:
  R_r:Z1(T;Z)→⊕_{v∈B} H1(T−v;Z) ≅ Z^b.
In each child identify H1 with Z by its primitive positive character. The dual row of R_r is exactly the root-normalized zero-extended f_v from [transfer398](https://github.com/eliottcassidy2000/each-problem/commit/dbe3ee7ccbcaf0e049d54bfa0d585db4831c8d43): contraction contributes zero because every edge incident r has value zero. That bank has a b×b integral minor ±1. In the root-triangle basis τ_{r,i,j} of the cycle lattice its evaluation matrix consists of entries 0 or a fixed sign per column, since a nonzero child read is the sign of that same oriented parent triangle. It follows that R_r is surjective over Z, not just over a sampled field.

Hence a split short exact sequence of free abelian groups:
 0→Z^(binom(n−1,2)−b)→Z1(T;Z)→Z^b→0.
This variable kernel is the precise correction of the historical fixed 3D kernel claim. Good vertices have no missing coordinate, so adjoining their zero summands changes nothing.

## Three-signal calibration
Pick the b root-triangle columns of the unit minor. Changing each column sign if necessary converts the minor to a unimodular 0/1 matrix. Since b≤3, every (b−1)×(b−1) cofactor has absolute value≤1. Thus its inverse uses entries only 0,±1. Each standard target e_v can be produced by a signed sum of at most b≤3 literal root-triangle cycles. This is an exact named calibration protocol, without needing the harmonic real inner product or arbitrary coefficient sizes. The minimal number of independent signals is b by rank, and the bank attains it over every field simultaneously.

The archived actual orthogonal computation used harmonic child lifts as rows on the parent cycle space. Their independence from transfer398 indeed gives surjectivity over Q and R, but it does not itself show the integer result or define a chain-level vertex deletion: dropping all edges incident v can leave a noncycle. The root contraction is the exact integral repair. This is not a global homology LES relating different vertex deletions, nor a proof of higher-degree acyclicity.

Three roots: S51k empirical restriction rank; [S51d primitive lift lattice](https://github.com/eliottcassidy2000/each-problem/commit/dbe3ee7ccbcaf0e049d54bfa0d585db4831c8d43); [S51b full projection residual](https://github.com/eliottcassidy2000/each-problem/commit/63bb2a5c4f04a29a003cc1c1eb37a617ac090837). The current user resource-budget theme has a literal realization here: b named unit signals recover all missing child directions, even though the ordinary parent homology sees none. H2=0 remains open.
