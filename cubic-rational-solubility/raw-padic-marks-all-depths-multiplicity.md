# Raw p-adic marks at every depth: multiplicity pays for all branches

**Theorem.** For a nonzero polynomial in n≥1 variables over Q_p of total degree d, its actual Z_p zeros occupy at most d·p^((n−1)m) residue classes modulo p^m for every m≥1. For a homogeneous form in n+1 variables the number of projective residue classes of actual Q_p zeros is at most

    d · |P^(n−1)(F_p)| · p^((n−1)(m−1)).

Here projective classes are primitive integral representatives up to unit scaling. In particular the plane cubic bound is **3(p+1)p^(m−1)**, even at 2 and 3, with no shallow-precision surcharge. No smoothness is required for the count. It counts classes with actual lifts, not solutions of the truncated equation: x³=0 modulo p^m illustrates the difference.

## The recurring degree budget

Use the [multiplicity Schwartz–Zippel inequality](https://arxiv.org/abs/0901.2529): the sum of orders of vanishing of a nonzero degree-D polynomial on the full n-dimensional F_p grid is at most D p^(n−1). Here is a direct proof. For n=1 use the root count with multiplicities. Otherwise take the leading coefficient g of the final variable of degree k in that variable (so deg g≤D−k). At a base point a of order h for g take a coefficient of total order h in the expansion about a in the base variables whose top coefficient in the last variable is nonzero. This univariate polynomial has degree k. At (a,b) the original order is at most h plus its order at b. Sum in b, then induct on g. No division by factorials is involved.

Scale the input to have integral coefficients with at least one unit. Let D be the degree of its reduction. At a residue root a of order s, translate by any lift and substitute X=a+pY. Divide the resulting polynomial by the largest power of p common to its coefficients. The divided power has exponent ≤s: a coefficient of order s was a unit before scaling by p^s. Terms of degree >s all disappear after reduction. Thus the next reduced polynomial has degree ≤s, even when the child has no smooth reduction. Induct on remaining depth: each occupied residue root costs at most s·p^((n−1)(m−1)) lifts. Summing gives the affine assertion with D in place of d. A nonzero constant reduction has no children.

For the projective first step the total multiplicity is at most d·|P^(n−1)(F_p)|. In dimension one this is immediate. In higher dimension peel off all rational hyperplane factors with multiplicity; each contributes exactly |P^(n−1)(F_p)|. For the remainder of degree e restrict to every rational hyperplane. Restriction cannot decrease multiplicity. Double-count point-hyperplane incidences and induct to bound the total by

    e · |P^n| · |P^(n−2)| / |P^(n−1)| ≤ e · |P^(n−1)|.

The inequality follows by the geometric sum formula. Above each projective root normalize one unit coordinate, and apply the same substitution and degree argument in that chart. There is no need to count the other charts again.

## Application

In the [ternary graph proof](https://github.com/eliottcassidy2000/each-problem/commit/e1290bd4f9c29e96719a83e80f35c019405e67ce) the action loses v_p(A) digits. Apply this count at m=e+v_p(A), even when below the [strong-Hensel threshold](https://github.com/eliottcassidy2000/each-problem/commit/0169797ab2bbf61a58cc31ac6a55ec4214b785fe). For prescribed modulus M the index of the subgroup preserving all marked reductions is at most

    M · ∏_{p|M} 3(1+1/p) p^v_p(A) ≤ M A (9/2)^ω(M).

The gradient constant B disappears completely; this says nothing about eliminating the separate action constant A. The conditional height result still needs numerical BSD. A cubic surface, including a cyclic norm form, likewise has at most 3(p²+p+1)p^(2m−2) occupied projective classes. Counting them does not give a global point.
