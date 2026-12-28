# Uniform Hamilton-spine tiling: exact triangle variance and antipodal covariance

Transfer opus S1 (2026-03-06), [archive](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74). The source's mean triangle count is correct, but its small-order variance table is not the variance for independent uniform tiling bits. We give the exact all-order variance and antipodal covariance via named Walsh monomials, extending the [global flip endpoint telescope](https://github.com/eliottcassidy2000/each-problem/commit/470748cc9d9e1ff0491404ad54b81ff3876b763f).

Let T be uniform among all tournaments with the directed spine 0→1→...→n−1 (independent unbiased off-spine signs). Let T' flip all nonspine arcs. For n≥3 write C=c3(T), C'=c3(T'). Then
E C = [binom(n,3)+n−2]/4,
Var C = (n−1)/8 + (n−2)^2(n−3)/32,
Cov(C,C') = −(n−1)/8 + (n−2)^2(n−3)/32.
In particular the triangle counts under antipodal flip have correlation tending to 1, although the named boundary difference retains an exact independent-bit law rather than zero.

**Proof.** Use a forward sign s_ij for i<j, fixed to +1 for adjacent vertices and independent fair signs elsewhere. The directed triangle indicator on i<j<k equals
(1+s_ij s_jk−s_ij s_ik−s_jk s_ik)/4.
Every consecutive triple has mean 1/2, all others 1/4, giving the mean. Expand C−E C as its linear Walsh part L and quadratic part Q. The global flip negates every variable, hence sends L to −L and leaves Q unchanged. By the endpoint theorem C−C'=2L=−(Σ_(k≥2)s_(0,k)+Σ_(i≤n−3)s_(i,n−1))/2. Thus all noncorner boundary signs have coefficient −1/4 in L, their number is 2(n−3); the corner has coefficient −1/2. Orthogonality gives Var L=(2(n−3)+4)/16=(n−1)/8.

Every remaining quadratic monomial has coefficient ±1/4 and is unique: the pair of off-spine edges sharing a vertex identifies its triangle. Triangles with exactly one spine edge contribute one monomial, and those with no spine edge contribute three. Their respective counts are (n−2)(n−3) and binom(n−2,3). The former follows by counting each spine edge together with a third vertex and subtracting twice the consecutive triples; the latter is the count of three nonadjacent sites by the standard gap-shift bijection. Consequently the quadratic monomial count is
(n−2)(n−3)+3 binom(n−2,3)=(n−2)^2(n−3)/2.
Since distinct Walsh monomials are orthogonal, Var Q=(n−2)^2(n−3)/32. Also Cov(L,Q)=0, so the two formulas follow from C centered =L+Q, C' centered =−L+Q.

Exhaustive uniform tilings at n=3,...,7 give variances 1/4,1/2,17/16,17/8,31/8 respectively, agreeing with the theorem. The archive's n=4,...,6 values 0.75,1.44,2.69 must not be used as this independent-bit variance. This corrects the finite numerical premise, without touching the valid mean or making any Hamilton extremal claim.
