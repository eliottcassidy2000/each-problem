# Companion: d and 2d — joint run histogram, covariance and conditional mean

This answers the [named-difference histogram question](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) with direct run coefficients, rather than just a transfer matrix. Let S be uniform skew in an abelian odd-order group G, D_j=|S intersect (S+jd)|, ell=ord(d), t=|G|/ell, L=(ell-3)/2 and b=(t-1)/2.

## Two-state orbit factors

In the central coset, write h=(ell-1)/2 and the free half-word B_1,...,B_h. Set X_i=1[B_i=B_(i+1)] for i=1,...,L. These X_i are independent fair bits; B_1 is a separate fair bit. For ell>=5, the two central multiplicities are

 D1c=sum X_i,
 D2c=sum_(i<L)1[X_i=X_(i+1)]+1-X_L.

The last term is precisely the mirror crossing from h-1 to h+1=-h; the edges through 0 and the fixed antipodal edge contribute zero. For ell=3 both central counts are 0.

On a paired noncentral orbit, take one free cyclic ell-word and define X_i similarly with cyclic indices. The partner is its complemented reflection, so D1p is the count of equal adjacent bits, and D2p the count of equal bits at distance two. Thus D1p=sum X_i, D2p=sum_(i mod ell)1[X_i=X_(i+1)]. X is uniform on odd-weight ell-bit words; each has two original-word lifts.

With states i,j in {0,1}, put T_ij=z^j y^[i=j]. The paired unnormalized polynomial is tr(T(z,y)^ell)-tr(T(-z,y)^ell). The central factor for L>=1 is 2(1,z) T^(L-1) (y,1)^T, and for L=0 is 2. The product of the central factor and b equal paired factors is the full signed-set histogram. At z=y=1 its total is 2^((|G|-1)/2). This is a literal two-state transfer, independent of ell.

## Closed coefficients by runs (new)

For a central X-word of length L with k ones, r one-runs, and first bit epsilon, D2c=L-2r+epsilon. For k>0 the count with these data is
  binom(k-1,r-1) binom(L-k,r-epsilon).
Indeed partition the ones into r positive runs and the zeros among the intervening and endpoint gaps. For k=0 there is one word with D2c=L. Each X-word lifts to two half-words. For a paired X-cycle with odd weight k, 0<k<ell, the count with r one-runs is
  (ell/r) binom(k-1,r-1) binom(ell-k-1,r-1),
with D2p=ell-2r. Count by choosing a marked beginning of a one-run, then divide by r; k=ell has one X-word with D2p=ell. Again multiply by two for original lift. Multiply the orbit polynomials to get the exact global histogram.

These coefficients also give the conditional expectations within each orbit without a histogram:
  E[D2c|D1c=k]=L-2k(L-k)/L-k/L (L>=1);
  E[D2p|D1p=k]=ell-2k(ell-k)/(ell-1).
The first follows by the probability of a change between consecutive sites and the terminal bit; the second is the same finite-sampling computation on a circle. The global conditional law is convolution, not independent conditioning on a total.

## Covariance detects the central seam

For ell>=5, Cov(D1,D2)=-1/4, independently of n and the index t. In the central factor each equality of two consecutive independent bits has zero covariance with either involved bit; the only contribution is Cov(X_L,1-X_L)=-1/4. On each paired orbit, the odd-parity condition leaves every proper subset of X independent fair bits, and the covariance uses at most three coordinates, so every paired contribution is zero. If ell=3, 2d=-d and D2=D1 exactly; covariance is 3b/4, including zero for n=3. For n>3 and ell>=5 the correlation is -2/(n-3), using the earlier variance (n-3)/8. The negative sign and its single-boundary origin are not visible in either marginal histogram.

Replay: direct enumeration of all skew words and all nonzero named differences in cyclic groups of orders 3,5,7,9,11,15,21,25,27 (334,084 comparisons) verifies the covariance exactly, including non-generating d. The proof covers arbitrary odd abelian groups because the coset factor only uses ell and t.

Three archive lenses: [Seesaw LES deletion](https://github.com/eliottcassidy2000/math/commit/fc32f6e59994998aea3b0a342b17e882359c94d8) singles out a boundary rather than the bulk; [signed Vandermonde tournament sum](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499) similarly reads a sign cancellation by a local mark; [rank-two resonance decomposition](https://github.com/eliottcassidy2000/math/commit/d9ca55e117be3a9a470f8f2f7fd57a223b71812f) distinguishes pairwise decorrelation from a complete joint law. Euler's marked-component census for the [four-card criterion](https://github.com/eliottcassidy2000/each-problem/commit/f15490d2a8fd56dd1a117fa13ee0ea0307dda42f) likewise isolates a genuinely nonmultiplicative boundary contribution. No claim about general Erdős 142 or path homology.
