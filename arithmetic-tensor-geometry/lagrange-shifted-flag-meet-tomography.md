# What all shifted flag distances recover

The [finite flags source](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L14135-L14231) distinguishes Map.IsSpec from Map.IsEmb. Here is a finite subspace-model test, not a verification of the source's integration lemmas. It separates detecting zero meet loss from reconstructing its position. The linear kernel calculation is the usual polynomial method in discrete tomography.

## Every rectangle can be made the only error, even with all levels occupied

Take two descending flags with finite nonempty jump lists of real values and positive integral multiplicities summing to the same d. A joint table M has one row per first-flag level and one column per second-flag level. Its upper rectangle sums are the dimensions of intersections of threshold spaces: in the coordinate construction use M_ij independent axes with weight pair (a_i,b_j). Every nonnegative integral table is realizable. For arbitrary flag pairs, taking successive differences in the first flag gives the dimensions of the second filtration on its graded pieces, so the same table convention applies.

Choose ANY two successive first levels and ANY two successive second levels. Assign one axis to each off-diagonal corner of this 2×2 window, then fill all remaining prescribed margins by arbitrary integral matching. Collapse the chosen two axes to their common rank flag, keeping the rest unchanged. More precisely decompose the ambient space P⊕Q with P the two-coordinate plane. On **all** subspaces use

    f(W) = L_dim(W∩P) ⊕ projection_Q(W)

where L_0 ⊂ L_1 ⊂ L_2 is fixed in P with the indicated dimensions. Projection with kernel W∩P proves rank preservation; inclusion proves monotonicity. On the two coordinate flags this replaces the two off-diagonal entries by the aligned pair. Thus the intersection rank gain is one just on the specified open level rectangle, zero off it (ignore endpoints). This works with every positive margin prescribed, including two complete flags. It sharpens the necessity argument for stabbing each interval of admissible shifts, without deleting unused grid levels.

## Measuring the entire gain, not merely certifying its vanishing

On grids i=0,…,a−1 and j=0,…,b−1 let A be the after-minus-before table. Its margins vanish. Every mixed threshold gain is a suffix sum of A, a reversible transformation. At positive primitive integer dilation (p,q), measure for **all** real shifts t the old minus new cost of |qi−pj−t|. Its second derivative as a distribution is −2 times the signed masses at qi−pj. Conversely these masses give back the entire cost difference by the defining finite sum. Even integer shifts suffice by second differences.

For a bank of distinct primitive positive (p,q) the exact real nullity of the signed read is

    max(0, a−1−Σp) · max(0, b−1−Σq).

Indeed write F(X,Y)=Σ A_ij X^i Y^j. Zero margins give (X−1)(Y−1). The projection at (p,q) vanishes iff F(z^q,z^(−p))=0, equivalently X^p Y^q−1 divides F. To see this, group terms on each line: successive lattice points differ by (p,q), and a polynomial with zero coefficient sum on that line is divisible along it by the corresponding binomial. The factors are distinct primes by the same kernel description and integrality of the Laurent target. Their product therefore divides F. The available bidegree of the quotient gives the formula.

This is not merely a signed obstruction. If the product fits, split its integer coefficients into positive and negative tables. They have equal margins. Add the same positive buffer if all grid levels must occur. In both trials use the **same** rank-to-fixed-chain map on the whole ambient space. Its output table depends only on the margins. Thus even two nonnegative meet-gain profiles can differ while all the shifted costs in the bank agree. At unit slope on the 3×3 grid the product is

    X²Y² − X²Y − XY² + X + Y − 1.

The positive and negative parts already are permutation matrices. Both difference multisets are {−1,0,1}. The gains occupy different cells. By contrast any irrational ratio separates every finite grid pair, so one such direction with all shifts recovers the whole table. No assertion of stability under noisy measurements.

Check: for 2≤a,b≤6, build the integer matrix with rows indicating each i, each j and each nonempty line qi−pj=r. Subtract its rational rank from ab. All 150 comparisons agreed for banks empty, {(1,1)}, {(1,2)}, {(1,1),(1,2)}, {(2,1),(1,2)} and all three.
