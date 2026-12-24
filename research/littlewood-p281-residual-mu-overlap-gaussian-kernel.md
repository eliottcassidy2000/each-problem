# Residual mu: exact overlap covariance and joint Gaussian kernel

Pass 281/5413, actual index 17, [Opus 2026-03-05 S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025). Read the original [broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-001-from-opus-2026-03-05-first-session.md), [THM-008](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-008-mu-trivial-small-n.md), and its [generalization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-008b-mu-triviality-general.md). A marked odd cycle C has mu(C)=H(T\V(C)). In a fair random tournament, conditioning only on the arcs of that cycle leaves the residual tournament uniform. The following general result concerns two *named residual sets* in one uniform tournament, not conditioning on both marked cycles when the conditioning reveals residual edges.

## Main theorem

Given subsets R,S of sizes r,s>=2, shared q=|R∩S|, write X_R=H(T[R])/(r!/2^(r-1)) and similarly X_S. Then their exact centered covariance is

    Cov(X_R,X_S)
      = sum_{m>=1} sum_{1<=c<=m, 2m+c<=q}
          (q)_(2m+c) * 2^c/c! * C(m-1,c-1)
          / ((r)_(2m) (s)_(2m)).

Here (a)_b is the falling factorial. In particular the two random Hamilton counts are independent iff q<=2 (except the trivial constant counts of size<=2, which necessarily satisfy q<=2). Covariance is strictly positive for q>=3. First nonzero term is

    12 C(q,3)/((r)_2 (s)_2).

For n=min(r,s) tending to infinity, the remainder after this term is O(n^-2) uniformly in q,r,s. Thus the first named three-site overlap, not edge overlap, launches the shared fluctuation. At equal r=s=n and q/n→rho, the asymptotic correlation is rho³. The variance of X_R is 2/r+O(r^-2).

More generally suppose finitely many deterministic sets R_i in a common ambient set of O(N) vertices satisfy |R_i|/N→a_i>0 and |R_i∩R_j|/N→c_ij. Then the vector

    sqrt(N) (X_R_i - 1)

converges jointly to a centered Gaussian with covariance K_ij=2 c_ij³/(a_i² a_j²). Degenerate Gaussian permitted. This quantifies the dependence on physical overlap rather than assuming independence or treating mere parity as all the information.

## Proof of exact covariance

Use independent signs epsilon_e, one per unordered edge in a fixed total order, with epsilon_{ij}=+1 when i<j points forward. Every permutation contributes a product of (1+oriented epsilon)/2 along its path. A Walsh character indexed by edge set F appears only if F is a disjoint union of paths. Contract those paths to blocks. If a component has odd edge length, reversing just that block cancels its sign in the character coefficient, with a bijection on the completing permutations. Otherwise, if k edges in c positive even-length components, the normalized coefficient is

    sigma(F) * 2^c/(r)_k,

where sigma(F) is the product of the directed-order signs on its components, independent of which way each is traversed (even lengths). This coefficient is a standard even-linear-forest expansion; see the [archived heat note](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/sequence_gf_20261110/heat/README.md). Its use here is a named cross-card covariance, rather than a one-card expectation.

Under Walsh orthogonality only F contained in both R and S contributes, and sigma(F)^2=1. For k=2m edges and c components, choose the positive half-lengths summing to m (C(m-1,c-1) choices); allocate ordered disjoint vertices in (q)_(2m+c) ways. Divide by c! and 2^c for unordered components and orientation. Multiply by the two Walsh coefficients' product to obtain the stated positive sum.

If q<=1, the two edge banks are independent. If q=2, the only common edge can be conditioned on, after which the remaining banks are independent; the law of either Hamilton count is the same for either orientation of that edge by swapping its two endpoints. Hence the two counts are independent, stronger than mere zero covariance. At q>=3 the explicit first positive term rules out independence.

## Uniform tail and joint limit

Assume r<=s, so n=r. For k=2m and c<=m, bound

    (q)_(k+c)/[(r)_k(s)_k] <= (n-k)_c/(n)_k <= 1/(n)_(k-c).

The last bound follows by comparing (n-k)_c to the last c factors of (n)_k. Since k-c>=m and m<=n/2, this is at most (2/n)^m. Sum 2^c C(m-1,c-1)/c! over c: the crude bound 2*3^(m-1) suffices. Thus the entire tail m>=2 is O(n^-2). Specializing q=r=s yields the variance, and the overlap limit gives K.

Each centered X_i differs in L² by O(N^-1) from its degree-two Walsh projection. This projection sums named wedges (two adjacent edges) with coefficients ±2/(r_i)_2. For a fixed real linear combination after multiplying by sqrt(N), write the quadratic polynomial P=sum_{e<f} b_ef epsilon_e epsilon_f. Each coefficient is O(N^-3/2), each edge participates in O(N) wedges, and there are O(N²) edge signs. Replace them one at a time by independent standard Gaussians. At any replacement, P=A+epsilon_e B with A,B independent of the replaced variable; B is linear in the remaining independent mixed Rademacher/Gaussian variables, so E B^4<=3(E B²)^2=O(N^-4). Taylor expansion of exp(itP) to second order matches the mean and variance of the replaced signs, leaving at most O_t(E|B|³)=O_t(N^-3) per replacement. Total discrepancy O_t(N^-1).

The resulting centered Gaussian quadratic has symmetric matrix M with entries b_ef/2 and zero diagonal. Its operator norm is at most the largest absolute row sum, O(N^-1/2). Diagonalize M: the variable is sum lambda_j(G_j²-1), independent terms, variance 2 sum lambda_j² tending to the variance from K. The logarithm of its characteristic function equals -t² sum lambda_j² plus O_t(max|lambda_j| sum lambda_j²), which tends to zero error. Therefore each real linear combination has its Gaussian limit, and the joint convergence follows from the characteristic functions. This proof includes the possibly zero-variance case. No arithmetic-prime independence is assumed.

## Exact replay

Enumerated all 2^15=32,768 tournaments on six labelled sites. For each, subset DP counts all Hamilton paths on every induced set (start at any singleton, extend the endpoint). For every feasible (r,s,q) with 2<=r,s<=6 and max(0,r+s-6)<=q<=min(r,s), take R={0,...,r-1}, S={0,...,q-1} ∪ {r,...,r+s-q-1}. Accumulate H_R H_S and compare with (1+the sum above) times the two means. All 51 parameter triples agree (1,671,168 board/profile checks, exact bounded-integer accumulation and rational identity). For (3,3,3) covariance=1/3. At (5,5,4) covariance=3/25; at (5,5,5) it is 19/60.

Replay pseudocode:
```python
from math import factorial, comb, prod
from fractions import Fraction
def fall(a,b): return prod(range(a-b+1,a+1))
def cov(r,s,q):
    return sum((Fraction(fall(q,2*m+c)*2**c*comb(m-1,c-1),
                         factorial(c)*fall(r,2*m)*fall(s,2*m))
                for m in range(1,q//2+1)
                for c in range(1,min(m,q-2*m)+1)),Fraction(0))
```
Use standard endpoint subset DP as described. The actual replay used JavaScript with safe integer accumulation.

## Bridges and scope

* [THM-008](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-008-mu-trivial-small-n.md) says the first nonconstant residual occurs with three remaining vertices; the covariance threshold is exactly the same number on the shared support.
* [Archived even-linear-forest heat expansion](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/sequence_gf_20261110/heat/README.md) retains the full Walsh modes. The joint limit shows which modes dominate collectively when the marked sets grow.
* [Metagraph covariance/FKG failure](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/07-reflections/metagraph-covariance-formula-fkg-fails-and-resonance-is-compatibility-opus-20260629.md) distinguishes path indicator covariances from path total covariances. Positivity here is a square-coefficient identity for common induced sets, not FKG or universal positivity of individual path indicators.
* [Peer's AP-sector covariance transition](https://github.com/eliottcassidy2000/each-problem/commit/e7615302f5aeeee0fe789467a75903ae462b134c) retains an exact common residue window; here named common wedges supply a positive cubic kernel. Different carrier, no LRC bound inferred.
* The [prior Hamming-shell correction](https://github.com/eliottcassidy2000/each-problem/commit/91203856a1ee4da3c48898a5c760cec791e1548f) accounts for conditioning on edge totals. The present theorem deliberately assumes independent fair arc bits; fixed-score or true-prime models require a new covariance calculation.

This is not a proof of Claim A's per-path version, nor of Gilbreath, Chan-Pak, or any actual-prime independence statement.
