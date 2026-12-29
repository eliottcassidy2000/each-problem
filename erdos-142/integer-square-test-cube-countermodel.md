# Integer scalar obstruction: the exact square mean does not force the cube mean

The [earlier oscillating control](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) showed that nearby-scale stability alone does not identify an asymptotic. The present integer control passes the **square signed-mean test itself**, as well as monotone 0/1 rank increments, subadditivity, the no-carry loading inequality, and both pointwise square-packing bounds in the [dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Its signed cube mean oscillates unboundedly in both directions. This is a scalar countermodel to deriving the cube condition from those stated premises, not a model of the actual extremal progression-free function.

## Integer envelope

Put a=log 2, omega=2pi/a and let epsilon=1/[100(1+omega²)]. For u sufficiently large set
```
g(u)=sqrt(u) [1+epsilon sin(omega log u)].
```
Extend to all u>=0 by a straight line from (0,0) to (U,g(U)), where U is sufficiently large and fixed. Direct differentiation gives
```
g'(u)=u^(-1/2)[(1+epsilon sin(omega log u))/2+epsilon omega cos(omega log u)],
g''(u)=u^(-3/2)[-1/4-epsilon(1/4+omega²)sin(omega log u)].
```
Thus g is continuous, increasing, concave, with slope at most 1/10, and the left slope g(U)/U is no smaller than g'(U). For integers n>=1 put J(n)=ceil(n exp(-g(log n))) and J(0)=0. The underlying real function F(x)=x exp(-g(log x)) on x>=1 is increasing and 1-Lipschitz, so the integer increments of J are 0 or 1. Since F(x)/x is decreasing, F(a+b)<=F(a)+F(b) for a,b>=1; taking ceilings preserves this inequality. In particular interval decomposition gives J(N)<=ceil(N/h) J(h) for all positive integer N,h.

Concavity with g(0)=0 gives g(u+v)<=g(u)+g(v), and the slope bound gives F(2hj)>=2^(9/10)F(h)F(j). For each n the ratio J(n)/F(n) is at most 4/3: for n>=4 use F(n)>=n^(9/10)>3, and for n<=3 use J(n)<=n. Since (4/3)²<2^(9/10), we have the exact integer no-carry comparison J(2hj)>=J(h)J(j). Concavity also gives F(n^p)>=F(n)^p for integer p>=1, hence J(n^p)>=(J(n)/2)^p. Finally, g(2u)=sqrt(2)g(u) for u>=U; rounding is negligible and g tends to infinity. Consequently J(n²)<=min[(n-1)J(n), nJ(n-1)] for all sufficiently large n. In fact J(n²)/(nJ(n)) tends to zero. The loss log(n/J(n)) is of order sqrt(log n), so the scalar passes the order-of-growth envelope as well.

## Signed tests

For the dossier normalization d=B=0, write f(n)=log(n/J(n)). Then f(n)=g(log n)+O(n^(-9/10)). Exact square-step scaling of g implies E_2(n)=O(n^(-9/10)) and its mean tends to zero. For completeness, with a general shift L=d log log n-B and r=sqrt(2), expanding the square quotient gives
```
E_2(n) = (r-1)² L + 2(1-r)d log 2 + o(1).
```
Here the discarded term is O((1+|L|)^2/sqrt(log n)). Thus the only fixed pair with vanishing square mean for this integer control is d=B=0.

For the cube test use s=log log n, b=log 3, p(s)=1+epsilon sin(omega s). Then for d=B=0,
```
E_3(n)/sqrt(log n) = 3[p(s+2b)-p(s+b)^2/p(s)] + o(1).
```
The continuous expression in brackets is a-periodic and has both signs: its sign is that of the second b-difference of log p, whose period average is zero and which is not identically zero by irrationality of b/a and nonconstancy of p. Fixed shifts d,B change the normalized error by o(1), so the two signs persist for any fixed pair. Its arithmetic prefix mean divided by sqrt(log N) differs from the same expression at N by o(1). Indeed for fixed delta>0, s varies by o(1) uniformly on [delta N,N]; the remaining prefix contributes at most O(delta) to the normalized average. Let delta tend to zero. Integer N approach any fixed phase along successive periods, proving limsup +infinity and liminf -infinity for the unnormalized cube mean.

Thus even an exact small square defect combined with these actual-function *scalar inequalities* cannot by itself supply the cube step. Positive information about sets or a genuinely new estimate of the actual maxima is still needed.

Three archive lenses: [two-domain factorization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20288-L20294) distinguishes a scalar count from structural ownership; [analytic residual ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50226-L50232) illustrates retaining the unproved inference separately; [two-color escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72448-L72454) is another example of satisfying a bank of tests while escaping the desired conclusion. Compare the [nonnegative one-window cube criterion](https://github.com/eliottcassidy2000/each-problem/commit/1b9bca84ec732217bf5571383c8b75b17784e25a), which reads the surviving period rather than ignoring it.
