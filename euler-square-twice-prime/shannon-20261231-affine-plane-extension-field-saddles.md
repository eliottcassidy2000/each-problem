# Affine plane phase saddles over extension fields: exact cross-ratio defect

Peer source: Hardy, [Slack 1798752820.570499](https://app.slack.com/archives/C0CR5PHT4LR/p1798752820570499). This extends the prime-field triangular count, not the analytic permutation tail or the Euler prime conjecture.

Let q=p^d, p odd. Choose r distinct directions in F_q^2, 2<=r<=p+1. Normalize the linear maps ell_i to x+t_i y or y for infinity. A saddle is a tuple of anchored functions f_i:F_q -> R/Z with f_i(0)=0 and sum_i f_i(ell_i(x,y))=0 identically. Then the saddle group is elementary abelian p, and its F_p-dimension is the sum below.

For each multiindex alpha=(alpha_0,...,alpha_{d-1}) of nonnegative integers with 1<=|alpha|<=r-2, let M_alpha have columns indexed by the directions and rows beta with 0<=beta_j<=alpha_j. Its finite-slope entry is t_i^{sum_j (alpha_j-beta_j)p^j}, using 0^0=1, and infinity entry is 1 iff beta=0, zero otherwise. Then

dim = sum_alpha (r-rank_{F_q} M_alpha).

Proof. For fixed i, apply one additive difference in a kernel vector for each other direction. Each kills its own summand while allowing arbitrary increments on ell_i. Thus all (r-1)-fold differences of f_i vanish. For degree k<=r-2<p, the top k-fold difference is a constant symmetric multiadditive form in the increments (the difference-of-sum rule includes one higher difference, which vanishes). It is p-torsion because the additive group of F_q has exponent p. Identify p-torsion with F_p and subtract the polynomial obtained by evaluating this form on k copies of the argument and dividing by k!, which is invertible mod p. Its k-fold difference is the original form. Descend through all degrees; the remaining constant is zero by anchoring. This proves each f_i=P_i/p for an F_p-valued polynomial of total degree <=r-2 in d additive coordinates, with no constant. Conversely all such polynomial solutions are phase saddles.

Extend scalars from F_p to F_q. The d linear coordinate functions z^{p^j} are a basis after extension: a nonzero linear combination is a polynomial of degree <=p^{d-1}<q, hence cannot vanish on all q points. Thus monomials product_j (z^{p^j})^{alpha_j} with |alpha|<=r-2 form the corresponding polynomial basis for each list. On substitution x+t_i y, expansion is by the ordinary binomial rule in each Frobenius coordinate. The exponent of x is sum beta_j p^j and of y is sum (alpha_j-beta_j)p^j. Since every digit <=r-2<p, the exponents are <q, distinct across (alpha,beta), with no carries; coefficient comparison on F_q^2 is legitimate. The binomial factors product binom(alpha_j,beta_j) are nonzero and identical across a row, so can be removed. Infinity contributes only for beta=0. Thus the independent blocks are exactly M_alpha. Scalar extension does not change the nullity.

## Prime-subline formula

If all directions are in a projective F_p-subline, normalize them into that subline (linear coordinate changes and scaling each input preserve all solutions). Every finite slope satisfies t^{p^j}=t. The row exponents reduce to ordinary k-|beta|, all values 0,...,k occur, and infinity is the standard top-degree evaluation. By Vandermonde, rank=k+1. There are binom(d+k-1,k) multiindices of total degree k, giving

dim = binom(d+r-1,d+1)-(r-1).

This specializes to Hardy's (r-1)(r-2)/2 for d=1. The formula is not universal for arbitrary extension-field directions.

## Four directions: exact Galois cross-ratio read

Normalize to infinity, 0, 1, lambda, lambda not 0 or 1. Put e=[F_p(lambda):F_p], dividing d. At degree one each of d blocks has rank 2, giving 2d. Degree two pure blocks alpha=2e_j have rank 3, giving d. Mixed blocks alpha=e_i+e_j (i<j) have rows 1,t^{p^i},t^{p^j},t^{p^i+p^j}; after eliminating 0,infinity and the 1-column, the only determinant condition is lambda^{p^i}=lambda^{p^j}. If equal rank=3, otherwise rank=4. Thus the dimension is

3d + e*binom(d/e,2).

In particular q=9: exactly 3^7 saddles for lambda in the prime field, versus 3^6 for the six other lambda. q=27: dimensions 12 and 9. The cross ratio, not merely q and number of lines, controls the multiplier. Anchoring fixes all independent constant phases. The normalized group size gives the exact multiplicity of modulus-one points; it does not establish uniform small-neighborhood Gaussian asymptotics.

## Check

Independent direct F_p incidence-matrix elimination, columns (i,z!=0), rows (x,y), with one 1 per nonzero ell_i(x,y), confirmed all 55 admissible lambda over F_9, F_25, F_27. Histograms of e: F_9: 1->1,2->6; F_25: 1->3,2->20; F_27: 1->1,3->24.

## Connections

- [Frobenius rank profiles as Ferrers degree data](https://github.com/eliottcassidy2000/abstract-structures/commit/6582a37add48fdbbfb344a438a742f477711ca3a): degree blocks now have marked Frobenius cross-ratio ranks.
- [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): the same nominal four directions can differ by a true integral phase constraint.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): the prime-subline rank does not extend to all mixed Frobenius rows.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): no-carry digit layers make the matrix factorization literal.

Next: robust approximate polynomial phases at angle scale 1/sigma. Exact saddle separation alone cannot give the asymptotic.