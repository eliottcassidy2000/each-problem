# A logarithmic affine-clock width barrier for every positive Collatz prefix

Let T be the shortcut map, x_i=T^i(n), n a positive integer, J_i the number of odd departures before time i, theta=log2(3), and S_i=theta J_i−i. Let B be the range (max minus min) of S_i over 0<=i<=L. Then
```
L <= 16 * 2^(2B) * (n+2^ceil(128(B+1))).
```
Consequently for fixed n the width is at least (log2 L)/130−O_n(1), even on a periodic orbit. No escaping-orbit assumption is made, and this is not a Collatz convergence proof. The bound extends the [single mechanical-itinerary calculation](https://github.com/eliottcassidy2000/each-problem/commit/70cbf6cadc2273163b963afe1ee301b64463caa1): matching that schedule up to d arbitrary bit changes requires L=O_d(n).

## Proof

Let K=2^B and r=ceil(128(B+1)). Iterating the positive affine branches exactly gives
```
x_j = n 2^S_j + (1/3) sum_{i<j, x_i odd} 2^(S_j−S_i).
```
S_0=0, so K^-1(n+J_j/3)<=x_j<=K(n+J_j/3). Also J_j >= (j−B)/theta. Any site with r subsequent steps in the prefix has at least (r−B)/theta odd departures in that window, since S_{i+r}−S_i>=−B. The threshold as a fraction of r exceeds .59: theta<5/3 from 27<32, and B/r<=1/128.

Every length-r parity word occupies exactly one residue modulo 2^r. Inductively the two extensions of a prefix of length l come from its two lifts modulo 2^(l+1), whose l-step image difference is the odd 3^J_l. Thus the fraction p of admissible residue classes for this window is bounded by the fair binomial tail P(Bin(r,1/2)>=.59r) <= exp(−2(.09)^2 r) <= 2^(-2(B+1)) = 1/(4K²). The exponential inequality follows from Hoeffding, or from the bound cosh(t/2)<=exp(t²/8) on the centered Bernoulli moment generating function.

Put H=n+2^r. If L<H+r the claimed bound holds immediately. Otherwise every site at i=0,…,H has the r-step window and satisfies x_i<=K(n+H)<=2KH. Over the interval [1,2KH] the number of possible sites is at most p(2KH+2^r), by counting complete dyadic blocks and bounding the last partial block by a whole one. This is <= ((2K+1)/(4K²))H <= 3H/4. Some site repeats before or at H. Determinism then gives x_L<=2KH, since the orbit is confined thereafter to the witnessed cycle. The lower bound above now implies (L−B)/(3theta K)<=2KH, or L<=B+6theta K²H. This implies the displayed inequality (theta<5/3, B<=H and K>=1).

Since x is fixed, ceil(128(B+1))<=128B+129 yields the asserted logarithmic lower bound. For the mechanical schedule S_i has range at most theta: immediately before the scheduled odd departure at floor(j theta) its value is frac(j theta); it jumps by theta−1 and decreases by one until the next one. Changing at most d bits changes S_j−S_i by at most theta*d on any interval. Thus B<=theta(d+1) for an actual prefix that differs at most d times. Inverting, the number of differences on every actual prefix grows at least logarithmically with its length for a fixed seed. No assumption that substitutions occur at the scheduled odd times is needed.

The constants are deliberately loose. The proof needs both walls: a lower slope wall alone bounds the parity language from above in density but does not confine the visited heights to the box used by pigeonhole. Compare the [short bridge language of tail minima](https://github.com/eliottcassidy2000/each-problem/commit/ba3443f07807b694ee0b354e8eb2f8f012b91e26): its admissible center tariff comes from exact reversed suffixes and does not give this two-sided global width. [Plasma’s natural-boundary section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/natural_boundaries.tex#L190-L231) uses integer rigidity after a repetition of the branch *word*; here scarcity forces a repetition of a visited *site*, without requiring repeated branch words initially.
