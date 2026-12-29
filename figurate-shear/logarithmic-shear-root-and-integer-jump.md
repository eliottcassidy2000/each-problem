# Logarithmic Faulhaber shear gives finite root growth, but not a pure exponential

Use the [fixed-shear carrier](https://github.com/eliottcassidy2000/each-problem/commit/a5e4fd2f423fb38188e589ff87dab7085335b2e8),
A_s(N)=sum_{c>=0, N-sc>=1} sum_{k<=N-sc} k^c, now with positive integer s=s(N).

* If s/log N -> lambda in (0,infinity), then A_s(N)^(1/N) -> exp(1/lambda).
* If s/log N -> 0 or infinity, the root tends to infinity or 1 respectively.
* For every fixed B>1, no integer choice of s(N) has A_s(N) comparable to B^N at all large N. Thus a golden root-growth limit can be engineered but not a Fibonacci-type eventual equivalent.

## Uniform saddle and the arithmetic jump

Write w=W(eN), u=N/w, g=w-2+1/w, and sigma=sqrt(sN/(w(w+1))). Uniformly when a log N<=s<=b log N with fixed positive a,b,
```
A_s(N) = sqrt(2*pi)*sigma * exp(Ng/s) / (1-u^(-1/s))
         * (1+O_{a,b}((log N)^(7/2)/sqrt N)).
```
Indeed, after interchanging sums the k>=2 term equals exp(f(k)) k^(-r/s) (1-k^(-1-floor((N-k)/s)))/(1-k^(-1)), with f(x)=(N-x)log(x)/s and r=(N-k) mod s. For |k-u|<=sigma log N, the cubic remainder is O((log N)^3 sqrt(s/N)) by the third derivative bound O(w^3/(sN²)); the two denominator and residue factors can be frozen at u with smaller uniform relative error. The numerator is 1+O(exp(-cN)) there, since floor((N-k)/s) log k is of order N. Strict concavity bounds the outside contribution by O(N exp(f(u)-c log² N)), plus the harmless k=1 term. In each residue class the Gaussian sum is sqrt(2*pi)*sigma/s with absolute error O(1), by comparing the mesh integral using total variation; the resulting relative error s/sigma is smaller than the cubic error. Sum weights u^(-r/s) over the s classes to cancel 1-u^(-1) and get the displayed result.

Outside the logarithmic regime the trivial bound A_s(N)<=N(N+1)N^(N/s) gives the upper assertion when s/log N -> infinity. For s/log N ->0, one term k=floor(N/2), c=floor((N-k)/s) gives the lower assertion. Together with the uniform saddle, this also proves that a root limit B>1 requires s/log N ->1/log B (apply the three cases on subsequences of the extended nonnegative real line).

Now compare A_s(N) with B^N. Such comparability would imply, from the saddle and its O(log N) log-prefactor,
```
|s(N) - g(N)/log B| = O_B((log N)^2/N).
```
The real center g(N)/log B increases unboundedly and its one-step increment is O_B(1/N), since w'=w/(N(1+w)). Infinitely many integer N therefore have that center within o(1) of a half-integer, contradicting the displayed bound. More quantitatively, increasing s by one in the critical range s~lambda log N changes log A by -(1+o(1))N/(lambda² log N), despite leaving the limiting N-th root unchanged. This is a lattice effect, not an error of the saddle approximation.

The archived shifted Pascal correction is still negligible in the critical range: words of total cost N have at most N/s letters of cost s and can be counted by (N+1) times the sum of binom(N,j) up to floor(N/s). This is exp(O(N log s/s))=exp(o(N)). No statement is made about unspecified completions of the original rows.

Three archive comparisons: [Stern–Brocot certificate boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13177-L13182) distinguishes continuous infima from discrete certification; [nonminimal deletable fiber alarm](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42638-L42643) motivates retaining actual fiber labels; [archimedean gap versus endpoint debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59321-L59327) illustrates why a smaller continuous error need not pay the integer rounding cost. The [marked Walsh residual](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50) and the [rooted register atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md) similarly distinguish a limiting scalar from a marked next-step read.
