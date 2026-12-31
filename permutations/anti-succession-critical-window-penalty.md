# Critical window: the first anti-succession penalty
Source: [linear fugacity transition](https://github.com/eliottcassidy2000/each-problem/commit/7ca7cbb457f2551a9fc1e614686d3bf4288aebad).

Let U_n(q) sum q^s over all permutations, s the ascending consecutive-integer succession count; D_n(q) restricts to permutations with no descending consecutive-integer succession. For fixed real a, take q-1=n+a sqrt(n), positive for sufficiently large n. Let Z be a normal variable of mean -a and variance 1. Then
[
\sqrt n\, U_n(q)/(n! e^{q-1})\to E Z_+,
\qquad n(1-D_n(q)/U_n(q))\to \frac{E Z_+^3}{E Z_+}.
]
In particular at q=n (or n+1) the constant is 2. This resolves the first relative correction due solely to removing descending successions, not the complete expansion of U_n.

Proof: use the source's positive mark expansion with P Poisson(q-1), T=n-P. U/(n!e^{q-1})=E[T_+/n]. For T=t>=1 the marked gaps are uniform, with t-1 unmarked out of n-1. Descending successions of a uniformly permuted block order can only join adjacent singleton blocks. Write A for their number of possible contacts and Y for the actual descending count. For t>=2,
[
 E[Y|t]=E[A|t]/t=\frac{(n-3)(t-1)_3/(n-1)_3+2(t-1)_2/(n-1)_2}{t}.
]
For t=1 use zero. Uniformly on compact ranges of t/sqrt(n) tending to x>0, n E[Y|t] tends to x². Also E[Y|t] <= C t²/n² for all 1<=t<=n and n>=6. Indeed the interior term is <= C t²/n² and the endpoint term <= C t/n².

For the two-contact factorial moment, separate two interior windows of three required gaps, or endpoint windows of two. Disjoint interior windows have O(n²) choices and six required gaps; overlapping interior windows have O(n) choices and at least four gaps. A pair with one endpoint and one interior has O(n) disjoint choices requiring five gaps, or O(1) overlapping choices requiring at least three. Two endpoint windows have O(1) choices requiring four gaps (n>=6). Using (t-1)_j/(n-1)_j <= (t/n)^j and dividing by (t)_2 yields, for t>=2,
[
 E[(Y)_2|t] \le C (t^4/n^4 + t^2/n^3 + t^3/n^4 + t/n^3 + t^2/n^4).
]
For t=1 both counts vanish. Thus on t=O(sqrt n) the second factorial moment is O(n^-2). The first two Bonferroni inequalities give E Y-E[(Y)_2]/2 <= Pr(Y>0|t) <= E Y. In particular n Pr(Y>0|t) -> x² when t/sqrt n->x>=0; the x=0 case follows from the uniform first moment bound.

Now the exact normalized difference (U-D)/(n!e^{q-1}) is E[(T_+/n) Pr(Y>0|T)]. Multiply by n^(3/2). The integrand is dominated by C(T_+/sqrt n)^3 and converges in distribution to Z_+³. Uniform integrability follows from uniform fourth moments of (P-(q-1))/sqrt n by the Poisson fourth-moment formula. The denominator after multiplying by sqrt n tends to E Z_+ by the same argument and is positive. This proves the claimed ratio. For a=0, the normal half-moments are E Z_+=1/sqrt(2pi), E Z_+³=2/sqrt(2pi).

Equivalent explicit constant, with phi and Phi standard normal density/CDF:
[
\frac{(a²+2)\phi(a)-(a³+3a)\Phi(-a)}{\phi(a)-a\Phi(-a)}.
]
The finite Gibbs measure D is U conditioned on Y=0, so this also gives their exact first total-variation separation (n times TV tends to the constant).

A relative-error calculation using the physical singleton contacts, not independent block gaps. It is not a Hamilton spectrum theorem. Archive parallels: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301).