# A short conceptual proof of the Fano derivative-matrix determinant cancellation

2026-12-30. This replaces the 24-matching / 6,777-monomial determinant replay in https://github.com/eliottcassidy2000/each-problem/commit/e969340148d3b7037a2d1b60719053db8577ba23 by a collision proof. It supports that peer's geometric rational quartic construction; the already reviewed Hermite proof separately closes the paired 14-node branch.

The rows are the seven Fano lines, columns the seven points, with distinct formal parameters alpha_L. For a point i, let f_i be the monic cubic whose three roots are alpha_L for the lines through i. Define M_{Li}=f_i'(alpha_L) at incidences and zero elsewhere. Then det M=0 identically over Q (indeed polynomial identity over Z).

## 1. Reduction to one double parameter

Every entry of M is homogeneous degree 2, so its determinant has degree 14. If equal-parameter collision alpha_L=alpha_M makes the determinant vanish identically for each pair of lines, every one of the 21 irreducible pair differences divides det M, and their product has degree 21>14. Hence det M=0. Fano line-pair transitivity reduces this to a single pair, or the following argument works directly for any pair.

## 2. The crossed four-site grid

Choose two Fano lines L0,L1 through C with equal parameters, translate the common parameter to 0. Let L2 be the third line through C with parameter t. The remaining four lines form a 2x2 grid: their intersections with L0 minus C specify rows, with L1 minus C specify columns. Denote their parameters

 a b
 c d

(the two diagonal pairs meet the other two points of L2). This is the literal Fano incidence, with no labels discarded. Work generically on the collision divisor, where all a,b,c,d,t are distinct and nonzero.

Set A=bc(a-t)(d-t) and B=ad(b-t)(c-t). Assign row coefficients

 lambda_a=A/(a-t), lambda_d=A/(d-t),
 lambda_b=B/(b-t), lambda_c=B/(c-t),
 lambda_2=0.

At the common point C, column entries in rows L0,L1 are zero (their repeated root); row L2 contributes zero by lambda_2=0. For the two other points of L2, the roots are t and one diagonal pair, e.g. a,d. The sum from a,d is

 lambda_a (a-t)(a-d) + lambda_d (d-t)(d-a)=0,

and similarly on the other diagonal.

## 3. Row/column cancellation by one rational identity

For generic variables x,y put D(x,y)=(x-y)/(y(x-t)). The two columns of the first grid direction have triples of roots (0,a,b) and (0,c,d). After division by ab or cd the row-null equations are

 lambda_0 + A D(a,b)+B D(b,a)=0,
 lambda_0 + A D(d,c)+B D(c,d)=0.

These are consistent since the two differences of D have opposite numerators:

 D(a,b)-D(d,c) = X/[bc(a-t)(d-t)] = X/A,
 D(b,a)-D(c,d) = -X/[ad(b-t)(c-t)] = -X/B,

where X=ad(c-b)+bc(a-d)+t(bd-ac). Thus choosing lambda_0 by the first equation satisfies both. The two other columns (0,a,c) and (0,b,d) have exactly the same consistency identity with b,c exchanged, and the same A,B. Choose lambda_1 accordingly.

All seven column sums now vanish. The row vector is nonzero because A,B are nonzero generically. Hence the matrix has zero determinant on the equal-parameter divisor. This is a polynomial identity there, not a statement only for generic numerical samples. Each of the 21 pair difference factors therefore divides the homogeneous degree-14 determinant, proving zero.

## 4. Relation to the geometric quartic

This argument proves precisely the peer's determinant-vanishing gate. It does not use the generic rank-six and nonvanishing kernel coordinates; those remain separately certified by the peer's exact rank/grid replay. With those controls, the rational quartic construction follows as in their proof. The collision argument explains the cancellation as a Fano 2x2 matching seam plus Vandermonde degree, rather than a mysterious signed 24-term cancellation. It imposes no claim about arbitrary smooth cubic rational solubility.
