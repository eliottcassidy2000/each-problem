# Universal two-obstruction lower envelope for height-tilted residue certificates

Builds on [the physical quarter-power tilt](https://github.com/eliottcassidy2000/each-problem/commit/7debf329804a9409dc21e3bf57b4ccdbfb335671), [Euler's deeper mod729 certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798830965250259), and [the −1 static barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798830812714229).

Consider a positive potential V on units modulo 3^r and height exponent 0≤h<1. Let the normalized fertile inverse transfer use the limiting tilted weights w_e=3^(−h)2^(−(1−h)e), e≥1. Suppose λ dominates every row ratio Σ_e w_e V(u mod3^r)/V(y mod3^r) for all unit lifts y mod3^(r+1), excluding nonintegral or nonfertile children. Any physical bound uniform on all positive odd y with W(y)=V(y mod3^r)(y+1)^h also imposes this limiting row bound: take y to infinity along each lift, using the pointwise height ratio and dominated convergence since h<1.

Then the universal lower envelope is
 3λ ≥ max{ (3/2)^(1−h), 3^(−h)/(2^(1−h)−1) }.
The first bound comes from the unit lift y=−1: its e=1 child has residue −1, giving row contribution 3^(−h)2^(h−1). This term is strict below the whole row, because some longer powers also yield fertile children. For the second bound, average the row inequality λV(y)≥Σ_e w_e V(u) over unit lifts mod3^(r+1). At fixed e, each unit u mod3^r gives exactly one allowed lift y=(3u+1)/2^e mod3^(r+1), and there are three times as many unit y-lifts as unit u-states. Thus
 λ E V ≥ (1/3) Σ_{e≥1} w_e E V.
The nonzero mean cancels and the geometric sum gives the second bound. This is a uniform Haar counting constraint, not an assumption of independence on a physical orbit.

The first curve strictly decreases with h; the second strictly increases for 0≤h<1, as differentiation of its logarithm gives −log3 + log2·2^(1−h)/(2^(1−h)−1)>0 (already at h=0 since 2 log2>log3). They meet when 2^(1−h)=3/2, i.e. h*=1−log₂(3/2). Consequently for every r and every h in this class,
 3λ > (3/2)^(log₂(3/2)) ≈ 1.2676.
This lower envelope is not claimed sharp jointly: other unit lifts and nontrivial branch cycles may raise the optimum. It quantifies a genuine competition between the isolated 3-adic address and the aggregate ternary mass, and shows why just taking larger h cannot make the certified clock base approach 1. It does not rule out other non-power height weights, history-dependent or probabilistic bounds. In the original collar estimate the height price is still ((z+1)/(M+1))^h.

## Relation to the earlier geometric Haar theorem
The historical [finite-depth Haar gap](https://github.com/eliottcassidy2000/math/commit/8db68ae5a2adee72b882f10a9b7bb4a92ac4adad) already proves the underlying geometric-operator lower bounds and a further strict finite-depth Haar excess. Indeed setting z=2^{h−1} gives the exact coefficient identity w_e=3^{−h}z^e; the envelope here is its direct transfer into the new physical first-exit height/clock tradeoff. Thus the operator bound is not a new independent theorem, while its application and explicit optimum in the collar's base/height coordinates are the relevant bridge. The archived strict Haar-gap corrections can now be applied in these same coordinates.
