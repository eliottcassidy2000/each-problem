# An unconditional affine YES compiler with a bounded common denominator

Let f be an integer polynomial of exact degree three in n variables, C its leading homogeneous cubic, and F its degree-three homogenization. If n≥11 and C is nonsingular in projective space, f has infinitely many rational zeros whose common denominator divides an explicitly primitive-recursive D. This does not require smoothness of F. More generally the same conclusion holds if C has a smooth 11-variable rational linear restriction. In particular it covers n−dim Sing(C)≥12 for n≥11, using dim(empty)=−1. This is a PR decision on a positive class, not a PR bound on the full numerator or running time of a witness search.

## Denominator construction

For a smooth C in m≥11 variables, compute the nonzero integer Δ from the [gradient Macaulay certificate](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/primitive-recursive-smooth-local-decision-and-i-sigma1-target.md). Explicitly its gradient quadrics form a regular sequence, so the coefficient matrix of their degree-(m+1) multiples has full row rank. A full minor and its adjugate give
```
Δ X_j^(m+1) = Σ_i A_ij(X) ∂_i C(X)
```
with integer coefficients. Set P=max(1000,2^(m+1)), D=|Δ|^3 P!, and g(Y)=F(Y,D)=D³ f(Y/D).

For each prime p dividing D, the smooth form C has a nontrivial rational point by Heath-Brown's smooth cubic theorem in at least ten variables (see [Browning and Heath-Brown, Integral points on cubic hypersurfaces, introduction](https://arxiv.org/pdf/math/0611086)). Scale it in Q_p to a primitive point u in Z_p^m. Put e=v_p(Δ). Some partial of C at u has valuation d≤e by the certificate. The valuation of D is ≥2e+1: if e>0 use 3e≥2e+1, and if e=0 use p|D. Thus g(u) vanishes mod p^(2e+1); the corresponding partial of g has valuation d because it equals that of C modulo D. Strong one-coordinate Hensel supplies an integral p-adic zero of g.

If p does not divide D, then p>P and C mod p is smooth by the certificate. It is absolutely irreducible: any two positive-degree projective hypersurface components intersect in projective dimension m−1≥2, and any intersection point would be singular (repeated factors also give singularities). Consequently g mod p is absolutely irreducible, since a factorization would factor its cubic leading form. Its affine gradient has at most 2^m common zeros over the algebraic closure: homogenize the gradient equations to degree two and use the empty common zero locus at infinity to get a zero-dimensional intersection, then apply Bézout. This also allows an empty intersection. The [Cafure–Matera explicit affine hypersurface estimate, Thm. 5.2](https://arxiv.org/abs/math/0405302) gives more than 2^m points on g mod p, since the lower bound is p^(m−1)(1−2/√p−5·3^(13/3)/p), which exceeds p^(m−1)/4 for p>P. Hence one point has nonzero gradient and Hensel lifts. The gradient estimate does not require the affine locus itself to be smooth.

Thus g satisfies the congruence condition at all prime powers. Its leading part is C, so Browning–Heath-Brown's Theorem 1 applies with m≥11 and s(C)=−1, and gives infinitely many integral solutions Y. Every Y/D is a rational zero of f. The result is a denominator bound and does not provide a bound on the integral coordinates Y from the stated qualitative analytic theorem.

## Fix the computation dimension at eleven

For n≥11, let A range over n×11 integer matrices and carry out the exact Macaulay full-row-rank test for C(AU). If some rational linear restriction gives a smooth cubic then the polynomial matrix has a nonzero maximal minor, a polynomial of degree ≤3R in the entries of A, where R=binom(22,12) is its row count. A nonzero polynomial of total degree ≤3R cannot vanish on the whole product grid {0,...,3R}^(11n). (Induct on variables using the univariate root bound.) Thus a bounded exhaustive search detects exactly this promise. No separate rank test on A is needed: a kernel vector of A would be a singular projective point of C(AU).

If s=dim Sing(C) and n−s≥12, a general projective 10-plane avoids the singular locus by dimension and meets the smooth locus transversally by Bertini in characteristic zero. Thus this promise holds; when the leading form is already smooth and n=11 there is no restriction to make. Apply the previous section after substituting x=AU. The coefficients of the restricted system and its D are PR in the original input. Multiplying by A does not increase the common denominator beyond D; its injectivity preserves distinct solutions.

This bypasses singularities of F in the affine chart. It gives no negative conclusion if the smooth-section test fails. Do not replace the section test by counting essential variables: for example f(x)=x_1³−2−Σ_(j=2)^n x_j² has n essential affine variables, while its leading cubic is x_1³ and no restriction to eleven variables can be smooth. No solvability assertion about that example is needed for the obstruction.
