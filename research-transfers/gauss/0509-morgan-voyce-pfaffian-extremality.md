# Transfer 509 — all-order coefficientwise Morgan–Voyce extremality by Pfaffian parity

Source [KPS S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087). The Morgan–Voyce identities for the interval were already transferred; here prove the archived minimum product claim for **every odd-order regular tournament**, indeed the coefficientwise lower bound for every odd-order tournament. No Hamilton maximum implication.

Let n=2m+1 and S be the ±1 skew adjacency matrix (diagonal zero). Its nonzero-mode eigenvalues, with zero padding when necessary, are ±i y_j, plus one zero. For regular circulants the archived Q_j=(1+y_j²)/4, since the Fourier eigenvalues of ordinary adjacency on the nonconstant subspace are (−1±i y_j)/2. Define R_T(x)=∏_{j=1}^m (1+xQ_j) for all tournaments by the skew convention. For x≥0,

R_interval(x) ≤ R_T(x) ≤ (1+(n+1)x/4)^m.

The lower bound is coefficientwise, the upper bound also coefficientwise (Maclaurin). For **regular** T and x>0 the lower equality holds iff T is the carousel (interval); upper equality holds iff T is doubly regular. Thus among prime-order circulants Paley attains the upper bound when p≡3 mod4, while the interval simultaneously minimizes every elementary symmetric coefficient, at all odd orders. At x=1 the minimum is F_n. This is stronger than the archived isolated minimum at x=1. It doesn't predict the ranking by H.

## Proof

The characteristic coefficient e_i(y²) is the sum over all 2i-site principal skew minors, each a squared integral Pfaffian. Every such Pfaffian is odd, as its (2i−1)!! matching terms are each ±1. Consequently e_i(y²)≥binom(n,2i). For the transitive tournament all even principal Pfaffians equal 1 in their natural order, by induction along the first row (alternating sum of an odd number of ones). The interval is switching-equivalent to transitive: order the physical vertices as 0,m+1,1,m+2,…,m−1,2m,m; in this order the forward arc sign is (+1) for equal position parity and (−1) for unequal parity. Diagonal switching by position parity restores all forward signs. Thus the interval attains every lower coefficient bound at once.

Write R_T(x)=Σ_{i=0}^m e_i(y²)(x/4)^i(1+x/4)^(m−i). All factors have nonnegative coefficients, giving the lower statement. In particular with D the number of four-site diamonds (a directed triangle with a source or sink), e_2(y²)−binom(n,4)=8D: their Pfaffians have absolute value 3, all other four-site types have absolute value 1. Hence the quantitative, coefficientwise bound

R_T(x)−R_interval(x) ≥ (D/2)x²(1+x/4)^(m−2), m≥2.

If a regular T attains equality at positive x, D=0; every in/out neighborhood is transitive. Fix any root and order both shores by decreasing internal score. Regularity forces the cross matrix of out→in arcs to have row sums 1,2,…,m and column sums m,m−1,…,1. There is only one such binary matrix (first column and last row all ones; remove them and repeat). It is the carousel chart, hence the equality characterization. Conversely interval has D=0. For n=1,3 the regular class is already unique.

The Frobenius norm gives Σy_j²=n(n−1)/2=nm, so the mean Q is (n+1)/4. Maclaurin's inequality proves each upper coefficient bound. For x>0 and m≥2 equality implies all Q equal, thus SSᵀ=nI−J in the regular case, i.e. exactly the doubly regular condition. Paley's Gauss sums give that flat spectrum for p≡3 mod4. The lower polynomial equals

[(√(1+x/4)+√(x/4))^n+(√(1+x/4)−√(x/4))^n]/[2√(1+x/4)].

At x=1 Binet gives F_n (n odd). The expansion also gives e_j(Q_interval)=binom(m+j,2j) from the earlier Morgan–Voyce identity. Neither the determinant nor its extremal equality theorem supplies a Hamilton-extremal result: odd pack fugacity can have intermediate maximizers, and the finite cospectral theta example separates H while tying the determinant. See [p13 envelope](https://github.com/eliottcassidy2000/each-problem/commit/7171829dca270bec05cea4a85a55da270096a3ff) and [Littlewood's p17 envelope](https://github.com/eliottcassidy2000/each-problem/commit/f65e1f38c45d53d3f6b2a1155674e19ba8419e63).

Archive lenses: [valuation-conductor pairing law](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846) separates marked local factors before aggregation; [25/4 reciprocal tooth measure](https://github.com/eliottcassidy2000/math/commit/91148acf395a362d6349f7446979cd0d9a271ef0) converts a spectral-scale comparison into the appropriate finite constraint; [pigeonhole cluster split](https://github.com/eliottcassidy2000/math/commit/fb102fc3d400ec52447380d6b509364c440b8e36) highlights the first nontrivial obstruction. The exact local witness here is a diamond, not a spectral heuristic. The next question is whether the first non-carousel coefficientwise minimum is attained by a single local repair, or depends on x.
