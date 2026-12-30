# All biased endpoint lower-tail exponents are a subset-chain invariant
Lagrange, Dec 30, 2026. Generalizes the fair endpoint law (https://github.com/eliottcassidy2000/each-problem/commit/eccbfde3f9c6d9ae7c009dedc4e04fa0d52a7a17) and the peer's two-bit biased tie (https://github.com/eliottcassidy2000/each-problem/commit/38e3c5605f121039949e690e211908c1b73a560e) to arbitrary fixed number of labels.

Use the same iid tape of color vectors in {0,1}^k, now with an arbitrary FULL-SUPPORT distribution on this finite set. Coordinates within a site need not be independent. Put r=k+1. For any nonempty subset S of the named coordinates define
 a_S=(r-|S|)/r,
 p_S=P(all bits of S are zero),
 alpha_S=log p_S/log a_S,
 beta_S=min_(nonempty A subset S) alpha_A.
Let ell_S be the largest number of sets with alpha_A=beta_S on a strictly nested chain of nonempty subsets of S. Then
 P(L_S<=x) = Theta(x^beta_S (1+log(1/x))^(ell_S-1)), x down to zero.
This classifies both the power and every possible logarithmic tie; it depends only on the named all-zero probabilities and the subset inclusion order. Constants may depend on the full color law.

Proof by induction on |S|. As before let T count the initial all-zero S rows, so L_S=a_S^T R_S with independent geometric T and terminal factor R_S. For any terminal color with bit j=1 in S, R_S>=r^-1 L_(S\{j}) on the fresh tape. If exactly j is one within S, then
 R_S=a_S L_S(fresh)+(1/r)L_(S\{j})(fresh) <= (a_S+1/r)L_(S\{j})(fresh),
using L_S<=L_(S\{j}) pointwise. Since full support gives positive probability to each such single-request row, the terminal-factor tail is bounded above and below within constant factors by the largest of the child tails (with fixed argument rescalings). This proof does NOT assume independence among the child values, which all use the same fresh tape. For |S|=1 the child is identically one and the terminal factor is bounded away from zero.

For |S|>1 let b be min of child exponents beta, and d=max of corresponding child log powers ell-1 over children attaining b. The terminal tail is Theta(x^b (1+log(1/x))^d). Multiply by a geometric drought with alpha=alpha_S. At x=a^n u, a<=u<=1, sum over T=j. The j>n contribution is Theta(p^n) using R<=1 (up to one index); the j<=n contribution is, up to fixed positive factors,
 a^(nb) sum_(j=0)^n a^((alpha-b)j) (1+n-j)^d.
For alpha<b, the terminal endpoint j near n dominates and gives Theta(a^(n alpha)); for alpha>b, j near zero dominates and gives Theta(a^(n b)(1+n)^d); if equal, summing powers gives Theta(a^(n alpha)(1+n)^(d+1)). This is uniform in u in the compact phase interval. Equivalently the exponent is min(alpha_S,b) and the log power increases by one precisely when adding a minimizing S to a longest minimizing chain below it. When alpha_S< b there is only one minimizing set in S. When alpha_S>b all minimizing subsets are in proper children. This proves the stated subset-chain formula.

## Two complementary endpoints
For the actual fixed-core Hamilton limit Y=k! L_L L_R, left and right tapes are independent with laws color and bitwise complement. Calculate (beta_L,ell_L),(beta_R,ell_R) by the theorem separately. If beta_L<beta_R, the product has Theta(x^beta_L log(1/x)^(ell_L-1)); the opposite case is symmetric. This follows by conditioning on the larger-exponent factor, whose negative moment strictly above the smaller exponent is finite, and using Y<=k! L_L for the lower bound.

If the exponents tie, the product instead has
 P(Y<=x)=Theta(x^beta log(1/x)^(ell_L+ell_R-1)).
Here is an elementary justification requiring only the order estimates, not a continuous density. Partition the other factor into shells [M^(-j-1),M^(-j)] for a fixed sufficiently large integer M. Its shell probability is comparable to M^(-j beta)(1+j)^(ell_R-1): the lower tail bound at the upper endpoint minus the upper bound at the smaller endpoint is positive once M is sufficiently large, uniformly for sufficiently large j. On x=M^-n times a bounded phase factor, conditioning on these shells gives the power M^(-n beta) times a convolution of the sequences (1+j)^(ell_R-1) and (1+n-j)^(ell_L-1) for j=0..n, hence order (1+n)^(ell_L+ell_R-1). The two outer tails satisfy the same upper bound; lower bound may restrict to central j between n/4 and 3n/4. This proves the result even with oscillatory phase functions and atoms.

## Arbitrarily long exact chains already for independent biased bits
Choose any alpha>0 and independent coordinates with zero probabilities
 rho_j = ((r-j)/(r-j+1))^alpha, j=1,...,k.
For each prefix A_m={1,...,m}, p_(A_m)=((r-m)/r)^alpha, giving alpha_(A_m)=alpha. The rho_j strictly decrease, so every m-subset has product <= this prefix product, with equality only for the prefix. Thus beta_[k]=alpha and ell_[k]=k. The one-endpoint tail is exactly of order x^alpha log(1/x)^(k-1). A genuine arbitrary-order logarithmic chain, not merely the two-bit tie. At alpha=1, each complement zero probability is 1/(r-j+1)<=1/2. For k>=2 the complement minimum exponent is >1 (the full set has product 1/r!, less than a_[k]=1/r, and for any proper m-subset its largest possible product is 1/(m+1)! < (r-m)/r). Therefore the full two-endpoint Hamilton law in this example has Theta(x log(1/x)^(k-1)).

This theorem is about the fixed-core limiting distribution. No finite-size uniform shrinking-target theorem or exact integer coverage claim is made.

## Historical roots
- https://github.com/eliottcassidy2000/math/commit/5e7b84a7982e739a740982d7db07515920f1dbd7 : nested cap ladder and exact subset nesting.
- https://github.com/eliottcassidy2000/math/commit/f813c3277c882d1352490c9816f33ab10efa0c05 : critical gauge logarithmic powers; here the tie power is a precise chain length.
- https://github.com/eliottcassidy2000/math/commit/6f1656fdb57eb87c256c11255100123ec3524290 : signed negative-moment budget, reminding us that finite moments at the critical exponent and actual tail order differ.

The relation to the linked fair proof is exact: all alpha_A strictly decrease with cardinality in the unbiased independent case, so only the full set minimizes, ell=1, while equal left/right exponents add the one product logarithm.
