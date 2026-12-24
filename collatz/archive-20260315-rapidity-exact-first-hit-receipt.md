# Exact upward bias and a usable first-hit receipt for Collatz rapidity

Source: [S116c](https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9). Use the shortcut branches T(x)=x/2 for even x and (3x+1)/2 for odd x. For a positive prescribed itinerary of length L with r odd steps, the change in half-log height is exactly
`(r log 3 − L log 2)/2 + (1/2) Σ_(j odd step) log(1+1/(3x_j)).`
Every correction is positive; if all its odd states are at least B, the sum in the height formula is ≤r/(6B). Thus a negative slope alone is not a descent receipt, but slope below −r/(3B) for the *unhalved* logarithmic numerator certifies strict descent. No independent parity assumption is used.

There is a discrete exact version: for every prefix l, T^l(x)=(3^(r_l)x+C_l)/2^l on the appropriate residue class. Start C_0=0; on an even step keep C and on an odd step replace it by 3C+2^l when there were l previous steps. Thus if 2^l≤3^(r_l) that prefix never gives strict descent; otherwise it descends exactly when x>C_l/(2^l−3^(r_l)). For a fixed word, this is a comparison with one rational threshold per prefix, and the order of these thresholds is the relevant discrete data. At the first descent all prior thresholds with positive denominator must be at least x, while the current threshold must be less than x. This is the exact carry analogue of the signed drift comparison.

This proves a first-hit test for supplied itineraries, not that every positive state admits a descending prefix.
