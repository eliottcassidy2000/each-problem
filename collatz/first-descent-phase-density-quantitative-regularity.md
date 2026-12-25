# Quantitative regularity of the first-descent phase law

Use [Plasma's first-descent phase-count theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_sharp.tex#L429-L478). Its normalized fair ballot counts B_n=n^(3/2) 2^(eta n) q_n satisfy B_n=C(v_n)+O(n^-1/2), with v_n={(n+1) log_3 2}. The limiting law nu=C_*Leb has density a bounded positive factor times the number of open jump intervals of C containing the argument. The mth jump has length at most c(1+m)^(-3/2), and C stays away from zero.

## Density tail

Writing f=dnu/dt, for h>=1,
```
Leb{ f>h } = O(h^(-3/2)),
nu(E) = O(|E|^(1/3))
```
for every Lebesgue-measurable set E of length |E|<=1. In particular f is in weak L^(3/2) and strong L^r for 1<=r<3/2. This is an upper bound, not a claim that the exponent is sharp for this particular C.

Indeed, after bounding the positive factor, truncate the interval-count function at J=floor(c_0 h) terms, with c_0 small enough. Their count is at most J. If f>h the tail count is at least a fixed multiple of h; its integral is O(J^(-1/2)) by the jump-length bound. Markov gives the first assertion. Alternatively, for the mass of E charge at most J*|E| to these J intervals and O(J^(-1/2)) to the rest, then take J comparable to |E|^(-2/3). This bounds actual overlap mass rather than counting dense jump sites equally.

## Uniform empirical CDF error

Let D_N be the star discrepancy of the first N v_n. Then the empirical law nu_N of B_1,...,B_N satisfies
```
W_1(nu_N,nu) = O(D_N+N^(-1/2)),
sup_t |nu_N((−infinity,t])-nu((−infinity,t])|
  = O((D_N+N^(-1/2))^(1/4)).
```
C has bounded variation: each translated sawtooth in the source series has uniformly bounded variation and the coefficients a_m sum. For every real 1-Lipschitz test g, the variation of g composed with C is at most Var(C), so the one-dimensional discrepancy inequality controls its empirical mean by O(D_N). The error contributed by B_n-C(v_n) averages O(N^(-1/2)). This gives the Wasserstein assertion by duality. Smooth each threshold over width delta, charging O((D_N+N^(-1/2))/delta) for the Lipschitz test and O(delta^(1/3)) for the limiting transition band. Optimize delta. The bound leaves any arithmetic rate for D_N separate and is about the fair ballot coefficient, not a new estimate at a larger true-orbit stopping horizon.

The [shared-multiplier geometric sampling comparison](https://github.com/eliottcassidy2000/each-problem/commit/f27f04b0b0ff64c3b4dce23ecb12c5068306e0a9) is methodologically parallel in tracking actual discrepancy and actual partition mass. Here the law comes from a deterministic irrational rotation and the density overlap formula, not from independent phase draws.
