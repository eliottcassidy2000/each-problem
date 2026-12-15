# One odd midpoint tests both right-edge parity representatives

The [predictive parity cap](https://github.com/eliottcassidy2000/each-problem/blob/17bd339588a132afc2c3852a4b3a9f8e2dfcaeda/gilbreath/predictive-right-edge-parity-cap.md) certifies that any even gap in range may be replaced by gap 0 or gap 2 according to its residue mod 4. It does not certify the two representatives themselves. Their joint success is equivalent to one zero test at the artificial **even** successor p+1 of the current odd prime p.

## The single midpoint and its orientation

Suppose the old apex is 1. Use ordinary gap units in this paragraph. Every center r before that final apex is even. The composition of x↦|x−r| sends the consecutive even endpoints 0 and 2 to consecutive even endpoints at distance exactly 2: each elementary map is affine between consecutive even integers, with no interior even breakpoint. Thus the same composition on input 1 is their actual midpoint at every intermediate fold. If its value immediately before the final fold is m, then m is odd and the two pre-apex values are m−1,m+1 in some order. The old apex 1 gives:
```
midpoint m       successes among the two even representatives
1                both
3                exactly one (the representative sent to m−1)
≥5               neither
```
The order is given by a single extra sign bit: start increasing, and flip orientation precisely when the current midpoint lies below the current center. No tie is possible. Thus one midpoint path plus the sign recovers both final apex values, not just their joint success. In particular both pass iff appending p+1 gives apex zero. This inserted even label is a diagnostic, not a prime. The prefix (2,3,7,13) already has apex 1 but the appended ordinary gaps 0,1,2 give apices 3,2,1, so the old apex and one actual parity test do not certify the other.

## An exact small-alphabet tail certificate

In half-gap units encode the midpoint by the lower endpoint L=(m−1)/2, starting at L=0. A center a=r/2 acts by
```
L' = L−a       when L≥a,
L' = a−1−L     when L<a.
```
If all remaining centers are in {0,1,2}, there is an exact two-part test.
1. While L≥2, each step simply subtracts its center. The first partial sum that exceeds the entry L−2 reaches L∈{0,1}; if no such sum occurs then neither parity representative succeeds.
2. On {0,1}, center 0 is identity, center 1 sends both states to 0, and center 2 swaps them. If there is a center 1 after entrance, just count the parity of the twos after the last such center. Otherwise count twos since entrance and XOR with the state on entrance. The two representatives both pass exactly when the resulting lower endpoint is zero.

For a tail in {0,1} this specializes to one necessary-and-sufficient budget: the count of ones must be at least the lower endpoint entering the tail. A modulus or a parity word does not by itself supply that budget. The exact post-entrance certificate is separate from the earlier subtraction budget, as in the [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision) distinction between losing an address and losing its mark.

## Finite genuine-prefix check

Through 200,000, all 17,983 odd-ending genuine prime prefixes have the p+1 midpoint apex zero. This is consistent with the stronger [complete basin census](https://github.com/eliottcassidy2000/math/blob/9d4a548cfbf10a818a4cdb055a0606a78aa871db/research/gilbreath-actual-right-edge-basin-and-parity-bound.md); it is not a claim of a new verification range. In 12,376 of those prefixes the midpoint is still larger than 1 just after the last center larger than 4 (ordinary units), before the {0,1,2} half-gap suffix. Thus it is not sufficient simply to remove the large centers and assume the good final pair. The replay updates the right edge in place and pushes the odd midpoint through every emitted even center, then uses the final old apex.

This turns the in-cap proof obligation into a single canonical zero statement and gives an exact small-tail certificate for it. It does not show that genuine primes always satisfy that zero statement, or that the next prime always falls inside the prefix-only cap.
