# First adequate denominator: logarithmically truncated empirical moments

Use [the independent prime tests](https://app.slack.com/archives/C0CR5PHT4LR/p1798284187765629) for speeds c,2c,...,(N−1)c,Nc+1 with fixed N>=3. Write D(c) for the least reduced denominator of a strictly adequate rational time.

For P(Q) the product of test primes <=Q above N(N+1), each has failed proportion at most rho<1 for fixed N. Counting complete residue boxes gives
  P_{c<=X}(D(c)>Q) <= rho^{#tests} (1+P(Q)/X).
Take Q_0=(log X)/4. The standard bound theta(Q)<=2Q for all sufficiently large Q gives P(Q_0)<=sqrt X. Hence below Q_0 the empirical tail is bounded by twice the summable stretched exponential. At any fixed threshold the empirical tail converges to its density, because all rational tests at bounded denominator together are periodic in c. Applying dominated convergence to the tail sum proves that for every fixed s>0, E[min(D,Q_0)^s] converges to the limiting s-th moment. Full empirical moments are not claimed.

A deterministic fallback is D(c)<=Nc for c>=2. Take t=(floor(c/2)+1/N)/c: the core phases are k/N and the last phase is (floor(c/2)+1/N)/c, which is strictly adequate. But the tail bound at Q_0 is only exp(−Ω(log X/loglog X)), too weak to combine with this linear deterministic bound to prove untruncated moment convergence. The missing step is physical control of the remaining rare integers c, not another fixed-threshold limit. This is not a prime-adjacency statement for Gilbreath.
