# A short explicit squarefree sampling matrix and its determinant

Continue the [free-phase inverse theorem](https://github.com/eliottcassidy2000/each-problem/commit/3599175a40c9f966d0d6b5c8cc0a64657117d41e). B is the largest allowed denominator, D the sorted list of all squarefree integers through B, including 1, and R its size. When R≥2 write a<b for its last two entries. Take the following **same R phases at every order**, without searching for pivots or constructing the large joint period:

    N = −1, 0, and all d in D except a,b.

The inputs are residues of coefficient functions, not a substitution of a negative index into the original probability. One may shift the whole list by any sufficiently large multiple of the period. Use only −1 for B=1.

For d>1 let

    G_d(N) = Σ_{0≤i,j<d} [gcd(N−i−j,d)=1] (i+j)².

**Determinant.** On these phases the columns 1 and G_d for d∈D, d>1 have absolute determinant

    (b−a)/(2ab) · ∏_{d∈D, d>1} 2d².

Thus they have full rank on a subset of just B consecutive integers. R is optimal for this whole R-dimensional function space. It need not be minimal for recovering a particular weight vector from multiple orders simultaneously.

## The discrete curvature calculation

Put x=N+1. The quadratic sum over pairs with i+j≡r (mod d), 0≤r<d, is

    (r+1)r²+(d−1−r)(r+d)² = d[−r²+(d−2)r+d(d−1)].

On shifting its argument to x=r+1, this cyclic quadratic is even. Its centered second difference is −2d away from x=0 and −2d+2d² at zero. Convolving with the even unit mask shows g_d(x)=G_d(x−1) is even and

    Δ²g_d(x) = 2d² ([gcd(x,d)=1] − φ(d)/d),
    Δ²g(x) := g(x+1)−2g(x)+g(x−1).

By inclusion-exclusion the bracket is Σ_{e|d,e>1} μ(e)([e|x]−1/e). This change of basis on nonconstant columns is triangular with diagonal ±1 because all d here are squarefree.

For an arbitrary linear combination g of our shifted columns denote its second difference by H(x)=Σ_{e∈D,e>1} y_e([e|x]−1/e). The transition from nonconstant coefficients to y contributes the product of 2d² in the formula. Keep g(0), then replace g(1) by g(1)−g(0)=H(0)/2. For the remaining rows, at each d in increasing order the observed g(d+1) determines H(d) with diagonal one: the missing earlier readings are already known. Indeed, if j<d is nonsquarefree then H(j)=H(rad(j)), and one integrates the second differences successively from g(0),g(1). This is a determinant-one row operation.

For R≥3 double the H(0)/2 row and subtract H(1) from H(0) and each H(d) for d>1. The latter differences are the triangular divisor sums Σ_{e|d,e>1} y_e, determining all but y_a,y_b. The last two rows are H(0)−H(1)=Σ y_e and H(1)=−Σ y_e/e. The remaining determinant is (b−a)/(ab) in absolute value. Restoring the half factor proves the claim. For R=2 the only curvature row has coefficient (1−1/b)/2 as required.

## Consequence for the full coefficient sequence

For clarity, the earlier generating-function proof implies the identical sampling matrix works successively at all orders. At a primitive nonconstant frequency with root z of squarefree order e, multiplying the Fourier exponential generating series by (1−z exp(t))² gives

    μ(e)/φ(e) · Σ_{e|b} w_b/b · φ(b) · (1−exp(bt))².

At order k≥2 the terms of lower order on the left have already been reconstructed. At each conductor the new residual is a scalar multiple of 1/(1−z)² with the scalar independent of the primitive numerator. To handle the known lower terms, subtract **their predicted contribution to order k** first (equivalently expand the reciprocal of the multiplier against the known numerator through order k−1, taking numerator coefficient k zero). The remaining function belongs to the span above: G_d has this same shape on every nontrivial conductor dividing d and zero elsewhere, with nonzero leading entry at conductor d, giving a triangular basis. A constant accounts for the mean. At orders zero and one only the mean is present. Hence the same explicit phases retain the exact all-order nullity formula. Evaluating the original columns at these phases instead of working in Fourier coordinates also permits ordinary rational row elimination.

Checks: exact integer second differences and reflection at 4,575 sampled positions for B=1,…,120 with a test weight vector; independent fraction-free determinants for B=1,…,90 equal the displayed product. At B=6 the phases are −1,0,1,2,3 (D=1,2,3,5,6). At B=90 the 56-by-56 determinant has 182 decimal digits. These concern the coefficient array, not samples of the free-phase probability at fixed finite N.
