# Exact integral Smith and raw-digit price of the marked spine-cycle observer

Source [S270 common marked carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/carrier/PROOF.md) gives B(k,m)=sum_j c_j x_j^m with d=ceil(k/2) distinct bases x_j=2^t0 4^j, j=0,...,d-1, t0=1 for odd k and 2 for even k. c_j aggregates the actual weighted odd Burnside sectors by number of cycles. Here derive the exact integer loss of reading them at m=0,...,d-1.

Let V_(m,j)=x_j^m. Its Smith factors are exactly
```
D_i=2^(t0 i+i(i-1)) prod_(h=1)^i (4^h-1), i=0,...,d-1.
```
Proof: perform the unimodular monic row-basis change from x^i to p_i(x)=prod_(j<i)(x-x_j). The evaluated matrix vanishes for j<i, while p_i(x_i)=D_i. For j>=i,
```
p_i(x_j)/D_i = prod_(r=0)^(i-1) (4^(j-r)-1)/(4^(i-r)-1)
             = Gaussian binomial [j choose i]_4.
```
This is an integer (e.g. count i-dimensional subspaces of F4^j by ordered bases). Thus transformed evaluation equals diag(D_i) times an upper unit triangular integer matrix, invertible integrally. D_i divides D_(i+1), so this is exactly Smith normal form. No numerical rank or factorization required.

**Raw named digit cost.** V inverse has row j given by coefficients of the Lagrange polynomial
`ell_j(x)=prod_(i!=j)(x-x_i)/prod_(i!=j)(x_j-x_i)`.
For a raw observation m define its denominator depth delta_m=max_j max(0,-v2([x^m]ell_j)). The denominator's valuation is
`(d-1)t0+j(2d-3-j)`.
Its coefficient numerator is, up to sign, an elementary symmetric sum of r=d-1-m nodes other than j. The unique lowest-valuation product uses the r smallest available indices (strictly increasing node valuations), so no cancellation and its valuation is the sum of these r node valuations. This is always >=r t0+r(r-1). At j=d-1 the lower bound holds and the denominator has maximum valuation. Hence
```
delta_m=m t0+m(2d-3-m).
```
For m=0 this is 0 (no raw dyadic denominator), and for m=d-1 it matches the largest Smith depth. In contrast the virtual Smith depth of coordinate i is t0 i+i(i-1). Thus, for unrestricted integral sector vectors, the total extra raw dyadic precision above dR digits required for recovery mod2^R is
```
sum_m delta_m = t0 d(d-1)/2 + 2d(d-1)(d-2)/3;
sum_i v2(D_i) = t0 d(d-1)/2 + d(d-1)(d-2)/3.
```
The second is the extra precision with directly supplied Smith-coordinate reads. The first refers to independent uncertainty in every named observation, with no prior physical restrictions; each column's worst denominator requires that many guard digits to make its individual error invisible mod2^R. These costs need not be optimal on the much smaller realizable Burnside inventory. In the actual source c_j are rational, but k! clears all centralizer denominators; apply the integral statements to k! c and k! B, or retain this known scaling explicitly.

At d=4,t0=2, Smith dyadic depths are 0,2,6,12; raw depths 0,6,10,12. Total defects 20 versus28. Odd factors are also retained by the explicit D_i, e.g. D1=12, D2=2880, D3=11612160 in this case (D3/D2=4032). The formula is an exact finite arithmetic telescope for the source's actual exponential bases, not a new unrestricted recurrence in core size.

Three roots: S270 cycle-count spectrum, S266 radix unipotent observer vs its named raw reads, and S257 matching inverse denominators. Shannon's named Smith budget and Kaczynski's seven-state integral response illustrate the same difference between a virtual unimodular basis and literal measurement columns. Here Gaussian binomial coefficients furnish the complete unimodular factorization. No claim to compute all higher bits of A000568 from these linear observations without the initial core inventory.
