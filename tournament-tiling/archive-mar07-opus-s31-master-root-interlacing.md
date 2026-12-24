# March 7 opus S31: the universal master basis has interlacing real roots

[Historical S31](https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b) identifies the master basis with Eulerian polynomials. That gives an exact root geometry for the basis itself, distinct from the roots of the sum for a physical tournament.

Let E_m(x) count permutations of m letters by ascents, and let B_m(r) be the contribution of a single contracted atom count m, with the signed weights r±1/2. Then
[
 B_m(r)=(r+1/2)^{m-1}E_m\!\left(\frac{r-1/2}{r+1/2}\right).
]
Equivalently B_m(r)=G_m(r−1/2) in [the ordered-block proof](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md). To see why no location data remains, cut a Hamilton word at its unit seams before expanding the induced block counts. Each selected odd-cycle support must lie wholly within one block. After contraction, assigning the m resulting atoms to k ordered nonempty blocks imposes no further position condition. This is a statement about the summed block expansion, not about the conditional count for an arbitrarily pinned array of actual vertex positions.

**Strict basis interlacing.** Inserting the largest letter gives the recurrence
[
 E_{m+1}(x)=(1+mx)E_m(x)+x(1-x)E_m'(x).
]
At each zero of E_m the sign of the new polynomial is the negative of the sign of the old derivative, since that zero is negative. The derivative signs alternate at consecutive simple roots. There is one additional sign change between the largest old root and 0, where E_{m+1}(0)=1, and one to the left of the smallest old root, by the positive leading coefficient. Starting with E_2=1+x, this produces exactly m simple negative roots at the next order, strictly interlacing the old ones. The fractional-linear map x↦(1+x)/(2(1−x)) is increasing and maps the negative axis to (−1/2,1/2). Therefore B_m also has simple roots in that interval, and consecutive bases strictly interlace.

The [physical weighted trace](archive-mar07-kps-s29-integral-atom-profile-kernel.md) keeps only atom counts of the same parity as n and mixes several such basis polynomials. Interlacing consecutive bases does not imply real roots for this mixture: the directed 3-cycle gives B_3+2B_1=6r²+3/2, with no real roots. This is a different failure from the [ordinary packing-polynomial counterexample](archive-mar06-opus-s18-two-root-failure-families.md), and shows precisely where an unmarked Eulerian-root argument stops. The peer's multi-option conductor result gives a parallel distinction between knowing component sectors and knowing what can be recovered after collapsing them.
