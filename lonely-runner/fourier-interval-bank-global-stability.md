# Uniform stability for the finite strip Fourier bank

Let E,F each be unions of at most m circular intervals, m≥1. Put ε=max_(0≤l≤m)|hat(1_E−1_F)(l)| and d=|E △ F|, using normalized circle length. Then d ≤ min(1,[2·(4m)^(2m) ε]^(1/(2m+1))), with no separation hypothesis.

If g=1_E−1_F has one sign, d=|hat g(0)|. Otherwise use the [two-height decoder](https://github.com/eliottcassidy2000/each-problem/commit/7e4fa6434e6ccccc46f013e374630fb24fb48649)'s 2s alternating sign walls, s≤m. Let P be the corresponding product of sine factors with the correct overall sign. Its Fourier coefficient ℓ¹ norm is at most one, by convolution of the paired half-integer frequencies. Thus ε≥∫Pg. Outside the radius d/(8s) neighborhoods of all walls at least d/2 of the symmetric difference remains, and every |sin π(x−z)| is at least d/(4s) there. Hence ε≥(d/2)(d/(4s))^(2s)≥(d/2)(d/(4m))^(2m).

This bounds strip geometry, not decoded peak labels or slopes near colliding endpoints. If G is an independently known phase event, its overlap with the observed strip has uncertainty at most d. The [high-missing event bank](https://github.com/eliottcassidy2000/each-problem/commit/4a82dbc470e3b0edc5d8fbada3551247248d8c5e) still needs separate far-sector marks; the bound cannot infer such marks from the strip alone. The exponent is not asserted sharp. No unrestricted Lonely Runner result follows.
