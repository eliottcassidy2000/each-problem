# The conditional Moore-57 critical group is determined by the five-adic seam rank

Assume a degree-57 diameter-two Moore graph exists. Let \(A\) be its adjacency matrix, \(L=57I-A\), \(n=3250\), and
\[
 W_5=\{x\in\mathbb F_5^n:\mathbf1^T x=0\},\qquad
 r=\operatorname{rank}\big((A-7I)|_{W_5}\big).
\]
Then its critical group (the cokernel of any grounded Laplacian) has primary decomposition
\[
 (\mathbb Z/2)^{1728}\ \oplus\
 (\mathbb Z/5)^{1520-r}\ \oplus\
 (\mathbb Z/25)^{1729-r}\ \oplus\
 (\mathbb Z/125)^{r-1}\ \oplus\
 (\mathbb Z/13)^{1519}.
\]
In contrast to the adjacency shifts, whose nonzero Smith factors divide 15, the Laplacian retains the higher 5-power factors. In particular a factor of order 125 occurs, as the final named contrast proves.

## Grounded inverse as a named integral operator

The Moore identity gives \(A^2=56I-A+J\). Put \(B=58I+A=115I-L\); then \(LB=3250 I-J\). Delete a named vertex \(v_*\) to form the reduced matrix \(\bar L\), and on the full vertex set put \(P=(e_i-e_{v_*})_{i\ne v_*}\). The columns of \(P\) form an integral basis of the zero-sum lattice, while classes of the \(e_i\) for \(i\ne v_*\) form a basis of \(\mathbb Z^n/\mathbb Z\mathbf1\). Solving \(Ly=P x\) over the rationals gives \(y=(BPx)/3250\) up to a constant. Its coordinates in the quotient are \(P^T y\), proving the exact matrix identity
\[
 3250\,\bar L^{-1}=P^T B P .
\]
This both bounds every Smith factor by divisibility into \(3250=2\cdot5^3\cdot 13\) and provides the complementary Smith readout without a determinant approximation.

## Counting the factors

The two nontrivial adjacency eigenvalues are \(7,-8\), with multiplicities \(1729,1520\), from the Moore polynomial on the rational zero-sum space and \(\operatorname{tr} A=0\). Hence the order of the critical group is \(50^{1729}65^{1520}/3250\), by the Laplacian cofactor formula. Its 2- and 13-parts follow immediately because those primes have exponent at most one.

Modulo 5, put \(N=A-7I\), so \(L\equiv-N\), \(B\equiv N\), and \(N^2=J\). The image \(N(W_5)\) contains \(\mathbf1\): take \(z\) with coordinate sum one, then \(Nz\in W_5\) and \(N(Nz)=\mathbf1\). Also \(Nz\notin N(W_5)\) since \(N^2\) vanishes on \(W_5\). Thus the rank of \(L\) on the full space, hence of its grounded matrix, is \(r+1\). The number of nontrivial 5-primary factors is \(3249-(r+1)=3248-r\).

The rank of \(P^TNP\) equals \(r-1\): \(P\) spans \(W_5\), and the kernel of \(P^T\) is the line \(\mathbb F_5\mathbf1\), which lies in the image just computed. Locally at 5, if \(\bar L\) has Smith exponents \(a_i\in\{0,1,2,3\}\), then \(3250\bar L^{-1}\) has exponents \(3-a_i\) up to reversing their order. So there are exactly \(r-1\) factors with \(a_i=3\). Finally the total valuation is \(2\cdot1729+1520-3=4975\). Solving for the multiplicities at 1 and 2 gives \(1520-r\) and \(1729-r\).

For the asserted presence of order 125, choose distinct vertices \(i,j\) and a vertex \(w\) not adjacent to either (at most 116 vertices are forbidden). The vector \(B(e_i-e_j)\) has coordinate zero at \(w\), but at \(i\) has coordinate \(58-A_{ij}\), which is nonzero modulo 5. It is not constant; hence \(P^TBP\) has positive rank and \(r-1\ge1\). This also shows the conditional group exponent is exactly 3250, as the 2- and 13-parts are both nonzero.

The scalar \(r\) is the mod-5 seam rank in the [conditional integral gluing law](https://github.com/eliottcassidy2000/each-problem/commit/bc70d270fe3be3023646684ff938f5e0634521). The result does not determine it, rule out the graph, or infer existence.
