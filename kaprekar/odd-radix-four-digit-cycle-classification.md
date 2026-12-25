# Four-digit Kaprekar: all odd-radix cycles are folded doubling

This extends the [all-radix fixed-point cutoff](https://github.com/eliottcassidy2000/each-problem/commit/31444ff29ef0667ba5b9717af71ef3c84f7e5095). For every odd B≥5 and every nonzero gap pair, within at most three updates the two gaps are distinct positive odd numbers. On that invariant deck the Kaprekar map is exactly the action of multiplication by two on two-element subsets of (Z/B minus 0)/±. In particular this classifies every nonzero cycle in every odd radix; the odd exception B=3 has a single nonzero two-cycle. These are finite digit dynamics, not a statement about ordinary Collatz.

## Exact map on and off the fold seams

For positive y the four output digits from the peer's gap pair x≥y are x,B−x and y−1,B−1−y. The first pair is centered at B/2 and the second at (B−2)/2; their lengths are f(x)=|2x−B| and f(y)=|2y−B|. If unequal, the lengths differ by at least two, hence the longer interval contains the shorter. The new gaps are f(x),f(y) in decreasing order. If equal to L, their centers differ by exactly one and the new gaps are L+1,L−1 (L≥1 for odd B). The seams are exactly x=y and x+y=B. Distinct odd gaps are never on either seam when B is odd, and f permutes positive odd representatives of the nonzero signed-residue classes, acting as multiplication by two.

For y=0, the next gaps are the sorted pair (B−x,x−1). If x=1 this takes one more update to (B−2,1). If x=(B+1)/2 it goes to the equal pair ((B−1)/2,(B−1)/2), then to (2,0), then to (B−2,1). Otherwise both new gaps are positive and distinct, with sum B−1, so one further update is enough. For an initial positive y on either seam, L=1 goes to (2,0) and then (B−2,1); L≥3 goes to a distinct positive even pair with even sum and then to the odd deck. Thus three is sharp for every B≥5 odd. B=3 can be checked directly, and (2,0) and (1,1) form its nonzero cycle. Gap cycles and actual numeral cycles correspond bijectively, because the nonzero numeral output is an injective function x(B³−1)+y(B²−B) of the gaps: B³−1 exceeds (B−1)(B²−B). Initial entry of the gap pair does not claim that its input numeral was already the cycle member.

## Periods and a prime-radix census

For odd prime B≥5 put q=(B−1)/2 and let d be the least positive exponent with 2^d≡±1 mod B. On the q individual signed classes all cycles have length d. An unordered pair is periodic with length d except for an antipodal pair lying on the same even-d cycle, whose length is d/2. Therefore
```
number at period d/2 = 1_(2|d) q/d,
number at period d   = [binom(q,2) − 1_(2|d) q/2]/d.
```
For composite odd B one can use the symbol permutation directly: the individual cycle lengths are the least positive signed doubling periods at B/gcd(x,B). Two symbols on distinct cycles give pair period lcm of their lengths; symbols on the same cycle give its length, except for the antipodal case just described. In the radix B=2^d−1 every d≥3 is realized as a cycle period: the class of 1 has individual period d (no smaller positive power of 2 reaches ±1), and two adjacent points on its symbol cycle give a pair of period d. This is not an assertion of odd-radix convergence to one fixed point.

Checked convergence to the odd deck in at most three updates on all 691,845 nonzero gap pairs for odd B=5,…,201. The a priori proof above does not require enumeration.

Three archive lenses: [typed dilation and ramified residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9086-L9096) motivates keeping the exceptional fold separately; [fixed-point instrument versus a transform](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31747-L31757) motivates using the actual signed-residue permutation; [Haar typed product ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70148-L70159) suggests checking the boundary-touching rule independently of the interior map.
