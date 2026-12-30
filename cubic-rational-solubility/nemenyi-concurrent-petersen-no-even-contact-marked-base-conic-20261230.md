# No marked-field smooth conic compresses the concurrent Petersen discriminant below genus two

30 December 2026. Continuation of [all marked-field base lines are genus two](https://github.com/eliottcassidy2000/each-problem/commit/c5c55ce8172a0af8f6ace150810d7ea561d60261) and the [actual concurrent norm chart](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2). Work under the same actual transitive Petersen A4 marking, where the outside node orbit is the twelve conic crossings, the normal V4 changes two coordinate signs, and its order-three conjugation permutes the three eigenaxes. The three G_i and three marked Q_i are each transitively permuted. All statements remain true after a quadratic extension of E because the A4 marking survives.

**Theorem.** There is no smooth E-rational base conic H meeting each G_i in an everywhere-even intersection divisor. Consequently the normalization of the discriminant cover restricted to any smooth E-conic has geometric genus 2 or 5, never 0 or 1.

## 1. A full even-contact conic can only be diagonal

Over the algebraic closure, all-even intersection with G_i means its restriction to H is the square of a linear form up to scale: H≅P¹, the restricted plane-quadratic bundle has degree 4, and its half divisor is a section of the degree-2 bundle O_H(1). Lift that section to a plane linear form. In matrix notation,
    G_i = a_i H + l_i l_i^T.
Here all a_i are nonzero (G_i is smooth) and H is not equal to any branch G_i (a marked-field H cannot equal a single member of a Galois orbit of three). The ambient representative allows absorbing a square scalar.

In the simultaneous diagonal axes of G_i, the off-diagonal entries of l_i l_i^T equal -a_i times the off-diagonal entries of H. If H has any nonzero mixed entries, their number is one or three: a rank-one matrix cannot have exactly two nonzero mixed entries in dimension three.

If all three mixed entries occur, a rank-one symmetric matrix is uniquely reconstructed by its three nonzero mixed entries (diagonal entries are the corresponding product divided by the opposite mixed entry). Thus l_i l_i^T/a_i is the SAME matrix for all i. It follows that G_i/a_i coincide, contradiction.

If exactly one mixed entry occurs, the complementary coordinate axis is fixed by the marked Galois action on the three axes. This is impossible here: the normal V4's three nontrivial sign involutions specify the three axes, and their order-three conjugation in A4 cycles them. Equivalently the simultaneous simple-pencil eigenaxes are permuted transitively in this marked chart. The support of an E-defined conic is invariant under this monomial action. Hence H is diagonal.

## 2. The only diagonal possibilities are the three old marked conics

The rank-one difference of diagonal matrices is supported on one coordinate axis. The three supports must be distinct: if two share the same axis then the corresponding G coefficients on the other two axes are proportional, contradicting the simple-spectrum transverse pencil. Choose a permutation π giving the exceptional axis for G_i.

Write G rows g_ik and H diagonal h_k. For each i the ratio h_k/h_l must equal g_ik/g_il on the complementary pair to π(i). The three ratios specify H uniquely up to scalar and their product must be one. Over the native reduction s=36,ω=6 mod43, the G rows are (22,13,6), (36,3,35), (38,1,18). Enumerating the six permutations, using the ratio order h0/h1, h1/h2, h2/h0, gives the following product table (indices 0-based):
    π=(0,1,2): 4
    π=(0,2,1): 1
    π=(1,0,2): 1
    π=(1,2,0): 8
    π=(2,0,1): 39
    π=(2,1,0): 1
Thus exactly three permutations can survive in characteristic zero. The three known Q_i do survive by the nine contact identities. Their reductions have rows (33,35,36), (13,6,27), (1,26,38); normalizing last entries to one gives (26,38,1),(18,5,1),(17,12,1), precisely the three allowed solutions. There are no others even geometrically among diagonal conics. None of the Q_i is E-defined, since they form a transitive cubic orbit. This excludes a marked even-contact conic.

## 3. Genus consequence

A marked E-conic cannot pass through any G-crossing: otherwise its orbit contains all twelve and it meets each G_i at eight distinct points, violating degree-four Bézout. Thus the three intersection divisors are disjoint. Their partitions of degree 4 are Galois-equivalent and have the same number of odd-multiplicity parts. The possibilities are 0,2,4 odd parts. The first is excluded above. Hence the number of branch points of the normalized double cover is 6 or 12; over the algebraic closure the smooth conic is P¹, so Riemann-Hurwitz gives genus 2 or 5. No rational point on H itself is required for this geometric calculation.

This is a base-curve statement. It does not rule out a specialized E-point, a conic INSIDE the original cubic fourfold, a higher-degree base curve, or a different projection. It excludes only the proposed low-genus discriminant compression via degree≤2 base curves over the marked field or its quadratic extensions.

Archive lenses: [Latin cofactor split](https://github.com/eliottcassidy2000/abstract-structures/commit/3d3966d4cfd442f9eda09f52e1d77bcff2724b39) preserves the missing-axis assignment; [eight-plane residual lattice](https://github.com/eliottcassidy2000/math/commit/d1ff9692381ea4256907ec267302640cf5456ffc) distinguishes geometric carrier from new direction; [marked Newton precision](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) keeps a native-coordinate nonvanishing certificate distinct from a heuristic field lift.
