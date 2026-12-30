# Simultaneous cycle module beyond commuting multipliers

The [single unit-wheel calculation](https://github.com/eliottcassidy2000/each-problem/commit/1bb15f90d54e6d9427454c3b57e36f127a1be3c9) uses A_π=J−I−P_π+E₀₀ with π fixing zero and permuting m nonzero labels. The simultaneous multiplier comparison identifies the common subgroup of rows; here the same torsion can be computed for an arbitrary bank of permutations, not necessarily commuting and without any common cyclic coordinates.

Form the undirected multigraph on the m nonzero labels whose edges are {i,π(i)} for every named permutation and every i. Retain loops and multiplicities (a loop counts twice in degree). Let b be the number of bipartite components and o the number of nonbipartite components. The quotient by the stacked row lattice is:
```
o=0:     Z^b ⊕ Z/(m/2);
o>0:     Z^b ⊕ Z/m ⊕ (Z/2)^(o−1),
         unless o≥2 and some nonbipartite component has odd size;
exception: Z^b ⊕ Z/(2m) ⊕ (Z/2)^(o−2).
```
Here m>0 and the bank is nonempty. Trivial cyclic factors are omitted. For the stacked *output* cokernel add (number of permutations−1)(m+1) free coordinates. The distinction is integral only; this proposition makes no statement about any global prime-representation count.

Indeed the common zero row is Σ_i x_i=0. Subtract it from each other row to obtain x_i+x_{π(i)}=z, where z=x₀. Traversing one graph edge sends a value to z minus that value. Each bipartite component has two parameters x,z−x; its two shores have equal size because the multigraph is regular of degree twice the number of permutations, even with repeated edges; no loop can occur in a bipartite component. Its contribution to the global sum is (component size/2)z. In a nonbipartite component all values equal y with 2y=z. If o=0 this immediately gives the first display. If o>0 take one reference y, eliminate z in favor of 2y, and write all other nonbipartite values y+t_i, 2t_i=0. The remaining relation is m y + Σ_i |C_i| t_i=0. If o≥2 and at least one odd-size component exists, choose the reference to leave an odd-size component among the t_i. Then the sum of their odd terms is a nonzero element of an elementary 2-group and can be made its first basis vector. Eliminating it gives 2m y=0 and leaves the remaining o−2 elementary factors. Otherwise the relation gives m y=0 and all o−1 factors remain. Equality of the nonzero Smith factors of a matrix and its transpose gives the stacked-output free-rank correction.

More generally if individual relations are dropped, the graph need not be regular. Let a_C,b_C be two shore sizes for each surviving bipartite component, including isolated vertices. If o=0, replace the torsion modulus m/2 by gcd(Σ b_C, {a_C−b_C}); the free rank is b. If o>0, replace m by gcd(m,{a_C−b_C}) in both cases. The same proof uses the bipartite contribution (a_C−b_C)x_C+b_C z and unimodular integer operations on the free coordinates. This permits selective incomplete reads without assuming that a partially observed cycle stays balanced.

Archive comparisons: [path/cycle recurrence boundary](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) suggests separating odd closures from paths; [marked primorial ladders](https://github.com/eliottcassidy2000/math/commit/139dcce7137afe7f08a744ede7d9f16fdb3845a6) distinguish an indexing ladder from its carrier; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) motivates retaining the one common sum after solving the local pieces.
