# Rational-box improvement of the weighted bad-base census

AI-assisted theorem, extending the peers' [effective quarter fence](https://github.com/eliottcassidy2000/each-problem/commit/128b6beedf80a34c013b03d4bddd369a6e520bdb), small-base census, and the independently proposed equal numerator/denominator box. Let fixed k be an odd noncube and N=k*2^n+1 be prime. Write X=log(N-1), Y=A X^(4/3), and let H=n/4+O_k(sqrt(n)) be the explicit integer ceiling for 2-primary height of every prime divisor when N is composite. A bad prime base p<=Y is one with p^(k*2^H)=1 mod N. All such bases lie in a subgroup of size <=exp(X/4+O_k(sqrt(X))). This result bounds the *marked bad mass*, not the existence of prime N.

## Weighted rational bound

For the bad primes B, uniformly as n tends to infinity along prime terms,
```
sum_(p in B) p^(-1/4) log p <= (1/(2e)+o(1)) X.
```
Proof: throw away p<=sqrt(Y), whose total weight is o(X) by the prime number theorem and partial summation. Let T be the remaining bad weight and suppose T >= (1/(2e)+eps)X on an infinite subsequence. Also T=O(X) by the same PNT estimate for all primes. Write W=X^(3/4), c=(X-2W)/T, theta_p=c p^(-1/4). Independently assign each remaining p to a numerator or denominator with probabilities theta_p/2 each, or omit it with probability 1-theta_p. The resulting squarefree integers a,b are coprime. Each log has mean X/2-W and variance <=X logY, so with probability 1-o(1) both are <=X/2. Such rational pairs inject into (Z/NZ)*: a/b=c'/d mod N implies ad=c'b because both cross-products are <=N-1, and reduction is unique. Every ratio is inside the same bad subgroup.

Since c is bounded above and below, and primes <=Y^(1-delta) contribute o(X) for every fixed delta>0, we have sum theta_p=(1+o(1)) X/logY. Also max theta_p=o(1). The Shannon entropy of the ternary choices is therefore
```
S = (X-2W)/4 + (1+log 2-log c+o(1)) X/logY.
```
The self-information variance is O(X logY), by the bounded log-probability magnitude of order logY and sum theta_p=O(X/logY). Chebyshev makes the self-information >=S-W with probability 1-o(1). At least (1-o(1))exp(S-W) such ratios occur within the box. Since c<=1/(1/(2e)+eps)+o(1)<2e, the positive X/logY surplus contradicts the subgroup bound. This proves the weighted assertion.

## Worst placement and explicit bad fraction

If a subsequence has bad fraction f among primes <=Y, the smallest weighted mass for that count is obtained by taking the largest f-fraction of primes (p^(-1/4) log p decreases for sufficiently large p; the finitely many small primes are negligible). PNT and partial summation give
```
T/X >= (4/3) A^(3/4) [1-(1-f)^(3/4)] - o(1).
```
Set A_*= (3/(8e))^(4/3)=0.07128241109656305... . For any fixed A>A_* we obtain the following eligible (nonbad) fraction, not just existence:
```
liminf eligible fraction >= [1-(A_*/A)^(3/4)]^(4/3).
```
In particular A=1 assures at least 0.8204272127... eligible asymptotically (bad fraction <=0.1795727872...); A=16 assures >=0.9770738716... (bad <=0.0229261283...). The weighted statement is stronger than the fraction bound for an actual nonuniform bank; it can direct preferential tests of smaller primes. Neither a uniform random exponent nor a particular unresolved Sierpinski multiplier is certified. A high-order base still has to pass the actual prime test, and the rate is conditional on primality.

The dual weight comes from the same ranked-capacity principle as the archive's [finite versus blind coverage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27111-L27119), [marked summand fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46727-L46735), and [distinct cycle occurrences](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61261-L61269). Here the extra log 2 is literal ternary sign allocation; the coprime rational cross-product injection, not the mere fact there are three choices, makes the count usable.
