# Extension-mean profile as binomial moments of the odd-cycle defect deck

Transfer KPS S21, [THM-5126(C) extension-mean law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md#c-the-extension-mean-law). We give the exact binomial moment representation, an inverse, and strict monotonic decay of the normalized extension mean for every fixed nontransitive core. This is distributional, not a deterministic Hamilton-count construction.

Let E_k(T) be the expected Hamilton-path count in the uniform k-new-vertex extension of the fixed n-vertex T. The source proves
    E_k(T)=k! 2^(1-k) sum_j binom(k+1,j) 2^(-j) P_j(T),
where P_j is the count of ordered disjoint nonempty path covers. This formula also holds at k=0 (only j=1 survives). Let w_d count vertex-disjoint odd-cycle packings, weighted by 2^(#cycles), with defect d=sum_C(|C|-1). The empty packing has d=0 and weight 1. All nonzero d are positive even, and n-d>=1 for any packing on a nonempty board.

## 1. Exact identification of the cover polynomial

An ordered partition of the n vertices into j nonempty blocks contributes the product of their Hamilton counts to P_j. Expand each factor by the inherited odd-cycle formula (Grinberg–Stanley). Holding a global named odd-cycle packing fixed, its cycles must each stay within one block, and each leftover vertex is a singleton. Thus one partitions n-d distinct objects into j ordered nonempty blocks. There are j! S(n-d,j) such assignments, with S the Stirling numbers of the second kind. Hence
    P_j(T)=sum_d w_d j! S(n-d,j).
Every packing+partition is counted once; there is no path-to-packing bijection assertion.

Let Z_k~Bin(k+1,1/2). E[(Z_k)_j]=(k+1)_j 2^(-j), and Y^m=sum_j S(m,j)(Y)_j. Substitution into the source law gives
    E_k(T)=k! 2^(1-k) E[sum_d w_d Z_k^(n-d)].
For transitive T the only packing is empty, so E_k(TT_n)=k! 2^(1-k) E Z_k^n. Therefore the exact normalized ratio is
    R_k(T)=E_k(T)/E_k(TT_n)
          =1+sum_(d>0) w_d E Z_k^(n-d)/E Z_k^n.

## 2. Strict monotone decay, full inverse, triangle rate

Tilt the distribution of Z_k by z^n, on z>=1. Then E Z_k^(n-d)/E Z_k^n is the expectation of z^(-d) under this tilted law. As k increases by one, the ratio of the unweighted binomial mass functions on their old common support is (k+2)/(2(k+2-z)), strictly increasing in z; the same remains true after tilting and normalizing, and one new upper support point appears with positive mass. Thus the tilted distribution strictly shifts upward in the monotone likelihood ratio order (equivalently the normalized ratio crosses 1 at most once). For every d>0 the expectation of the strictly decreasing z^-d strictly falls. A nontransitive tournament has a cyclic triangle, hence w_2>0, so R_k(T) is strictly decreasing for all k>=0. For a transitive core R_k=1 identically.

As k->infty with n fixed, E Z_k^m = (k/2)^m(1+O_m(1/k)) for m>=1, by falling-factorial expansion. Thus
    R_k(T)=1+4 w_2/k²+O_T(k^-3)=1+8 c_3(T)/k²+O_T(k^-3),
where c_3 is the number of directed cyclic triples; defect 2 means exactly one triangle, weight 2. In particular the normalized mean strictly decreases from H(T) at k=0 to 1. It does not decrease absolutely, because the transitive baseline grows.

The complete mean profile is exactly the weighted defect deck. Indeed the first n means k=0,...,n-1, after scaling by 2^(k-1)/k!, form a lower triangular system for P_1,...,P_n with nonzero coefficient 2^(-k-1) of P_(k+1). Recover P_j successively. A second triangular inversion on P_j=j! sum_d w_d S(n-d,j), starting j=n and going down, recovers every w_d. Since the forward formulas hold, two same-order cores have identical mean profiles iff their weighted defect decks coincide. This need not recover the full named packing polynomial or unweighted packing-size histogram.

## Archive bridges
- [Extension-mean law](https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806), initially a path-cut identity.
- [Finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), grouping disjoint objects before taking scalar counts.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), exact triangular inversion rather than a numerical fit.
- [Hardy's tanh bridge](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8) found that scalar weighted path data recover precisely a cycle-defect histogram. The result here gives the same deck from actual random extension means, and a strict order law for their normalized ratio. No new Chan-Pak value follows.
