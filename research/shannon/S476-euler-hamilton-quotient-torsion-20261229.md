# S476: exact unbounded Euler–Hamilton telescope quotient, including a 3-torsion rung

Source [S51j](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) refuted a universal three-dimensional quotient based on an Euler sum and all alternating Hamiltonian window sums. There is a closed all-order counterfamily with a torsion exception.

Let T be a directed triangle C3 followed by a transitive chain of s≥1 vertices in ordinal sum. Write n=s+3. Its archived TT complex is a cone (choose the last chain vertex), so the TT boundary lattice B is the full integral cycle lattice, rank binom(n−1,2). There are exactly three Hamiltonian paths, the three cyclic rotations of C3 followed by the chain. Let H_i be the alternating sum of TT boundaries on their consecutive windows, with sign (−1)^window start. Let E be the sum of all TT boundaries in their directed source-middle-sink orientations.

Each H_i has a unique C3 edge coefficient −1 on the last arc of that rotation; the three pivot edges differ. Thus the H_i span a primitive rank-three summand of B. For s=1, they fill B and E lies in their span. For s≥2, E has coefficient s at each directed C3 edge. Eliminate these three pivot entries by E'=E+sΣH_i. Then the remaining quotient is by one vector in the primitive lattice of cycles having zero C3 edge coordinates.

For a triangle vertex a and jth chain vertex x_j, directed cross arc a→x_j has Euler coefficient s−2j+1: the two other triangle sites cancel, and the chain vertices before/after x_j supply opposite signs. The sum of the three H_i has coefficient +1 for j=1, −1 for j=2, and 0 for j≥3; the tail windows are entirely within the chain. Hence E' cross coefficients are 2s−1, −3, s−5, s−7,… . In particular E' is nonzero. For s≥4 the third and fourth values differ by2, and together with −3 show the vector is primitive. For s=3 the first coefficient is5, again primitive. For s=2 they are 3,−3 and the sole chain edge has E' coefficient9, so the entire vector has gcd3.

Consequently the exact integral quotient by E and ALL three alternating Hamiltonian telescopes is
* n=4: zero;
* n=5: Z² ⊕ Z/3;
* every n≥6: Z^(binom(n−1,2)−4).
In particular the rank grows quadratically even though every available Hamilton path was used. Its first torsion line is real and missed by a purely rational rank test. The board is not strong (it is an ordinal sum), so this does not assert the same counterfamily inside strong tournaments. Exact ascending-edge replay through n18 gives the same gcd sequence 3,1,1,… after the first rung. No full GLMY claim.

Three archive lenses: [Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), [literal TT boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [ordinal padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The [S475 sparse round star bank](https://github.com/eliottcassidy2000/each-problem/commit/157771996f1d94fb29c162f416c9b1dfcd43b33a) uses individual local rows; combining them into global path sums is structurally different.
