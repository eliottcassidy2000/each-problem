# S158: exact asymmetric reflection packing kernel and a sharp positivity wall

Read [S158](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S158.md), including the binary-bank/FRACTRAN, cyclic-block and carrier formulas, square-sum/Zeckendorf/contiguous attachment and reflection notes. The reflection note gave the symmetric Hamilton count at z=2 and a fixed-cycle correspondence. We extend it to an asymmetric bilinear kernel for the complete odd-cycle packing polynomial, classify its positivity exactly, and give the missing global rank-one repair. The one-apex witness mass is already treated in later THM-4885/4887 and peer S231; this is a different extension.

## Actual strong gluing

For a nonempty tournament A with marked endpoint a of a specified Hamilton path, define J_A(z)=sum over disjoint collections of directed odd cycles z^(#cycles). Put
E_A(z)=sum over nonempty simple directed paths P ending at a with even vertex count J_(A−P)(z);
O_A(z)=the analogous odd-count sum.
Use J_empty=1. For another marked B,b, put a converse copy B* on the left of A, with every cross-arc B*→A. Add c: c→b*, B*−b*→c, a→c, c→A−a. Call the resulting literal tournament Y(A,B). It is strong: the reverse-converse of the specified B path, then the A path, then a→c→b* closes into a Hamilton cycle. This contains every vertex (indeed the B* path starts at b*).

The complete packing polynomial obeys
[
 K_z(A,B):=J_{Y(A,B)}(z)
 =(1-z)J_AJ_B+z(J_A+E_A)(J_B+E_B)+zO_AO_B. 	ag{1}
]
Proof: a cycle not containing c cannot cross between the two shores; their collections contribute J_A J_B. A cycle containing c has exactly one of three forms: inside A with a path ending at a of even vertex count, inside B* with a path starting at b* of even vertex count, or crosses once from B* to A with two paths of the same parity. The even-only paths automatically have distinct endpoints, so the specified c arcs are valid. All other cycles lie in the unused parts of the two shores. The central cycle's single factor z gives
J_AJ_B+z(E_A J_B+J_A E_B+E_AE_B+O_AO_B), which is (1). The proof is a bijection and works with formal z. A length-resolved version uses P_e(y,z),P_o(y,z), weighting each path P by y^|P|, and multiplies the c-containing part by y; this keeps the actual central odd-cycle length.

For A=B reflection symmetry returns. An invariant collection either has no central cycle, or has one fixed central cycle determined by a simple path ending at a. Other cycles are paired across the shores. Thus its fixed-collection polynomial is
J_A(z²)+z(E_A(z²)+O_A(z²)).
In particular K_z(A,A) has that reduction mod2, and length can be marked as above. This lifts S158 from individual fixed cycles to the full fixed-packing polynomial.

## A sharp three-point wall

For every real z, (1) is a symmetric kernel with feature coordinates (J, J+E, O) and signed metric diag(1−z,z,z). Consequently it is PSD for 0<=z<=1. This interval is exact, not simply sufficient.

Three literal marked shores, with vertex labels in increasing order and last vertex marked:
A_1 singleton;
A_2 directed triangle, reverse the 02 chord;
A_3 order4, reverse all three nonconsecutive chords 02,03,13 (the consecutive arcs remain forward).
Their feature rows are
(1,1,1), (1+z,2+z,2), (1+2z,3+2z,2+z).
These follow by enumerating the two triangles in A3 and its paths ending at vertex3. The row determinant is z−1. Therefore the three-point Gram determinant is z²(1−z)^3; for z outside [0,1], the rows are independent and congruence to the diagonal signed metric gives a negative eigenvalue (two negatives if z<0). At z=0 the kernel is rank1; at z=1 rank2; outside the interval it is genuinely indefinite.

At z=2, by the odd-cycle packing identity these are actual Hamilton-path counts of strong tournaments:
```
3   9  17
9  31  57
17 57 105
```
Every diagonal is positive and every two-point principal determinant is strictly positive (12,26,6). Yet det=-4; integer vector (-7,-9,6) has quadratic value -12. Thus a pairwise Gram test fails on an actual tournament gluing, not a formal matrix or abstract positivity analogy. The three diagonal boards have orders3,7,9, with mixed orders5,6,8. This is a concrete obstruction to simply importing pairwise positivity into a global absolute-shtuka estimate.

## Exact repair instead of dropping the mixed direction
For z>1, adding t J_A J_B supplies the *minimal* rank-one repair in the natural unmarked shore coordinate: PSD iff t>=z−1. Sufficiency follows from diagonal metric with updated first coefficient, necessity from the same three independent feature rows. At t=z−1 the repaired kernel is rank2, and its two remaining directions are genuine (A1,A2 already span for z>1). At z=2 the minimal correction is H(A)H(B), so all entries are integers and no rounding or squaring is required. This is an exact overlap tariff, not a positivity proof for any conjectural global arithmetic surface.

There is also an exact signed path identity at Hamilton weight z=2:
O_A(2)−E_A(2)=s_A, the number of Hamilton paths in A starting at a.
Proof by induction: decompose paths ending at a by their immediate predecessor b. Their signed weighted sum D_a=H(A−a)−sum_{b→a}D_b(A−a). The induction hypothesis converts this to the sum of start counts at b with a→b, exactly s_A; singleton base case 1. Thus the entire asymmetric H-kernel can be written in terms of h_A,r_A=E_A+O_A,s_A. On the diagonal (1) becomes r²+2hr+(h−s)², precisely recovering S158's formula. The corrected two-feature metric therefore retains the parity and endpoint information needed by the gluing rather than discarding it.

## Controls, roots and interpretation
Exact independent enumeration of all 12 marked path presentations through order4 and their 144 ordered strong gluings, 432 packing coefficient checks by subset cycle-cover DP plus endpoint Hamilton DP. Every polynomial identity checked coefficientwise. Three archive roots: S157 cycle-packing gaps; S152 ear capacity and conditional Gram tariff; S153 local orthogonal transport failing at the actual integer chart. Euclid's current signed Green-energy failure is parallel, but here the negative direction has an exact minimal rank-one repair. The user's original three-point Gram concern is literally realized. Neither a proof of Chan–Pak nor an absolute-shtuka model is claimed.
