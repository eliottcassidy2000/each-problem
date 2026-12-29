# A linear dyadic edge bank for the RH tournament discrepancy

The relative-height construction in the user-supplied corpus, lines 4901–5250, suggests that all interval energies can be replaced by one physical parent edge per site. Historical starting point: https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md .

## Exact comparison for every real tape

Let f(0)=0, and let g(n)=f(n)-f(floor(n/2)), n>=1. Put D(N)=sum_{n<=N}|g(n)|² and E(N)=sum_{n<=N}|f(n)|². Each parent occurs at most twice, so by the triangle inequality in l², sqrt(D(N)) <= (1+sqrt(2))sqrt(E(N)). In the other direction, telescope f(n)=sum_{j>=0}g(floor(n/2^j)), setting g(0)=0. For dyadic N and beta>1, if D(N)<=C N^beta on all dyadics, Minkowski and the multiplicity at most 2^j give

sqrt(E(N)) <= sum_{0<=j<=log2 N} 2^(j/2)sqrt(D(N/2^j))
<= sqrt(C) N^(beta/2)/(1-2^((1-beta)/2)).

Thus E(N)=O(N^beta) iff D(N)=O(N^beta). This is a deterministic theorem, no independence, distribution, or bounded increment hypothesis. Translation invariance is exact if f is first centered at f(0). It replaces a quadratic complete pair bank by N edges, with actual arithmetic marks. The same proof for b-ary parents uses multiplicity b^j and 1-b^((1-beta)/2) in the denominator.

## RH equivalence

Take f(n)=M(n), the Mertens function. RH implies M(n)=O_epsilon(n^(1/2+epsilon)), the standard Mertens criterion, so D(N)=O_epsilon(N^(2+epsilon)). Conversely this bound implies E(N)=O_epsilon(N^(2+epsilon)). On dyadic intervals x~X, Cauchy–Schwarz shows integral |M(x)|x^(-sigma-1) dx is O(X^(1/2+epsilon/2-sigma)). For every sigma>1/2 choose epsilon<2sigma-1. Therefore s*integral_1^infty M(x)x^(-s-1) dx defines a holomorphic function throughout Re(s)>1/2. On Re(s)>1 it equals 1/zeta(s) by partial summation. Multiplying by (s-1)zeta(s) and applying the identity theorem shows that no zero of zeta can occur in Re(s)>1/2. The functional equation then gives RH. Thus RH iff the N-edge dyadic tournament edit energy has exponent 2+epsilon for every epsilon>0. This is an equivalence, not a cancellation proof.

## Circle, divisor and three geometries

For a square lattice circle error, Eisenstein lattice circle error, or Dirichlet divisor error sampled at integer squared-radius/height n, the same exact comparison applies. For pointwise exponent theta>0, the dyadic parent seam max |f(n)-f(floor(n/2))| <= C n^theta is itself equivalent to f(n)=O(n^theta) by geometric telescoping (constant C/(1-2^-theta)); no square-mean assumption can replace that max for an individual Hardy bound. For Hardy-scale theta=1/4+epsilon the positive result required is a uniform bound on this *single marked cross-scale difference*. A shared dilation of the axes preserves the statement, while independent shifts of marks do not. This sharpens the distinction between fixed endpoint transport and a genuine pointwise bound; no Hardy, divisor, GRH or RH resolution follows.