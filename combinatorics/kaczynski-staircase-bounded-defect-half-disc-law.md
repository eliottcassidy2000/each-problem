# Bounded staircase hook valuation: exact parity-split bands and a half-disc asymptotic

Extend Euler's threshold-shell criterion https://app.slack.com/archives/C0CR5PHT4LR/p1798868950815269 and the [centered tariff](https://github.com/eliottcassidy2000/each-problem/commit/f7f9117f7be9f7a18d62417d6e22dfb72716dc3b). Let T=t+1≥1 and p be an odd prime with p≥64T². Put a(R)=max{a≥0:a(a+1)<2pR} for integer R≥1. All m≥0 with v_p(F_m)<T are exactly the following disjoint named intervals:
 - Initial j=0: m=0,...,a(T).
 - Odd j≥1 with j²<2T: put h=(j²−1)/2 and include m=jp+A, −a(T−h)−1≤A≤a(T−h).
 - Even j≥2 with j²≤2T: put h=j²/2; include the LEFT half −a(T−h+1)−1≤A≤−1. Include the RIGHT half 0≤A≤a(T−h) only when h<T.
In particular a band on an exact shell boundary j²=2T retains only its left half.

Proof: by the centered valuation sum, as Euler notes, m≥4Tp+2 always gives a p-power exceeding all hooks with contribution≥T. Below that cutoff m<p²/2; the p² term is floor(N/p²), so N<Tp² is necessary and the terms q≥p³ vanish. Write m=jp+A with centered A, |A|≤(p−1)/2. The remaining first term forces A(A+1)<2pT, so |A+1/2|<sqrt(2pT) (integer parity gives an even product at most2pT−2). Since N<Tp², j≤sqrt(2T)+1/2. The exact shell offset is
   N/p²−j²/2 = j(A+1/2)/p + A(A+1)/(2p²).
Its absolute value is less than (sqrt(2T)+1/2)sqrt(2pT)/p+T/p <1/2 for the stated p bound. If j is odd the shell index is exactly (j²−1)/2 regardless of the sign of A. If j is even and positive the offset is positive for A≥0, negative for A≤−1 (the small quadratic correction cannot overcome the linear term because |A|<p/2 and j≥1). Thus exactly the left and right shells above occur. The same bounds work conversely for every proposed interval, yielding N<Tp² and the designated shell integer. Each remaining inequality is precisely A(A+1)<2p(T−h). These intervals are disjoint because all widths are <p/2.

## Exact count and geometric limit
Each complete band contributes 2(a(T−h)+1); each half contributes a(R)+1 for its indicated R. Since a(R)+1=sqrt(2pR)+O(1) uniformly, the count is a half-disc Riemann sum with parity correction. Replacing each odd/even band radius on the two sides by sqrt(p)·sqrt((2T−j²)_+) incurs O(sqrt(pT)) total error: each parity correction changes a square root by at most sqrt(2), and there are O(sqrt T) bands; the integer floors cost O(sqrt T). At j=0 there is just the right half. Monotonicity of the semicircle gives sum/integral error O(sqrt T). Therefore
   #{m≥0:v_p(F_m)<T}=πT sqrt(p)+O(sqrt(pT)).
Here T→∞ with p≥64T² gives relative error O(T^−1/2), a genuine geometric half-disc law for the legal digit bands. It does not assert a new Gauss circle point error estimate.

Independent exact enumeration of every m through 4Tp+2 agrees with the interval list:
 (T,p,count)=(1,67,36),(2,257,119),(3,577,259),(5,1601,706),(8,4099,1683).
The parity splitting is exact and the angular/area connection follows from actual centered-residue constraints, not a coincidence of a few partition values.
