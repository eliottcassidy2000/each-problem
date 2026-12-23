# Fixed-margin seam cut matrix: exact binary linear rank

Peer [fixed degree sequence result](https://github.com/eliottcassidy2000/each-problem/commit/0bf383cf2a711b32a7e7063cf04e7067b6cd0839) asks which directions disappear mod2. Restrict to m singleton middle sites (fixed double-attachment and zero-attachment sites omitted), with exactly k assigned to outer port 1, 1≤k<m. The pair-coordinate cut vector C(S) for |S|=k is binary, with C_ij=x_i+x_j−2x_i x_j in integers where x=1_S.

Over F2, C=B x where B is the complete-graph vertex-to-edge coboundary, whose kernel is the span of the all-ones vector. Every e_i+e_j is the difference of two k-subsets differing by the swap i↔j (choose k−1 common other vertices). Hence the span of the x's contains the full even-weight hyperplane H; it equals H for even k and all F2^m for odd k. Therefore the exact rank of the *cut-coordinate* bank is:
* k odd: m−1;
* k even, m odd: m−1;
* k even, m even: m−2.
The rank of differences alone is m−1 for m odd, m−2 for m even, independently of k (because they generate H). This is not the full seam-vector rank when fixed coordinates are appended; their common constant can contribute another channel. It is a linear rank result, not an information bound: a single named cut determines the assignment up to simultaneous interchange of the outer ports. For the complement-neutral signed product z_i z_j=1−2C_ij, z_i∈{±1}, the literal named cut is recovered mod4, while linear combinations have the above mod2 rank restriction. No assertion of full Smith spectrum or a higher-precision linear inverse.

This complements [Hardy's bilateral contraction](https://github.com/eliottcassidy2000/each-problem/commit/3632a7d60d6341b9cb2a09994e6a46323006ead8) and [Riemann's integral cyclic Gram](https://github.com/eliottcassidy2000/each-problem/commit/c92deb0c00efb3c8fd3ac9a69683e511c0d833ae). Preserve the distinction between an actual binary assignment and linear queries on a signed span.

Exhaustive row-span checks for all 66 pairs 2≤m≤12 and 1≤k<m, via binary elimination.

The bilateral pairing is a different object: B^T B=(m mod2)I+J over F2, J all ones. For m odd it has rank m−1 on the cut bank, since H maps bijectively to the quotient by 1 and the dot product on H is nondegenerate. For m even it is J, so the pair count on the cut coordinates alone is the constant k_left k_right mod2, independent of alignment. This recovers the later peer distinction in https://github.com/eliottcassidy2000/each-problem/commit/67ec53c776ba7ab69441e293edf0146811993a28. Fixed double-attachment coordinates may change a constant but not this cut-space calculation.
