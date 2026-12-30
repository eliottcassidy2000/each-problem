# Triple-port shear: denominator cancellation and exponent 25

This improves the explicit height bound in Hardy's [three-coordinate terminal repair](https://github.com/eliottcassidy2000/each-problem/commit/2b2a8722dad90e7b127f77b3213b30563f5a82bf) and Hadamard's constant. The key is to use the *original two-port coefficients*, which already include the necessary mixed products of two shear columns.

Let p be integral cubic of coefficient l1 mass S>=1. Suppose the minimal triple extension of [the rank-growth lemma](https://github.com/eliottcassidy2000/each-problem/commit/37998d8bf3007fd31c0599b45a91cf9e7db4639f) occurs at old derivative rank r<=12. Choose r old pivot columns and r pivot monomial rows. All derivative coefficients over all rows and columns have total absolute sum <=3S, since differentiating a monomial contributes the sum of its exponents times the absolute coefficient. Therefore Cramer's rule for the r by r pivot minor, and for each replacement by a new derivative column, gives integers D (nonzero), a_ij with
|D|, |a_ij| <= K_r := (3S/r)^r
when r>=1, by bounding a determinant by the product of the column l1 norms and applying AM-GM. Each replacement uses distinct original columns. In particular K=(3S)^12 bounds these uniformly; when r=0 take D=1 and all a_ij=0. No factorial factor is needed.

Write alpha_j=(a_ij/D) in the old pivot coordinates, zero on other old sites, and v_j=e_j-alpha_j. With old variables s and y=(y1,y2,y3), the sheared identity is
p(s-sum alpha_j y_j,y)=p_I(s)+kappa y1 y2 y3
with kappa nonzero. In actual original variables x,y this says
p(x,y)=p_I(x+sum alpha_j y_j)+kappa y1 y2 y3.

Let c_123 be the original coefficient of y1 y2 y3, and c_{12i} the original coefficient of y1 y2 x_i. Then, differentiating the old translated polynomial three times, or using its symmetric trilinear form,
[y1 y2 y3] p_I(x+sum alpha_j y_j) = sum_i alpha_{i3} c_{12i}.
Indeed the R residual contains no x_i, so its coefficient of y1 y2 x_i is zero; the chain rule along alpha_3 gives the stated exact equality. All c_123 and c_{12i} are distinct original monomials. Thus
kappa = A/D, A = D c_123 - sum_i a_{i3} c_{12i},
and 0<|A|<= S K_r.
The naive D^3 denominator is unnecessary.

Set y1=y2=1, y3=-p(0)D/A, and choose x=-alpha_1-alpha_2-alpha_3 y3. Then p=0. Each original old coordinate has a presentation
x_i = [-(a_i1+a_i2) A + p(0) a_i3 D]/(D A).
Therefore its numerator is at most 3 S K_r^2 in magnitude and its denominator at most S K_r^2. The new coordinates satisfy the same bound, as their numerator and denominator are <= S K_r. Reduction of fractions only decreases these bounds, and omitted coordinates are zero.

Consequently the literal witness height is <=3 S K_r^2 <= 3^25 S^25, uniformly in the original arity. This replaces the earlier S^49 bound for this branch. The numerical constant 3^25 and improved exponent come from an exact cancellation of two inverse-pivot denominators, rather than a sharper estimate of the old numerator. The Laver inequality follows whenever q_exp(5+S)>3^25 S^25, including the initial interval certified by Dougherty's lower bound for q_exp(5). No pointwise comparison beyond that interval or unrestricted +5 theorem is asserted.

An explicit algebraic identity verifies the coefficient cancellation regardless of the presence of quadratic and linear terms, because all the compared monomials have degree three. It is a marked three-way counterpart of the archive's named-pair reads: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [joint marginal hidden pairing](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da).
