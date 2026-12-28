# A forbidden coefficient gap at the top of tournament odd-cycle-pack polynomials

Conversation pass 83, chunk 93 lines 35455–35776, asks which formal binary carry contractions R(Z) have physical tournament realizations. We prove an all-order obstruction: **if an odd directed cycle pack polynomial has unique maximum pack of size k≥2, its next coefficient is either k or at least k+4**. Consequently the formal carry R((1+z)^r) cannot be the cycle-pack polynomial of any tournament for every r≥3, even if its scalar Hamilton count occurs in some other tournament. This is a polynomial obstruction, not a new hole in Chan–Pak's scalar spectrum.

Use the polynomial Z_T(z)=∑_P z^|P| over actual packs of vertex-disjoint odd simple directed cycles (empty pack allowed). Distinct oriented cycles counted up to cyclic rotation. The Hamilton count identity H(T)=Z_T(2) is the usual odd directed cycle pack identity; the coefficient theorem below is independent of that evaluation.

## Unique maximum forces triangles and outside uniformity

Suppose Z_T has degree k and top coefficient 1, with its unique maximum pack P=(A_1,...,A_k). Each A_i must be a directed triangle: every longer directed cycle in a tournament contains a triangle, and replacing that cycle by a triangle would give another maximum pack. Let U be the unused vertices. Every other odd cycle must meet at least two of the A_i, since if it meets none it could be appended and if it meets just one it could replace that member. In particular U has no directed triangle and is transitive. Each single unused vertex has uniform orientation toward each A_i, because a nonconstant pattern to a directed triangle creates another triangle meeting only that A_i.

Every subset of k−1 members of P contributes one baseline pack, so c_(k−1)≥k.

## A nonuniform interface supplies at least four extra packs

Fix two of the triangles A,B. Relative to their cyclic orientations, write the 3×3 cross-edge bit matrix with rows A, columns B, a 1 for A→B. Its number of mixed triangles (cycles using vertices from both blocks) is R+C, where R,C count the nonconstant rows and columns: on a directed triangle every nonconstant binary vertex coloring has exactly one crossing arc in each direction around the cycle. If the matrix is nonuniform, R+C≥2. Indeed if all rows or all columns are constant, any nonuniformity forces all three opposite lines to be mixed; otherwise each contributes at least one.

If R+C≥4 we already have four extra odd cycles. If R+C=2, then R=C=1; the two constant rows must agree (otherwise every column mixed), and the two constant columns agree as well. Thus the board is uniform except one cell. After interchanging A and B if needed, only edge b→a is reversed, all other cross edges forward. That edge closes both 5-cycles
a→a_next→a_prev→b_prev→b→a,
a→a_next→b_next→b_prev→b→a.
They are distinct and in addition to the two mixed triangles.

If R+C=3, at least one mixed 5-cycle exists. Otherwise each reversed cell b→a would have to force both shifted cells (a_prev,b_prev) and (a_next,b_next) also reversed, since the same displayed 5-cycles only need the indicated one additional forward cross edge. The reverse cells would then be a union of complete diagonal orbits on the 3×3 board. A proper nonempty such union has all rows and columns mixed, giving R+C=6, contradiction. This proves at least four extra odd cycles in every nonuniform cross matrix. Each such cycle, together with the other k−2 untouched members of P, is a distinct extra (k−1)-pack. Therefore c_(k−1)≥k+4.

## If every interface is uniform

Now each A_i is an actual homogeneous module (all other blocks and each unused vertex see it uniformly). Contract these k triangles to single vertices and retain unused vertices one by one. Any directed triangle in this quotient must contain **exactly two** marked blocks and one unused vertex:
- zero marked blocks contradicts maximality;
- one marked block contradicts uniqueness by replacing it;
- three marked blocks yield three disjoint cross triangles by choosing the i-th vertex of each block for i=1,2,3, replacing the three original triangles and contradicting uniqueness.

A quotient triangle with two marked blocks and one unused vertex gives nine distinct mixed triangles by choosing one physical vertex from each marked block. As above each produces a distinct (k−1)-pack, so c_(k−1)≥k+9. If the quotient has no triangle, it is transitive, and all directed cycles lie within the marked triangles. Then Z_T(z)=(1+z)^k and c_(k−1)=k. This finishes the coefficient-gap proof (indeed the equality case forces the polynomial (1+z)^k).

## Application to the carry operation

Let r≥3 and Z=(1+z)^r, realized by the ordered join of r directed triangles. The proposed carry contraction
R(Z)=1+(floor(c₁/2)+c₂)z+c₃z²+c₄z³+...
has highest term z^(r−1) with coefficient1. For r≥4 its next coefficient is r=(r−1)+1, in the forbidden gap. For r=3 it is floor(3/2)+3=4=(r−1)+2, again forbidden. Thus none of these infinitely many formal contractions is physically realizable *as that exact polynomial*. At r=1 R(Z)=1, and at r=2 R(Z)=1+2z, realized by a four-vertex tournament with two directed triangles. The first failed order is r=3, where R(Z)=1+4z+z² evaluates to H=13. That scalar is realized at order five (where a pack of two disjoint triangles is impossible), precisely illustrating why a scalar count can survive while the polynomial carrier fails.

## Exact 512-case interface census

For every choice of the 3×3 binary cross matrix between two directed 3-cycles, enumerated all directed cycles of length3 and5 on these six vertices, starting at the minimum vertex to quotient cyclic rotations. Histogram of total odd cycle counts:
{2:2,6:18,9:36,10:36,11:12,12:90,13:36,14:168,16:72,19:36,20:6}.
Only the two uniform cross matrices give 2; the minimum nonuniform value is 6. This independently checks the local lemma, not the all-size proof.

## Archive connections and next test
- [Signed dyadic tree](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan-pak-signed-dyadic-trees.md) is a count-value construction rather than a universal polynomial transformation; the obstruction explains why alternative encodings can be necessary.
- [Cycle-packing overlap log determinant](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) separates the higher components by literal intersection. Here the top pair of coefficients already detects a missing mixed-interface cost.
- [Composite Fermat named block subgroup](https://github.com/eliottcassidy2000/each-problem/commit/850b837f252f1ff46ae9a1de7ddcda4e5e52209c) also uses uniform cross interfaces vs coupling; here they force a marked quotient and the coefficient surcharge of 9.
- [Moore/Petersen contacts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-figurate-operations-and-moore-transition.md) keep distinct named second-neighbor contacts, analogous to retaining the actual packing support rather than the number of paths.

Next: characterize the first nonzero surplus c_(k−1)−k=4 and whether further coefficients give a small universal obstruction to other count-preserving formal carries. No assertion on unrestricted Chan–Pak or Collatz convergence.
