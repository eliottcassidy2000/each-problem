# Transition-density ledger in the physical discrepancy argument

The [joint overlapping-triple pressure](https://github.com/eliottcassidy2000/each-problem/commit/00375bb38cb9635f8dfc23bf98bb32e25e0e855e) retains one weighted sliding-factor resource instead of assuming an independently typical orbit. Here the carrier is the exact transition count (equivalently the number of runs). Let tau be a limiting density of 01/10 in the actual parity sequence, or a specified upper/lower density bound. Write a=log_2 3.

For a length-l word with h ones, z zeros, r one-runs and s zero-runs, and compatible starting bit, the exact number of words is binomial(h−1,r−1) binomial(z−1,s−1), with the evident interpretation if a shore is empty. Here |r−s|<=1 and #switches=r+s−1. Thus at normalized h/l=p and switch count/l=tau, the finite logarithmic rate is

    p H_2(tau/(2p)) + (1−p) H_2(tau/(2(1−p))) + O(log l/l),

on the feasible region tau<=2 min(p,1−p). Conditional on these named counts, the one-run and zero-run length compositions are independent combinatorial products; this does not model actual orbit frequencies.

## Weighted factor bank

Weight every appended 1 by u>=1 and each switch by w>0. Transfer matrix [[1,uw],[w,u]] has Perron eigenvalue

    lambda=(1+u+sqrt((1−u)^2+4u w²))/2.

For a finite nonrepeating positive integer trajectory, use the same height and uniqueness of length-l factors as before: l≈log_2 N+aW_N, h>=log_2 N/a. With switch count s_l introduce signed resource −log_2(w) s_l. If w<=1 its mean is bounded by an upper transition-density bound tau; if w>=1 use a lower tau. When transition density converges both are available. Add a constant times l to this resource if necessary to make it nonnegative; a single Markov selection still supplies a positive fraction of distinct factors whose weighted resource is at most its asymptotic mean plus arbitrary slack. The total weighted factor bank is O(lambda^l), and the lower h bound can be used because u>=1.

Consequently

    liminf W_N/log_2N >= (a+log_2 u)/(a² B)−1/a,
    B=log_2 lambda−tau log_2 w.

This applies for either sign of switch penalty under the corresponding actual density bound. It does not require every window to have approximately global transition density.

## Exact plateau and extremes

Let p*=.6090897679238... solve H_2(p*)=a p*, q*=1−p*. For iid Bernoulli(p*) the mean switch rate is tau*=2p*q*. Jensen on the weighted word bank gives

    B>=p*(a+log_2u)+(tau*−tau)log_2w.

At exact tau=tau*, the unrestricted coefficient c0=(1/p*−a)/a² is optimal; u=p*/q*,w=1 attains it. If the actual limiting tau is strictly less or greater, use the corresponding sign of log w near zero at this u: the derivative of log lambda at w=1 is tau*, so B strictly decreases and the coefficient improves. Similarly a strict one-sided limit bound yields a strict gain. This is a single-density plateau point, rather than a rectangle of upper bounds.

For u=1, lambda=1+w; the normalized optimization of log_2(1+w)−tau log_2w at w=tau/(1−tau) equals H_2(tau). In particular

    liminf W_N/log_2N >= (1/H_2(tau)−1)/a.

At tau=0 or1 the right side diverges by taking finite w to zero or infinity after the N-limit; either extremal switch frequency forces superlogarithmic span. For interior tau this restricted tilt is a useful explicit certificate, while optimizing u can improve it.

The triple-resource bank can incorporate the switch register by multiplying the corresponding off-diagonal transitions by w. In the one weighted sliding-window selection, all positive and negative penalties are combined before selecting windows (shift by a constant times l if any resources are negative). This resolves the selection issue for jointly pricing actual switch and triple frequencies. It is a statement about stationary pressure of the counting model, not stationarity of an actual orbit.
