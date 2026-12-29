# S341 transfer: exact information loss of the five geometric scan families

Source: [Opus S341](https://github.com/eliottcassidy2000/math/commit/3221f57f172263f1cc26a0e22a69fd31d9839254), which scans raster, transpose, diagonal, antidiagonal and centered square rings. The actual scans retain every pixel and are reversible. We ask the different, mathematically exact question: if each scan line is replaced by just its sum, what information survives jointly? This is a discrete tomography calculation, not a compression-ratio claim.

## Four straight directional sums, over every field and over Z

Represent an n×n array by F(X,Y)=Σ f_ij X^i Y^j, 0≤i,j<n. Zero sums on all rows and columns mean F(X,1)=F(1,Y)=0. Zero diagonal and antidiagonal sums mean F(T,T)=F(T,T^(-1))=0 (the latter in Laurent polynomials). The four kernels are principal, respectively Y−1, X−1, X−Y, XY−1. For the Laurent substitution the quotient by XY−1 is exactly the Laurent polynomial ring. These are pairwise nonassociate prime factors over every field, including characteristic two, and over Z.

Thus the joint kernel is exactly F=GQ, G=(X−1)(Y−1)(XY−1)(X−Y), with deg_X Q,deg_Y Q≤n−4. Conversely all such products vanish on the four line families. Degrees add in each coordinate, so for n≥3 the kernel is free of rank (n−3)^2, with the translates of G as an integral basis. The observable rank is 6n−9. Over Z all nonzero Smith factors are 1: any other factor would drop rank in a residue characteristic, contradicting the same formula over every field.

## Fifth observer: centered concentric square rings

Let n=2m+1≥5, center (m,m), and S_r(F) sum the pixels on the centered closed square of Chebyshev radius r, 0≤r≤m. The ring sums are equivalent to S by an integral unit triangular change.

**Theorem.** Restricted to the four-line kernel, the S-image over Z is exactly
{s∈Z^(m+1): s_m=s_(m−1)=0, Σ_(r=0)^m s_r=0}.
Its rank is m−2, also over every field. Thus the five-family kernel has dimension (n−3)^2−(m−2); all nonzero Smith factors of the five-family observer are 1.

**Proof.** Write H=(XY−1)(X−Y)Q=(X²Y−XY²−X+Y)Q. Since F=(X−1)(Y−1)H, summation on the square telescopes. With R=m+r and L=m−r,
S_r=H_[R,R]−H_[L−1,R]−H_[R,L−1]+H_[L−1,L−1],
where H_[i,j] is the coefficient, extended by zero. The support lies in [0,2m−1]^2, with all four extreme corners zero (each translate of the four-term polynomial also has zero corner coefficients). Hence S_m=S_(m−1)=0.

Summing the displayed identity over r≥0 visits the sites on the diagonal x=y once positively and on x+y=2m−1 once negatively (out-of-array coefficients are zero). Both sums vanish because H retains both diagonal factors. This gives the claimed three equations.

For 0≤r≤m−3 choose Q=X^(m+r)Y^(m+r−1). The +Y and −XY² terms lie respectively at (m+r,m+r) and (m+r+1,m+r+1); the other two terms lie off the two relevant diagonals. Thus S=e_r−e_(r+1), precisely. These adjacent unit differences span the entire asserted primitive lattice over Z and any field. This also proves the dimension and Smith assertions. ∎

At n=5, rings add no information at all to the four directions. At n=7 they add one rank despite having four nested squares. At n=101 the residual rank is 98²−48=9556. The result is a precise separation of five full scan orders (lossless) versus their aggregate statistics (large kernel).

The generator has the explicit 4×4 coefficient array
```
0  1 -1  0
-1 0  0  1
1  0  0 -1
0 -1  1  0
```
Its positive and negative supports give different four-dot binary images with the same four line sums. Placing it along the main diagonal of a square retains antisymmetry under transposition, so the two images also have identical centered radial statistics for **any** radius function invariant under that transposition, including Euclidean circle counts, taxicab diamonds and Chebyshev square rings. It is not a counterexample to any circle-discrepancy estimate.

Replay: all 1,176 adjacent-difference witnesses for 2≤m≤50 passed exact integer summation. Independent symbolic review confirmed primitivity and the all-characteristic proof. The four-direction observation is classical polynomial tomography; the particular fifth-observer rank is the new calculation here.

## Benchmark audit

The final S341 printed table has 30 rows, PNG sum435039, v2 sum347566, v3 sum345922, so the reported aggregate ratios 1.252/1.258 are rounded correctly. V3 has 13 improvements, two losses, 15 ties against v2, saving1644 bytes. The claim 30/30 wins is a finite benchmark, with duplicate reported photo rows and synthetic data; the five scan directions are not exhaustive of all possible image structures. Ring prediction uses only already completed rings, not all eight adjacent pixels. The archived encoder's zlib screening keeps the top three candidates before lzma; therefore its chosen result need not minimize lzma length over all possible candidates.

## Cross-links

The hidden reset in the spherical seam problem reflects a rank obstruction to aggregate data; the earlier binary Ferrers cut deck required named comparisons rather than line summaries; the [coherent A² recovery](https://github.com/eliottcassidy2000/each-problem/commit/5452f3c8638e6ff38e36cbfed829dbc4aa80f77e) distinguishes a full labeled matrix from sorted marginals. The [translated disk variance](https://github.com/eliottcassidy2000/each-problem/commit/9f4ccd4325e4d0d01e7591360167ee29d6c9b1b5) likewise keeps geometric positions rather than merely concentric counts. In tournament tiling language, the 4×4 signed switching component is an explicit invisible local tile, and square rings see only the stated adjacent-difference directions.
