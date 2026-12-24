# Math transfer 428–430: simultaneous coarse and residue tests by a mixed-norm Fourier bank

Archive inputs: [S116, clock equality versus a near equality](https://github.com/eliottcassidy2000/math/commit/840da2fead4b88b7d8411973cf8a0bbf4869652c), [S116j, distinct coordinates for the same input](https://github.com/eliottcassidy2000/math/commit/015a11d7243863eb482628c21c15136a00dc56c6), and [S116j2, product versus component bookkeeping](https://github.com/eliottcassidy2000/math/commit/470875b38f2e062f6637823cde5831ed358dbbd4). The useful analogies are exact alignment, retaining two coordinates of one input, and paying once for their joint register. No numerical conjecture from the three sessions is used.

The [single-rectangle transfer](https://github.com/eliottcassidy2000/each-problem/commit/ff9162b6576d7108624bb07b2c8daebb2d742771) pays an L1 norm for each coarse rectangle. A rectangular grid has an exact mixed-norm improvement for the entire joint distribution. This applies to any pair of laws with a uniform characteristic-function discrepancy, not just to the Collatz finite comparison. In that comparison the [suffix splice](https://github.com/eliottcassidy2000/math/commit/62eb68dac2ebc6043bda51943cadca6e17347769) is quantitatively stronger in its modulus range; the point here is a proof using only the characteristic read, with no conditional dynamics.

## Simultaneous grid estimate

Set N=J b with b=M K. For each coordinate x in Z/N use quotient j=floor(x/b) and residue r=x mod M. For every bounded complex test A(j,r) of the three-vector of quotients and residues, with |A|≤1, extend it to F(x)=A(j,r) on (Z/N)^3. With normalized Fourier coefficients,

    sum_k |Fhat(k)| ≤ C (JM)^(3/2) (1+log K)^3.

In particular the cost is proportional to the square root of the number of joint cells, apart from logs. It is not the sum of separate absolute costs over the J³ boxes.

Write x=bj+r+Mt coordinatewise, 0≤t<K. For k=beta+J(a+K u), with beta mod J, a mod K, u mod M, summing t gives a product of normalized Dirichlet factors D_K((a_i+beta_i/J)/K)/K (using D_K with frequency measured in cycles). The j transform is U_beta(r)=E_j A(j,r)e^(−2πi beta·j/J). What remains is a normalized r-transform with additional unimodular offset e^(−2πi (a+beta/J)·r/b). Sum its absolute value over u using Parseval and Cauchy–Schwarz: the cost is at most M^(3/2)(E_r|U_beta(r)|²)^(1/2), independent of a. For each beta, the sum over a of the absolute product Dirichlet factor is O((1+log K)^3); in one dimension use the bound min(1,1/(K|sin πt|)) on the equally spaced shifted grid. Then sum beta by Cauchy–Schwarz and apply Parseval to U: this costs at most J^(3/2)||A||_2. This proves the claim without any independence assumption about A's two marks.

## Consequence for finite shortcut counts

Take the comparison C=(J_l(X),J_l(Y),J_l(X+Y)) and independent binomials B as in the [uniform all-angle bound](https://github.com/eliottcassidy2000/each-problem/commit/4fe419d759d1ec1f2c1636f58a1e44e576f070f9). On a centered window of width N per coordinate, the joint coarse/residue TV is bounded by

    C l^(−1/4)(JM)^(3/2)(1+log(b/M))³ + C M/sqrt(l) + binomial tail error.

Indeed wrap modulo N on a centered interval, translating the residue names by the deterministic shift if needed. The exact binomial marginals of both input laws bound the probability that the wrapping alters the true window read. For the wrapped laws test every A at once using the grid estimate. For the independent comparison, in each coordinate each full coarse interval is an integer number of complete periods mod M. The per-block error is bounded by M times the variation of the binomial pmf on that block. Summing over *all* complete blocks in the window costs O(M/sqrt(l)) by unimodality. Product telescoping handles three coordinates; truncation at the outside of the window costs only its tail probability. This compares to the binomial coarse law times uniform residues across every coarse cell, not only each fixed rectangle.

For example choose N a large multiple of sqrt(l) and then let that multiple grow slowly. One can let the number of coarse cells per coordinate and the residue modulus both grow, provided JM=o(l^(1/6)/(log l)^2). This is a joint total variation estimate for the two finite registers, not a full local limit theorem, not a rare-cell relative bound, and not an assertion about positive integer orbit independence.
