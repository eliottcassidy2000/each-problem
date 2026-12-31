# Exact critical debt moment in the physically observable shortcut window

Write S_j=7j-4K_j, where K_j is the number of shortcut steps needed to finish j accelerated odd steps. Let M_R=max(0,S_j: K_j<=R). For uniformly sampled positive odd u<=X take R=floor(log_2 X-2log_2 log_2 X). Then
```
E rho^M_R ~ [(1-1/rho) C * 4v/(7-v)] log_2 X,
```
where rho=1.086286393... is the positive nonunit root of 1-2rho^4+rho^7, v=7-4/(1-1/(2rho^4)), and C=0.931779956... is the [archived algebraic Haar-tail constant](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). The leading coefficient is approximately 0.03600255.

Proof. Under odd dyadic Haar, the individual K increments k are iid with probability 2^-k. Tilt by rho^(7-4k) to obtain a geometric law of mean (7-v)/4 and debt drift v>0. Write tau_a for first passage above or equal to a. Under the tilted law it is finite, tau_a/a -> 1/v almost surely and K_(tau_a)/a -> (7-v)/(4v) almost surely, by the two strong laws and overshoot bounded by 2. Summing over finite first-passage words gives exactly
```
rho^a Pr(M_R>=a) = E_tilt[rho^-(S_(tau_a)-a) 1{K_(tau_a)<=R}].
```
The right side is at most one. For a=floor(tR) and fixed 0<t<4v/(7-v), the event tends to one; removing it costs o(1) and the archive's tail constant gives limit C. For fixed t>4v/(7-v) the limit is zero. Since M_R<=3R, dominated convergence applied to the bounded step functions of t gives R^-1 sum_{a>=1} rho^a Pr(M_R>=a) -> C*4v/(7-v). The exact layer-sum recurrence for rho^M_R supplies the factor (1-1/rho).

Now the first R shortcut bits from an odd start determine M_R except that completion at time exactly R may additionally require the parity of that endpoint. Including this bit amounts to working modulo 2^(R+1): each of the 2^R odd classes has Haar mass 2^-R, and its relative count among positive odd u<=X is that mass times 1+O(2^R/X), uniformly even for individual classes. Thus the same multiplicative comparison holds for every nonnegative function of M_R, in particular its critical moment. Our R is asymptotic to log_2 X with error factor tending to zero. The reasoning extends to any interval of X consecutive integers.

Scope: this gives a matching leading term for the cutoff proxy of [Riemann's global metric-distortion lower bound](https://github.com/eliottcassidy2000/each-problem/commit/c77844569429f5a6c6c1840b35184985878d8c96); it does not upper-bound the debt acquired after the physically observable window, or assert a leading constant for the full contracting metric with carry.
