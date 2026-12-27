# Compact AP safe nodes: sharp arbitrary Fourier support threshold
2026-12-27.

Let runner speeds be V={1,...,n-1}, n>=2, safety threshold 1/n, and grid order D a multiple of n (in particular D=n*lcm(V)). Let B be the non-safe grid nodes, and let the weighted Gram act on any chosen distinct discrete Fourier modes modulo D with strictly positive weights on B and zero on safe nodes.

**Theorem.** Among *arbitrary* frequency banks (not necessarily consecutive), the smallest cardinality for which such a Gram can be singular is
d_min = (D/n) 2^omega(n),
where omega counts distinct prime divisors. For n=14 and D=5,045,040 this is 1,441,440, versus consecutive-mode first nullity at D-phi(14)+1=5,045,035. This sharp sparse threshold is still a finite-grid result; no continuous L2 null direction or general LRC proof follows.

Proof of safe set. If distances ||jt||>=1/n for every 1<=j<=n-1, the n circular points 0,t,...,(n-1)t are pairwise at distance>=1/n, because each difference is an allowed j. Their n successive gaps sum to 1 and each is at least 1/n, so the points are equally spaced and t=k/n with gcd(k,n)=1. Conversely every such time is safe. Thus the grid safe set is S={ (D/n)x : x in Z_n^× }.

A nonzero vector in the Gram kernel is equivalent to a nonzero discrete Fourier polynomial f whose time values vanish off S; its frequency support is a subset of the selected bank. Positive weights ensure this equivalence independently of their values. We must minimize the frequency support of nonzero f supported on S.

Let g(x)=f((D/n)x) on Z_n; then support(g) lies in units. The D-point Fourier transform of f is a scalar multiple of the n-point transform of g at each frequency reduced mod n:
hat f(k)=sum_{x mod n} g(x) exp(-2*pi*i*k*x/n)
(up to transform normalization). Every nonzero n-frequency repeats D/n times. Thus the minimum equals (D/n) times the minimum Fourier support on Z_n of a nonzero g vanishing at nonunits.

For CRT n=product p_i^{a_i}, the space of functions supported on units of Z_n is the tensor product of spaces supported on the units of each local Z_(p_i^a_i). Under the product Fourier transform it becomes the corresponding tensor product of local Fourier codes (CRT permutations/scalings of labels preserve support cardinality). Each local code has minimum Hamming support distance exactly 2: a single Fourier character has no time-domain zeros, so cannot be supported on units, while g_p(x)=1-exp(2*pi*i*x/p) vanishes exactly when p|x and has exactly two Fourier coefficients (frequencies 0 and p^(a_i-1)). The minimum distance of tensor-product linear codes is the product of minimum distances. For completeness, in the two-factor case view a codeword as a matrix with each row in the second code and each column in the first; choose a nonzero column, which has >=d1 nonzero rows, each of support >=d2. This gives >=d1*d2, attained by the outer product of minimum words. Induct over factors.

Therefore min |supp(hat g)|=2^omega(n), and the explicit extremizer g(x)=product_{p|n}(1-exp(2*pi*i*x/p)) does attain it: CRT ensures the 2^omega(n) frequency sums are all distinct. Extend g by zero outside the subgroup (D/n)Z_n to get the corresponding sparse exact detector on the D-grid.

For n prime, the formula is 2D/n; for a prime power it is likewise 2D/n. No contradiction with the consecutive-mode Vandermonde threshold, because the optimal frequency sets are widely spaced periodic copies, not consecutive. On the continuous circle a finite Fourier polynomial supported only on these isolated points is zero almost everywhere; the finite grid's nullspace does not give continuous detection.