# S228 follow-up: nearly square-root width via increasing-moment flip estimate

The [actual H-gradient poset theorem](https://github.com/eliottcassidy2000/each-problem/commit/26ac90d23b37604c0f96a76f3cd1cf524135a5bb) gives width fraction O(n^-1/3) using second moments for marked arc derivatives. It can be strengthened to

    w_n / V_n = O((log n)^(3/2)/sqrt(n)).

This uses the same physical matching and randomized chain-cover repair, but an increasing-moment estimate, not a new finite fit.

Let Z=H/mu-1=sum_{j>=1} Z_{2j}, with energy E_(2j)<= (4/n)^j/j! from the [even-block proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). For a fixed arc e, Delta_e Z_{2j} = Z_{2j}|X_e=+1 - Z_{2j}|X_e=-1 is a homogeneous degree 2j-1 polynomial of the remaining independent bits. By relabeling symmetry its squared norm is exactly (8j/M) E_(2j), M=binom(n,2). For q>=2, the classical Bonami–Beckner hypercontractivity inequality ([O'Donnell's full proof and degree corollary](https://www.cs.cmu.edu/~odonnell/boolean-analysis/lecture16.pdf)) bounds each homogeneous polynomial's L^q norm by (q-1)^((2j-1)/2) times its L^2 norm. Triangle inequality then gives

    ||Delta_e R||_q <= sqrt(8/M) sum_{j>=2} sqrt(j/j!) (q-1)^(j-1/2) (2/sqrt(n))^j.

Put a=2(q-1)/sqrt(n); for a<=1/2, the sum after removing (q-1)^(-1/2) is <= C a^2 (e.g. sqrt(j/j!)<=1 for j>=2). Therefore uniformly for 2<=q<=1+sqrt(n)/4,

    ||Delta_e R||_q <= C (q-1)^(3/2)/n^2.

Take q=ceil(2 log n), valid for sufficiently large n, and threshold tau=e times that norm bound. Markov yields P(|Delta_e R|>=tau)<=exp(-q)<=n^-2. The leading quadratic derivative still depends on a sum of 2(n-2) independent fair signs, and its integer atom bound gives P(|Delta_e P|<=tau)=O((1+n^2 tau)/sqrt(n))=O((log n)^(3/2)/sqrt(n)). The extra self-converse failure probability is exponentially small. Thus every matching edge has bad direction probability beta with this improved bound. The prior randomized symmetric chain repair gives w_n/V_n<=O(n^-1/2)+beta+O(exp(-cn)), proving the claim.

The proof controls the full high Walsh degree tail even with q growing logarithmically. No uniform deterministic derivative sign estimate, no local-global Hamilton maximum claim, no proof the poset-width upper order is sharp. A remaining task is conditional small-ball control of Delta_e R given the score difference, potentially removing the logarithm.
