# First excess at arbitrary lane count: central-word alternating optimum in a quantitative regime

Source [exact first-excess two/three lanes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). It proves the winning central alternating orbit for r=2,3, and leaves the central orbit optimization at arbitrary r open. We obtain an exact all-r theorem in an explicit growing-radix regime, by separating the single carry excursions from every longer or multiple one.

Set m=2b-1, C=binom(m,b-1), D=binom(m,b-2), b>=3, r>=2, modulus M=b^r+1. Assume
 C>=2m, r<=C-m, and C-D>r m+2r².
Among the 2^r central addresses c_i=b-1 or b, the maximizers are exactly the words with the smallest number of **twisted defects**: an equal adjacent pair at any ordinary seam is a defect, and an unequal last/first pair is a defect. Thus for odd r the two alternating words win; for even r the 2r words with precisely one twisted defect win. Their counts are exact three-by-three matrix traces below. If additionally the source's noncentral bound conditions hold, these are the global residue maxima. For every fixed r all conditions hold for all sufficiently large b. No claim of all-b/all-r extremality is made.

**Exact transfer.** For a central representative c, write k_i-c_i=b q_(i+1)-q_i and q_r=-q_0. The signed wrap index satisfies |q_0|<=1 because the total centered digit difference in absolute value is <= b*(b^r-1)/(b-1)<2M. The recurrence then keeps q_i∈{-1,0,1}. Conversely every path in these states produces exactly one admissible vector k by accepting only 0<=k_i<=m. For digit b-1 the matrix of binomial weights with rows/columns (-1,0,1) is
 A=[[1,C,0],[0,C,1],[0,D,m]].
For digit b it is B=J A J, J the end-state reflection (interchanging -1,+1). Thus
 F(c)=tr(M_0...M_(r-1) J),
 M_i=A or B.
This exact formula includes the negacyclic boundary; neither ordinary cyclic rotation nor a scalar row sum is adequate.

**Leading correction by excursions.** The all-zero carry path contributes C^r. Every other admissible path has at least one zero (otherwise it cannot cross from q_0 to -q_0, since the two signs have no direct connecting transition). A nonzero excursion starts at a transition from zero to a nonzero state, weight 1, with sign prescribed by that digit. Any continuation within the excursion has weight at most m. The exit to zero has weight C if the exit digit is opposite the entrance digit (or equal if the excursion crosses the twisted seam), else D. In particular the r paths with exactly one nonzero carry site contribute exactly
 C^(r-2)[rC - d(c)(C-D)],
where d(c) is the twisted defect count. At the twisted boundary the sign flips, so the reversed defect condition is necessary. For r=2 these two contributions are C+D; r=3 the perfect alternation contributes 3C² as in the source.

**Uniform remainder bound.** Let a path have k>=1 excursions, with lengths l_i>=1 counting nonzero positions. After dividing by C^r its weight is bounded by prod_i [1/C * (m/C)^(l_i-1)] (exit weight <=C); for a fixed set of starts and lengths there is at most one such path. Overcount by allowing all lengths independently even when they overlap. The total upper weight is (1+1/(C-m))^r-1. Removing the upper contributions of all r exactly-one-length-one choices gives an upper bound on the remaining nonnegative weight:
 E/C^r <= (1+1/(C-m))^r-1-r/C.
For r/(C-m)<=1, use (1+x)^r-1-rx <= (rx)², by binomial expansion bounded by the exponential series. With C>=2m this yields
 0<= E <= C^(r-2)(2rm+4r²).
Thus a difference of at least two defects creates a leading gap 2(C-D)C^(r-2), larger than the entire remainder by hypothesis. All defect counts have the same parity: traverse the twisted cycle, each perfect alternating seam toggles the digit, and closure with complement requires an odd number of toggles. Consequently minimal d=0 at odd r, 1 at even r. Within these minimal classes all words lie in one twisted rotation orbit: move the defect around the cycle, and use r rotations for full complement. They have equal exact counts by the source's rotation-with-complement symmetry. This establishes the maximizers.

Explicit trace values for a representative are:
- odd r: tr((AB)^((r-1)/2) A J);
- even r: tr((AB)^(r/2) J).
The even alternating word has its unique defect across the twist. For the global statement also require (r-1)/C<=1, D+m<=C, C-D>m+2(r-1)+3*2^r, precisely the source's sufficient noncentral exclusion; these all eventually hold at fixed r. Combining the two proofs yields a global exact orbit theorem in that regime.

Finite exact matrix controls checked all central words for b=3,4,5,10 and r=2,...,10, including ranges outside the sufficient bound, all with the predicted two or 2r winners; those controls are not an all-r theorem at fixed small b. The proof's point is a uniform explicit error allowance rather than inferring extrema from the numerical pattern.

Three archive joins: [antipodal height inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [central-binomial edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [C5 group algebra](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Euclid's [leading orbit phase extremizers](https://github.com/eliottcassidy2000/each-problem/commit/c2ff1c692c5f971b9f3140b3547d533a8c059227) obtain a related twisted alternation for long convolutions; the present proof treats the very first excess by actual carry words. The regimes must not be identified. No pi-specific implication.
