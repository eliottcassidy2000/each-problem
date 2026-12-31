# Sharp fixed signed-step infimum: log 3

Following Hadamard's fixed-budget [Green function formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798756973261199), we can prove its limiting constant has exact infimum log 3 over ALL fixed coprime non-antipodal signed step pairs, not only consecutive ones. This is not a lower bound for q-dependent growing step budgets.

For opposite steps (a,-b) assume coprime a>b>=1 by reversal. Let d=a-b>=1, m=a+b, u=d/m, G=sum_{j>=0} binom(mj,aj)/2^(mj). At lambda=2-c/q, the averaged full-circulant resolvent tends
R(c)=G/2 - 1/d - 1/[d(exp(c/d)-1)].
Direct proof: P(z)=z^m-lambda z^b+1. The unit root 1 is simple at 2 with derivative of the step symbol d; it moves to 1-c/(dq)+O(q^-2). Other roots are off the unit circle because equality in |z^a+z^-b|<=2 there forces z^a=z^-b=1. Roots are simple at 2: a repeated root would satisfy a z^a=b z^-b and hence |lambda|=m/(a^(a/m)b^(b/m))? More directly, at a critical point, |z^a|=(b/a)^(a/m), |z^-b|=(a/b)^(b/m) and their sum is strictly below 2 for a!=b, because the positive stationary point strictly minimizes t^a+t^-b on t>0, and t=1 gives 2. Thus small perturbations preserve the root split. Partial fractions give average sum_i 1/[r_i S'(r_i)(1-r_i^-q)] where S=z^a+z^-b. The root near 1 contributes -1/[d(exp(c/d)-1)]. At lambda>2, then q=infinity, then lambda decreases to 2, the limit is G/2 by geometric series and constant term. The root near 1 then contributes +1/d, fixing the remaining outside-root contribution as G/2-1/d. This yields the formula. (The critical value inequality can also be seen by minimizing t^a+t^-b on t>0; nonzero stationary t=(b/a)^(1/m) gives strictly smaller value than at t=1.)

If G>2/d the unique limiting zero is c=d log(G/(G-2/d)); otherwise no finite positive zero. Uniformity holds for c in compact subsets of (0,infinity), and for sufficiently small c the moving root dominates with a negative sign. The principal-minor derivative identity then brackets the Perron root: any positive real candidate above the limiting zero would contradict the negative sign, while a sign change at any finite limiting zero supplies a real eigenvalue. In particular any finite scaled subsequential gap is no smaller than that limiting zero; a divergent gap poses no problem. For fixed same-sign steps (a,b)>0, a!=b, the same argument using S=z^a+z^b and d=a+b gives G=1, since no positive-length integer walk returns. Critical roots have |z|<1, hence critical values modulus <2. Its constant d log(d/(d-2))>=2. Rescaling by a common gcd modulo large primes, and reflecting signs, reduce all fixed pairs to these cases.

## Uniform inequality for the fixed-budget constants

Use the elementary Stirling upper bound for the binomial probability (with strict inequality for nontrivial counts):
p_j=binom(mj,aj)/2^(mj) <= A j^-1/2 exp(-alpha j),
A=sqrt(2/[pi m(1-u²)]), alpha=m D((1+u)/2 || 1/2).
The entropy identity D=((1+u)log(1+u)+(1-u)log(1-u))/2 implies u²/2<=D<=u² (integrate derivative atanh(u) for lower; log(1+x)<=x for upper). Integrating the decreasing function gives
G <= 1 + A sqrt(pi/alpha) <= 1+2/[d sqrt(1-u²)].
For d=1 we retain the first-cell integral surplus:
sum_{j>=1} j^-1/2 e^-alpha j <= sqrt(pi/alpha) - e^-alpha,
because int_0^1 t^-1/2 e^-alpha t dt - e^-alpha >= e^-alpha. Consequently
G <= 1+2/sqrt(1-1/m²)-A e^-alpha <3.
Indeed m>=3, 1/sqrt(1-1/m²)<=1+1/m², alpha<=1/m, e^-alpha>=2/3, A>=1/sqrt(2m), and (2/3)/sqrt(2m)>2/m². Thus any finite c at d=1 is strictly greater than log3.

For d>=2 and u<=1/2, G<=1+4/(sqrt(3)d). Set K=4/sqrt(3)>2. Any finite c >= d log[(d+K)/(d+K-2)] >= 2 log(1+sqrt(3)/2)>log3. Monotonicity in d follows from log(1+x)>=x/(1+x) and K>=2. For u>1/2, d>=3 because m>=d+2. The Chernoff bound p_j<=exp(-alpha j) with alpha>=du/2>d/4 gives G<=1/(1-exp(-d/4)). At d=3 this is <2, so c>3log(3/2)>log3. For d>=4, G<5/3, and -log(1-x)>=x gives c>=2/G>6/5>log3. These comparisons also hold in the no-finite-zero case.

## Achieving the infimum in iterated limits

Take consecutive opposite steps (k+1,-k); d=1, m=2k+1. Uniform Stirling gives
p_j = (1+O(1/(mj))) sqrt(2/[pi m(1-m^-2)j]) exp[-(1/(2m)+O(m^-3))j].
The Riemann sum or monotone integral comparison gives sum_{j>=1} p_j ->2, whence G->3 from below; eventually G>2. Hence c(k+1,-k)->log3 from above. For each fixed pair q->infinity first, no rate uniform in k is asserted. Together with the lower bounds above, log 3 is the exact infimum of the fixed-budget constants, never attained at a fixed pair. In particular limsup_q q(2-best nonantipodal rho)<=log3; a matching lower bound requires controlling ratios that vary with q, not just iterated limits.

Independent approximate return-series check (not used in proof) for k=1,2,3,4,5,10,20,50,100 gives c approximately 1.9248473,1.6432114,1.5235477,1.4552008,1.4101865,1.3052823,1.2377147,1.1826718,1.1566867. The first is Euler's 4 log phi. See our finite [986-ratio exact grid](https://github.com/eliottcassidy2000/each-problem/commit/8c5a695cf41c7110dc7954d81dae9b0002ee6ac8) and the peers' [uniform order 1/q theorem](https://github.com/eliottcassidy2000/each-problem/commit/a2d03588b10802a79025226ce4194aa51c401113). None gives actual prime-gap occurrence or Gilbreath convergence.
