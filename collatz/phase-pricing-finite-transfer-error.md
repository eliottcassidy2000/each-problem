# Finite transfer with certified error for joint Collatz phase pricing

Use the [six-unit flow](https://github.com/eliottcassidy2000/each-problem/commit/b370868e17f68d6bb00d7f2b545a09a866f8f694). Let F_L(x) be the minimum weight of high sites in a length-L block in which every full 48-window contains six or more highs, with weights 2^(-{x+jK/h})/2. Let I_L be its phase integral. For L<48 set F_L=0. Restricting an optimal configuration on an L+R block to the two constituent blocks shows I_(L+R) >= I_L+I_R, by phase translation invariance. Fekete's lemma yields q=lim I_L/L=sup I_L/L.

For L>=48, concatenate independently optimal blocks. At each join turn on the six sites immediately to either side. Any crossing 48-window contains at least six sites on one side and therefore contains that side's six forced sites. Since each site's integrated cost is 1/(4 ln 2), this proves

I_L/L <= q <= I_L/L + 3/(L ln 2).

Thus the limit is approximable with certified O(1/L) error using finite transfers, without assuming a periodic optimal policy or stabilization of the dual prices.

## Exact replay and consequence

Run the linked integer replay with lengths 1296, 1536, 1920 and 2304. The lower roundings of I_L/L, in units of 10^-18, are 33426240992698261, 33498990930322484, 33577411569283188 and 33628788673868829. Reversing the outward coefficient and integral endpoint bounds gives upper roundings. Alternatively allow 10^-10 of slack: on each branch the Taylor/reciprocal p bound is accurate to 10^-15, optimal cost divided by L is 1-Lipschitz in the site weights in sup norm, and there are at most L endpoint errors multiplying a bounded normalized objective. This certifies 0.03362878867 < q < 0.03550731.

For L=2304 the sum of phase perturbation and quadrature error in the peer's bound is <4e-7, by delta+L(2 delta+2/h)+(L+1)/h. The earlier reciprocal-mean test therefore gives (0.72135-0.033628788673868829+4e-7)/0.54174 < 1.269469 as an upper bound on mu/2^71. This is for the first 012 Farey candidate, not an exclusion or a new descent simulation.