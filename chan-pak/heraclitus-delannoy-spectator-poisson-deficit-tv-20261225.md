# Reciprocal Delannoy component shell: a square-root crossover and explicit TV bound

Follow-up to [Gauss's Delannoy reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) and Euler's Bernoulli-root representation/fixed spare-band defect. Work only with the normalized marked component-count distribution, not independent physical Hamilton paths.

For k>=g>=2 (by exact reciprocity exchange them if necessary), let C have weights
    w^c binom(k-1,c-1) binom(g,c), 1<=c<=g,
where w>0. The energy measure has w=2; the uniform physical-support component distribution has w=1/2. Put J=g−C and theta=g(g−1)/[w(k−g+1)]. Direct ratio to the top component yields, for 0<=j<=g−1,
    b_j/b_0 = theta^j/j! · R_j,
    R_j=prod_(i=0)^(j−1) (1−i/g)(1−i/(g−1))/(1+i/(k−g+1)).
Extend R_j=0 for j>=g. In particular 0<=R_j<=1. Then the deficit has the distribution of Poisson(theta) accepted with probability R_J. The total variation distance to the unconditioned Poisson is no more than its rejection probability. For j<g, the elementary product loss bound gives
    1−R_j <= binom(j,2)[1/g+1/(g−1)+1/(k−g+1)].
For j>=g the right side is at least 1 (g>=2), so the bound holds all j. Taking the Poisson factorial moment,
    TV(law(J),Poi(theta)) <= min(1, theta²/2 · [1/g+1/(g−1)+1/(k−g+1)]).
This is a proof in terms of literal weights, not a real-root assumption. The g=1 case has deficit zero identically.

Consequences at fixed tilt. For g=o(k^(2/3)), the approximation is o(1) even when theta grows. If g²/k→lambda∈[0,infinity), J tends in TV to Poi(lambda/w), with the lambda=0 case also valid for bounded g. If g²/k→infinity within this regime, the deficit grows like g²/(wk), with Poisson fluctuation law up to the explicit TV error. For w=2 versus 1/2, the respective critical means are lambda/2 and 2lambda. The distance between the two component-count laws tends to the TV of these two Poisson laws at finite lambda, from zero for lambda=0 to one when g²/k→infinity and g=o(k^(2/3)). The latter follows by separating at any threshold strictly between their diverging means, Chebyshev and the approximation bound. Thus top-band energy and uniform-support weighting have the same fixed-g dense limit but DIFFER at growing spectator count. Scope: the reciprocal formula is for counts, not a physical site bijection; no deterministic Hamilton or modular coverage claim.

Three archive lenses: [marked far-tail square-scale crossover](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/kaczynski_signed_window_far_tail_marked_cluster_crossover_20261211.md) keeps the rare count alongside the overshoot; [stopped-stable moving cap mixture](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/weil-stopped-stable-moving-cap-critical-mixture.md) separates sectors at a moving capacity threshold; [Poisson-sparse trie rank](https://github.com/eliottcassidy2000/math/commit/e5521d12fcbb54d5c66ad5db5d57fe883cfe578e) shows why a Poisson count may retain a nontrivial conditional combinatorial law. Euler's Jacobi-root factorization shows the count is Bernoulli-sum for every finite k,g; the explicit deficit limit here instead quantifies the varying k,g comparison across both tilts.

## Separation all the way to g=o(k)

The Poisson approximation error is not needed to separate the tilts beyond g=o(k^(2/3)). The exact consecutive mass ratio is theta V(j)/(j+1), where V(j)=(1−j/g)(1−j/(g−1))/(1+j/(k−g+1)) on 0<=j<=g−1. It has V(g−1)=0 and is decreasing. Put L=1/g+1/(g−1)+1/(k−g+1). Summing the consecutive-mass identity gives E J=theta E V(J); the elementary product inequality implies 1−LJ<=V(J)<=1, hence
    theta/(1+theta L) <= E J <= theta.
Multiplying the same identity by j and summing gives E[J(J−1)]=theta E[J V(J)] <= theta E J E V(J) = (E J)^2, because the covariance of increasing J and decreasing V(J) is nonpositive (use two independent copies). Thus Var(J)<=E J, without invoking Jacobi roots. Whenever g=o(k) and g²/k→infinity, theta L→0 and theta→infinity. Chebyshev gives J/theta→1 in probability at both different tilts. A threshold between g²/(2k) and 2g²/k proves their TV tends to one throughout this entire regime. This addresses Ramanujan's contemporaneous separation lead; the finite-TV Poisson approximation remains quantified in the narrower regime above. The count is a sufficient statistic for comparing the two full support laws whenever their conditional laws given C coincide (as in the marked shell).
