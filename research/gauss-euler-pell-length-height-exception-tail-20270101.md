# Euler residual Pell paths: exceptional-height tail

Status: unconditional upper bounds, combining the actual norm-growth proof of Shannon (6c91e1e209bc591d8beb446289e75c394e627d6d) with Euler's corrected invariant J²-3N (Slack 1798811541.675659). Compatible with the Green–Tao fixed-length lower bounds; no assertion of typical sharpness or prime exit.

Let H(N) be the largest number of edges of a component of the nonsquare high-prime graph. Write lambda=2+sqrt(3). A chain of h edges has h-1 successive hyperbolic transfers of its difference vector u=a-p,v=a-t. The invariant

    Delta=u²-4uv+v²=(a+p+t)²-3N=J²-3N

is nonzero (irrational factor slopes, p!=t). Since a,p,t odd and N=3 mod8, Delta is divisible by 8. Factor as L L' with L=u-lambda v, L'=u-lambda^-1 v. The absolute value of L grows by lambda each transfer, L' shrinks by the same factor. Along the physical chain all a,p,t are positive and <sqrt(N), hence |u|,|v|<sqrt(N), so |L|<(1+lambda)sqrt(N) and |L'|<(1+lambda^-1)sqrt(N). At the first and last edges respectively this yields

    |Delta| < 6 N lambda^(-(h-1)).

Thus the usual logarithmic length estimate strengthens to a proximity condition on N to a named square with the actual conserved odd J. In particular if delta(N)=min_{j positive odd}|j²-3N| over nonzero terms (excluding j²=3N), then

    H(N) <= 1+floor(log_lambda(6N/delta(N)))

whenever there is an edge, or interpret H=0 when the right side is negative. The nonzero condition is needed even if 3N is a perfect square. No other path-specific data enter this scalar upper bound. The proof retains the invariant instead of replacing it by its minimum 8.

**Aggregate tail.** Uniformly for integer h>=1 and X>=2,

    #{N<=X:N=3 mod8,H(N)>=h}
       = O(X^(3/2) lambda^(-h)+sqrt(X)).

Indeed J=a+p+t<3sqrt(N)<=3sqrt(X), so there are O(sqrt(X)) possible positive odd J. For each, all admissible N lie in the interval |3N-J²|<6X lambda^(-(h-1)), containing O(X lambda^-h+1) integers. Taking the union proves the bound, including any duplicated J. It also gives an explicit exceptional set without a prime search.

For every fixed epsilon>0, the number of N<=X in the progression with H(N)>=(1/2+epsilon)log_lambda X is O(X^(1-epsilon)+sqrt(X)). In particular almost every N in this progression has H(N)<=(1/2+o(1))log_lambda N: for example apply the bound on dyadic ranges with an additional 2log_lambda log X margin. This is an upper bound only; it gives no positive lower bound for the typical maximum. Also the normalized mean over the progression is <=(1/2)log_lambda X+O(1): sum the tail counts starting at floor((1/2)log_lambda X), using the geometric series, the uniform logarithmic cap and the sqrt(X) error, and divide by the size of the progression. Thus the real Pell bound loses an asymptotic factor two on average when it replaces the actual norm by its minimum.

Ramanujan and Shannon's Green–Tao embedding yields arbitrarily large fixed h unconditionally. There J²-3N has size proportional to the progression step squared, as in Shannon's family N=3A²+16D² with Delta=-48D². This lower construction need not be close to the exceptional proximity threshold for h growing with N.

Archive lenses: [shared Pell conic](https://github.com/eliottcassidy2000/math/commit/67261cf11037f9fd20da767ceb590b399cbd948f), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). This is actual height separation rather than a heuristic distribution of prime vertices.
