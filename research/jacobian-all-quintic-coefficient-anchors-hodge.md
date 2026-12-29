# No coefficient anchor makes the normalized quadratic-cubic factor space affine five-space

Complements the central calculation at https://app.slack.com/archives/C0CR5PHT4LR/p1798576141786729. Put L_k=[x^k y^(5-k)](UV) on binary quadratic U and cubic V. Let Y_k be the space normalized by L_k=Res(U,V)=1. Since the scale exponents are (1,1) and (3,2), of determinant -1, it is isomorphic to the open subset of P² x P³ on which both L_k and the resultant are nonzero. Swapping x,y exchanges k and 5-k; a possibly changed nonzero scalar normalization of the resultant is absorbed by the same scaling matrix.

Write T=uv for the Hodge–Deligne variable. Then
    E(Y_0)=E(Y_5)=T^5-T^4,
    E(Y_1)=E(Y_4)=T^5-T^3,
    E(Y_2)=E(Y_3)=T^5-T^3+T^2.
In particular none of the six coordinate anchors gives A^5, although the central ones have Euler characteristic 1.

Proof. Use x/y as the affine variable, and call a linear form X if it has zero constant term (the unique projective form x). In P² x P³ the L_k≠0 locus fibers over U in a rank-three affine bundle away from U for which L_k vanishes identically on V. At k=0 the base is quadratics with nonzero constant term, with polynomial T². At k=1 all quadratics except x² are allowed, polynomial T²+T. At k=2 every quadratic is allowed, polynomial T²+T+1. Hence the ambient open polynomials are respectively T⁵, T⁵+T⁴, and T⁵+T⁴+T³.

Mark a common factor L and write U=L K, V=L Q. The two linear forms L,K range in (P¹)², and allowed Q is an affine-2 fiber unless all coefficients of L²K through degree k vanish. For k=0 both L,K must have nonzero constant term (base T²). For k=1 exactly L≠X is needed (base T(T+1)); for k=2 only (X,X) is excluded (base (T+1)²-1). Thus marked bad incidence polynomials are T⁴, T⁴+T³, T⁴+2T³, respectively.

The only overcount comes over two distinct common factors. There V=UW with W linear. For k=0 and 1, solely the squarefree quadratics U with nonzero constant term admit such W: if the constant term vanishes U² has order at least two; otherwise the linear functional on W is nonzero. The unordered choices are two distinct points of an affine line, polynomial T²-T, and the ordered choices also have polynomial T²-T. Both fibers are affine-1, so the correction is zero. For k=2 all squarefree U are allowed: the coefficients of the linear functional on W are 2bc and b²+2ac for U=ax²+bxy+cy², vanishing simultaneously only for the repeated monomials x² and y². The unordered squarefree choices have polynomial E(P² minus the diagonal conic)=T², and the ordered choices E((P¹)² minus the diagonal)=T²+T. The difference after multiplying by T is T². Subtract marked incidence from ambient open and add these corrections. The repeated-root cases have a single distinct common-factor mark and are already exact.

This excludes coordinate-anchor versions of one quintic construction as a polynomial self-map of affine five-space. It does not exclude arbitrary dimension-five maps or settle the planar case.

## Generic linear anchor

For a generic linear functional ℓ on binary quintics the exact polynomial is T^5-T^3+T^2-4T. In the ambient P^5 of functional choices, simultaneous vanishing on U times all cubics imposes four independent linear conditions for each U; as U varies in P² this bad incidence has dimension 3, so a generic anchor has full ambient affine-3 fibers. Vanishing on L² K times all quadratics imposes three independent linear conditions, over the two-dimensional base (L,K); this incidence has dimension 4, so generic marked incidence has affine-2 fibers everywhere.

For double-common-root correction, define the two conics in P² by ℓ(U²x)=ℓ(U²y)=0. The combined universal incidence is a smooth projective-3 bundle over P², since the two conditions on ℓ are independent for each U. Its projection onto P^5 is surjective (two homogeneous conics intersect over C), and generic smoothness gives a finite reduced fiber. Its degree is four by Bézout. The sub-incidence on repeated quadratics U has dimension 4, so the four generic lost points are all squarefree. Removing four points from the unordered base removes eight from the ordered base. Thus the difference in Hodge polynomials is (T²+T-8)-(T²-4)=T-4; multiply by T for the affine-1 fiber to obtain the correction T²-4T. These are generic exact values, complementary to the all-linear non-affineness obstruction in https://app.slack.com/archives/C0CR5PHT4LR/p1798576174200569.
