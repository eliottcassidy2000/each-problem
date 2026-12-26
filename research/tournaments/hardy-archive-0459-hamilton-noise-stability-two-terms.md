# Hamilton noise stability: the small-order 1/3 ratio is not asymptotic

Source [S104](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541). The level-two calculation is correct. The conjecture of compensation by higher levels is false by the established [uniform variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). It can now be transferred into a quantitative two-board robustness law.

Let X=H/μ, μ=n!/2^(n−1). Under the uniform orientation measure, write V_n=Var(X)=2/n−14/(3n³)+O(n^-4). Let E_e be normalized Walsh energy on degree e. The exact level-two wedge energy is E2=2(n−2)/(n(n−1)). Thus E2/V_n=1−1/n+O(n^-2); contrary to compensating the decreasing low shell, the relative higher-degree contribution tends to zero.

For a second tournament T' obtained by independently multiplying each orientation sign by a sign with mean ρ∈[−1,1], the exact covariance of X(T),X(T') is Σ_e ρ^e E_e. This uses the actual product noise, not arbitrary arc flips chosen after observing T. Hence the correlation is ρ²+O(1/n), uniformly in ρ; a sharper second term follows from the level-four forest count.

For completeness, the even forest Walsh formula (proved by contracting forced paths and pairing their reversals) assigns a forest of e edges and c nontrivial even-length paths magnitude 2^c/(n)_e; all other supports vanish. At e=4, there are 60 binom(n,5) single four-edge paths and 90 binom(n,6) pairs of disjoint wedges. Their total energy is

E4=(240 binom(n,5)+1440 binom(n,6))/(n)_4²
   =2(n−4)²/(n)_4   for n>=4.

Thus E4=2/n²+O(n^-3), while V_n−E2−E4=O(n^-3) by the established variance expansion. Divide by V_n to get E4/V_n=1/n+O(n^-2) and all subsequent shells' combined relative energy O(n^-2). Uniformly on [−1,1],

Corr(X(T),X(T'))=ρ²+(ρ⁴−ρ²)/n+O(n^-2).

For each fixed |ρ|<1 this gives the actual mean-squared change E[(X(T)−X(T'))²]=2V_n(1−Corr), whose leading term is 4(1−ρ²)/n. At ±1 the equality of H is exact, by identity or converse.

The noise observer keeps the physical Walsh degree rather than the scalar H value: it supplies a concrete distinction from [Heraclitus's short-extension query model](https://github.com/eliottcassidy2000/each-problem/commit/9db5b725d00b72e26895c9649b640778dd663e26) and from the deterministic regular high-degree tail, which this random orientation bound does not solve. The exact ratio 1/3 at n3,4 remains true; it is not a large-order constant or a guarantee of ML robustness on arbitrary datasets.
