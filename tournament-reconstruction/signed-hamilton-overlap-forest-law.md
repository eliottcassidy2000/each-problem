# Transfer 740–742: exact signed overlaps of two Hamilton orders

This transfers [S105](https://github.com/eliottcassidy2000/math/commit/9a119de1ec02ca9c3b9d7a406aa572ad8ccad357), [S106](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) and [S107](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490). The conflict-free second moment is valid, but the archived approximate conflict fraction should not be used as an asymptotic constant. Also, the single-cycle formula for H is valid through order five, not after: the ordinal sum of two directed triangles has H=9, while \(1+2(c_3+c_5)=5\). The missing term is the weight-four pair of disjoint odd cycles. The S107 concentration suggestion is a finite-data lead; converse does indeed pair the score classes with exactly the same H histogram.

Fix one labeled Hamilton order and independently choose a uniform random second order on the same n sites, before sampling a tournament. Let A count same-direction common edges and B opposite-direction common edges. The exact joint generating function is a run polynomial:
\[
 \mathbb E[x^A y^B]
 =1+\sum_{\substack{\ell_1,\ldots,\ell_r\ge1,\ r\ge1\\ L=\sum_i\ell_i\le n-1}}
   \frac{\binom{n-L}{r}}{(n)_L}
   \prod_{i=1}^r\big((x-1)^{\ell_i}+(y-1)^{\ell_i}\big).
\]
Here the \(\ell_i\) are ordered run lengths along the first path, and impossible placements contribute zero. To prove it, expand the factor for each first-path edge into 1 plus its forward or backward indicator times the corresponding variable minus 1. A selected consecutive run can only be realized in one orientation as a whole, since mixed directions would demand two successors or predecessors at an interior vertex. Contract its edges; each fixed set of directions has probability \(1/(n)_L\). The run placements contribute \(\binom{n-L}{r}\) after accounting for the mandatory separating edge.

In the one-sided marginal, a selected set of L edges has a unique prescribed orientation on each run. Thus
\[
 \mathbb E[y^B]=\sum_{L=0}^{n-1}(1-L/n)(y-1)^L/L!.
\]
In particular the exact fraction of conflict-free pairs is the alternating exponential truncation plus \(1/n\) times the previous truncation:
\[
 \Pr(B=0)=\sum_{L=0}^{n-1}\frac{(-1)^L}{L!}
         +\frac1n\sum_{L=0}^{n-2}\frac{(-1)^L}{L!}
 =e^{-1}(1+1/n)+O(1/n!).
\]
The S106 moment is precisely \(\mathbb E[H^2]/(\mathbb E H)^2=\mathbb E[2^A1_{B=0}]\), the joint evaluation at (2,0); it is not the unweighted conflict fraction. The even-run cancellation at that evaluation recovers the peer's [Hamilton Walsh correction](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

For distinct edge positions, an opposite/same pair is possible exactly when they are nonadjacent. Thus \(\mathbb E[AB]=(n-2)(n-3)/(n(n-1))\) for n≥3, while each mean is \((n-1)/n\). The covariance is \((-2n^2+3n+1)/(n^2(n-1))\). This is a named local reason why a product approximation misses the first correction. No new conditional variance asymptotic for Hamilton counts is asserted here.
