# Named planted observer: uniform wedge tail and sharp Gaussian criterion

Combines our [S71p marginal theorem](https://github.com/eliottcassidy2000/each-problem/commit/98ac938415f4ba5a41247f35b9eb76149dece260) with Euler's [two-disjoint-wedge calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798843246989579), [chi-square transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798843311634139) and [TV reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798843366589389). All statements concern the marginal distribution of a uniformly planted Hamilton path in a uniform labeled tournament, not deterministic pointwise tail bounds.

Let G be any observed simple undirected edge bank on n vertices. Let W=sum_v binom(deg(v),2) be its wedge count; Delta=max degree. Each observed arc has a fair-sign coordinate in U. The planted marginal density f_G has Fourier support precisely selected subgraphs whose nonempty components are even-edge simple paths. Indeed a selection contained within a Hamilton path is a linear forest; each component independently may run in either direction, canceling if its length is odd. For a selected forest S of k edges with c components, the coefficient is signed 2^c/(n)_k (the path components contract to n-k objects).

For an observed forest G there is a particularly simple polynomial calculation: each edge absent or oriented one of two ways, weighted 1, t x or -t x under its named sign convention; constrain each vertex to at most one incoming and one outgoing selected edge. Every selected directed component is a path, and reversal cancels odd components. Summing produces polynomial P(t). Then f_G=sum_k [t^k]P/(n)_k = integral_0^infty exp(-z) z^n P(1/z) dz/n!. Root DP uses three possible parent-edge states and four local in/out occupancy states, multiplying child polynomials and truncating illegal occupancies. This polynomial prices the fixed sign pattern, not the absolute-value average over all patterns. Parseval similarly gives chi-square by unsigned even-path transfer with component weight 4 and final denominator (n)_k^2.

## Uniform wedge tail

Any selected even-path forest of 2k edges has a unique partition of its edges into consecutive pairs along each component, independent of reversal. It is recovered from the k distinct wedges, so count <=binom(W,k). Its squared numerator is <=4^k. The falling factorial (n)_(2k)>=(n/e)^(2k) because the geometric mean of the largest 2k factors is at least that of all n factors and n!>=(n/e)^n (integrate log x). Thus
```
E_(2k) <= 4^k binom(W,k)/(n)_(2k)^2,
sum_(k>=2) E_(2k) = O(W^2/n^8),
chi-square = 4W/(n)_2^2 * (1+O(W/n^4))   (W>0).
```
The error follows by the exponential series since W=O(n^3). W=0 gives uniform matching exactly. For forests, W=O(n^2) from sum of degrees <=2n, so relative error O(n^-2); for dense graphs O(n^-1).

Let Q be sum of products of pairs of outward signs at each wedge center. Distinct wedges give distinct sign monomials, so Var Q=W. The degree-two term is -2Q/(n)_2. Hence
TV=E|Q|/(n)_2 + O(W/n^4).
Degree-two hypercontractivity gives E Q^4<=81W^2. Moment interpolation yields E|Q|>= (E Q^2)^(3/2)/(E Q^4)^(1/2)>=sqrt(W)/9, giving relative error O(sqrt(W)/n^2). This bound only prices the higher levels; Q itself depends on the observer's shape.

## Sharp Gaussian criterion for Q

For any sequence W->infty, Q/sqrt(W) converges to standard normal iff Delta/sqrt(W)->0.

Take B the oriented incidence matrix of G and edge sign vector X. Then
Q=1/2 X^T (B^TB-2I) X.
The matrix has zero diagonal; its off-diagonal entries are 0 or +/-1 precisely on wedges. Replace edge signs by independent standard Gaussians one at a time. For normalized Q, each replacement has random linear coefficient with variance <=2Delta/W and the sum of these variances is 2. Uniform fourth-moment estimates for linear sums of the mixed independent Gaussian/fair sign variables give third-moment cost <=C variance^(3/2). Taylor to order two for smooth test functions gives total error O(sqrt(Delta/W)). This vanishes automatically as W grows, since W>=binom(Delta,2). Thus the two normalized laws have identical subsequential weak limits, using characteristic functions.

In the Gaussian model let lambda_i be eigenvalues of M=B^TB-2I and a_i=lambda_i/(2sqrt(W)). Tr M=0, Tr M^2=2W, so the law is sum_i a_i(Z_i^2-1), sum_i a_i^2=1/2. Since the nonzero spectrum of B^TB agrees with that of the graph Laplacian BB^T, its maximum eigenvalue lies between Delta and 2Delta, by a maximum diagonal entry and row-sum/Gershgorin bound. Negative eigenvalues of M are >=-2. Hence max|a_i|->0 iff Delta/sqrt(W)->0. In that case Lyapunov follows directly from sum|a_i|^3<=max|a_i|/2. Conversely if Delta/sqrt(W) stays bounded below on a subsequence, the fourth cumulant 48 sum a_i^4 stays bounded below. Uniform bounded moments of order eight follow from expansion of centered independent chi-square sums (or Gaussian degree-two hypercontractivity); thus fourth moments would have to tend to 3 under a standard-normal weak limit, contradiction. This proves the iff.

Consequently when Delta=o(sqrt(W)) the previously derived TV formula has leading constant sqrt(2/pi)*sqrt(W)/(n)_2. Normalized first absolute moments converge by bounded second moments. A large star instead has Q=(S^2-d)/2 with d fair signs and asymptotic centered chi-square, not Gaussian; disjoint wedges satisfy the diffuse criterion. Non-Gaussianity alone does not logically imply its first absolute moment differs from the Gaussian in every possible non-diffuse family.

The criterion concerns observed almost-independent tournament arcs under the uniform reference measure, and the response is the leading planted marginal deformation. It neither settles Chan–Pak nor gives pointwise high-degree control on particular deterministic boards.
