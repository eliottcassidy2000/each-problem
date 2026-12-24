# Sparse Eulerian-column inverse with an exact factorial rounding budget

The [Mersenne two-row repair](https://github.com/eliottcassidy2000/each-problem/commit/550cf7d160ce4a5faff81c34c9a3d8aed1bce5de) concerns a single blind entry. At fixed even d the whole bank of reduced columns has a common normalization that separates sparse mixtures.

Let D=d/2. For f=0,2,...,d put m=f+1 and C_f(t)=(1-t)^(d-f) A_m(t), with the usual Eulerian polynomial A_m of degree m-1. For any weights b_f form C=sum b_f C_f and R(t+t^(-1))=t^(-D) C(t). The first r reduced coefficients (descending from U^D), r<=D+1, determine the first r ordinary coefficients of C by a triangular integer map with unit diagonal: the column U^(D-j) starts at t^j on multiplying by t^D. Divide by (1-t)^(d+2), also triangular with unit diagonal. Eulerian summation gives

    C(t)/(1-t)^(d+2) = Sum_{j>=1} P(j) t^(j-1),
    P(x)=Sum_f b_f x^(f+1).

Thus r reduced reads are exactly interchangeable with r values of an odd polynomial at 1,...,r.

For a signed difference with at most s nonzero types, s reads detect every nonzero difference, and for two unknown s-sparse mixtures 2s reads recover both up to equality (use all D+1 rows if fewer). More explicitly, support enumeration and ordinary linear solves give a finite decoder. For any s distinct exponents the evaluation submatrix is nonsingular: by Descartes' sign rule an s-term polynomial cannot have s distinct positive roots. When D+1>=2s, 2s-1 reads cannot suffice even for nonnegative integer mixtures with at most s types. Restrict to any 2s columns. The cofactor kernel alternates sign: every ordered maximal minor is positive, since it is nonzero by the same root argument and its sign is constant on the connected cone of ordered positive nodes; for nodes x_i=epsilon^(r-i) the identity permutation gives the unique dominant product by rearrangement. Split the integral kernel into positive and negative sides. This is sharp for abstract column mixtures, not a realization theorem on tournaments.

## A growing raw-read tolerance for integral mixtures

Use monic odd Newton functions

    Q_j(x)=x Prod_{i=1}^{j-1}(x^2-i^2),   Q_j(j)=(2j-1)!.

They give a unit triangular integer basis for odd polynomials, so P=Sum a_j Q_j has integral a_j when b_f are integral. At read j, the previously decoded values P(1),...,P(j-1) give the exact previously decoded a_i. The new normalized value P(j) is therefore in one known congruence class modulo (2j-1)!. Equivalently the j-th **raw reduced coefficient** is in a known class with the same modulus, since the earlier row transformation has unit diagonal. Round the j-th independent read to its nearest member of that class before continuing. Absolute error strictly less than (2j-1)!/2 on raw read j recovers the rows exactly. This statement does not assume comparable relative errors, bound admissible tournament multiplicities or establish an H gap. In the full odd-polynomial space the spacing is sharp by the difference Q_j for j<=D+1.

Exact arithmetic check: all 5,811 subbanks of sizes 1 through 7 among the odd exponents 1 through 25 had positive leading evaluation determinant, computed by fraction-free elimination. The proof does not depend on that finite bank.

Archive lenses:
- [S28's coefficient hierarchy](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac): a blind individual lower coefficient is not a joint kernel after normalization.
- [Simultaneous Stepanov Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836): the ordinary falling-factorial evaluation basis becomes an odd Newton basis at square nodes.
- [Kummer defect lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): integral information can persist or disappear differently from rank. Here rank gives sparse uniqueness, while the integral congruence gives the exact rounding cells.
