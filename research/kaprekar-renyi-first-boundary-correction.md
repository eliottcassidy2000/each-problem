# The first growing-base entropy correction comes from the central zero gap

This refines the [paired-spacings fiber law](https://github.com/eliottcassidy2000/each-problem/commit/c079af5b99248c07873d4a60a73d3e77315305da). Fix Kaprekar width n≥2 and put h=floor(n/2), r=ceil(n/2). For uniform base-B digit words let H_alpha be the entropy in bits of one Kaprekar image. For each fixed alpha>0, alpha≠1, its previously computed leading term and constant have a new correction:
```
H_alpha = h log2 B + C_alpha + D_alpha/B + o(B^-1),
C_alpha = log2[(n!)^alpha Gamma(alpha+1)^r / Gamma(r alpha+h+1)]/(1-alpha),
D_alpha = 0                                              (n odd)
D_alpha = (2^(-alpha)-1/2)(r alpha+h)/[(1-alpha) ln 2]      (n even).
```
At Shannon order the correction is h/B bits for even width and zero at odd width. At order 0 the same expansion need not apply: faces with vanishing continuum density contribute to the image support. No statement is made about repeated iteration after a zero gap.

## Why only one facet survives

Use paired integer spacings z_i from the fiber law, but write a_0=B-c_1=z_0+1 and a_i=z_i for 1≤i≤h. Thus sum a_i=B and a_0≥1. Let g_B=B^h Pr(image) on this simplex grid. Put J={0,…,h} for odd n (all spacings paired) and J={0,…,h−1} for even n (central spacing unpaired). The leading continuum density is f=n! product_(i in J)(a_i/B).

Where every spacing is positive, treat each internal paired coordinate a as two positive subspacings in a−1 ways, or one zero subspacing in two ways. A *single* internal zero divides the weight n! by 2, so the three possibilities have total multiplicity (a−1)+1/2+1/2=a. If several pairs have a zero, their weights may interact through adjacent equal-digit runs. The error is supported on masks choosing zero in two or more distinct pairs. In absolute value it is
`|g_B-f| ≤ C f sum_(1≤i<j, i,j in J) (a_i a_j)^(-1)`.
The true scaled weight and f are comparable there: every sorted digit multiset has at least one permutation, and the total number of choices in each positive paired coordinate is a_i+1, with the outer factor exactly a_0. This also covers widths where the displayed sum is empty.

For any fixed real alpha>0, the normalized lattice contribution of this interior error to the alpha moment is O(B^-2). Indeed each charged pair gives two exponents alpha−1>−1, and all other paired powers are alpha; the normalized simplex sums are uniformly bounded by the corresponding elementary power-sum bounds. The estimates work locally uniformly for complex alpha with positive real part, by comparability and the power derivative. If a paired coordinate vanishes, then g_B=O(1/B) on O(B^(h−1)) cells; the moment contribution is O(B^(-1-Re alpha)). Thus zero paired spacings make no first-order term at positive orders.

At even width, on a_h=0 with all paired coordinates positive, the central coincident digits impose one division by 2. Other zero choices among internal pairs give only lower-order terms on the open facet. Consequently the scaled density converges there to f/2, with a uniform bound. Its total alpha-moment term is B^-1 times the facet integral of (f/2)^alpha plus o(B^-1), in the natural lattice measure. By contrast, the interior quadrature omits half the f^alpha facet weight at that boundary.

## Quadrature with possibly noninteger orders

For alpha>0 write P_j(s)=sum_(a_1+…+a_j=s, a_i≥1) product a_i^alpha. Then
`P_j(s)=Gamma(alpha+1)^j/Gamma(j(alpha+1))*s^(j(alpha+1)-1)+o(s^(j(alpha+1)-2))`.
The j=1 formula is exact. The induction convolves with a^alpha. The main term is the beta Riemann sum; its first boundary term is zero because both endpoint powers have positive exponents. In detail, the trapezoid error of any absolutely continuous function with integrable derivative is o(1/s): integrate the derivative against the rescaled mean-zero sawtooth and approximate the derivative by step functions in L^1. The previous remainder sums to little-oh at the required order because j(alpha+1)-2>−1; finitely many small s−a contribute O(s^alpha), strictly lower. These estimates are locally uniform in a small complex disk about any positive alpha (dominated derivative estimates for the beta weights and the same power bounds).

The odd-width moment uses a single slice P_r(B), so there is no first-order term. The even-width open interior sums P_r(s) for s<B (the central coordinate equals B−s). Summing the power expansion gives its integral minus half the terminal face weight, with error o(B^-1) after normalization. The terminal face/main integral ratio is r alpha+h, by the beta integral or the ratio of the two consecutive powers of B. Adding the actual boundary contribution gives the relative correction
`B^-1 (2^(-alpha)-1/2)(r alpha+h)`.
Taking logs proves the stated Rényi law; local uniformity in the complex disk about alpha=1 permits differentiation by Cauchy's formula for Shannon. At alpha=1 the relative coefficient vanishes and its negative derivative divided by ln 2 is (r+h)/2=h at even width. The result prices the exact boundary for a one-step law, not a renewal bound after the first hit.
