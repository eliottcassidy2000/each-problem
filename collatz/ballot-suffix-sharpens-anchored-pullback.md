# The full physical suffix barrier gives a ballot factor

Combine the [anchored pullback](https://github.com/eliottcassidy2000/each-problem/commit/5441a42ddbc50bc1ce0ca4a8e27f47ccba69ecfe) with the [literal first-profit suffix observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798322291231829). This sharpens the count of bad odd-unit landings, without treating a parity word as a realized orbit from a particular start.

Fix k shortcut steps, and reverse their parity word (odd step = +1, even step = −1). At an odd-unit landing with no profitable inverse prefix through its marked O(log X) horizon, every prefix of the reversed word ending at an odd *unit* source has sum ≤0. Indeed its suffix of the actual forward orbit is already a literal odd inverse prefix, and its cost is precisely the number of shortcut steps in that suffix. The required inverse test includes the whole number of odd steps a, since in the anchored pullback 15b≥a for k≤log₂ X. Among odd sources, at most the very first forward odd source is a multiple of 3; after that source the shortcut value and all subsequent values are nonzero modulo 3. Thus there is at most one final +1 not subject to the zero-barrier, and the reversed walk stays at height ≤1.

For k steps and a up steps with endpoint ≤1, reflection at the first hit of height 2 gives the exact number of allowed words:
```
N(k,a)=binom(k,a)−binom(k,a−2).
```
For a<2 the second term is zero. For all allowed a this is O((k+2−2a)·2^k/(k+1)^(3/2)), by the exact adjacent-binomial ratio and the central-binomial bound. If p>1, summing with the word weight p^a costs
```
Σ_a N(k,a)p^a = O(2^k p^(k/2)/(k+1)^(3/2)).
```
The weighted geometric sum in the endpoint distance supplies the last estimate. The power 3/2 is already sharp as a purely ballot-word estimate: even-length walks ending at zero and staying ≤0 include all ordinary Dyck walks, counted by the corresponding Catalan number. A further exponential improvement would therefore require a physical restriction beyond this ballot condition alone.

The word-specific ternary-anchor bound is O((X/2^k)^d θ^(4a/15)), with d≤0.968 and θ=9/5. Set p=1.17>θ^(4/15) and F=2^(1−0.968)√p>1. At each k≤log₂X the # starts producing a bad odd-unit landing is now
```
O(X^0.968 F^k/(k+1)^(3/2)).
```
Summing up to K preserves the last-term scale. In particular set c=(1−0.968)/log₂ F≈0.220303. Through K=floor(c log₂X), only O(X/(log X)^(3/2)) starts can have any bad odd-unit landing. The same bound gives o(X) even after adding β log₂ log₂X to K for any fixed β<3/(2 log₂F), with the corresponding logarithmic loss. All claims concern profitable inverse prefixes at finitely many actual forward sites. They do not furnish a descent theorem or a uniform statement for every starting integer.
