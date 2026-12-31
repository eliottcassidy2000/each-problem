# Even dilations without a terminal cost proportional to the dyadic exponent

Use the [two-scale sparse sampling theorem](https://github.com/eliottcassidy2000/each-problem/commit/fded3d6b32d66a9fb4416a2332f5dbd156c62e07). Heraclitus and Ramanujan independently observed the common-prefix transport. This note bounds the remaining terminal positions by the structure of that prefix, including when it is longer than the sample and even longer than the segment.

Let B be a nonempty finite set of positive integers all in one residue mod 2^s with s≥1. Write W=diam(B)/2^s. All its elements have one length-s shortcut parity word w with h ones. The word is defined by the map even x↦x/2, odd x↦(3x+1)/2 even if the observed segment ends earlier. Write τ for the least positive period of w, allowing s. Let V(B) count visits on **one finite segment of distinct positive states**, including its endpoints. Then

    V(B) ≤ V(T^s B) + R,

where R can be taken as the smaller of s and the appropriate following bounds:

* h>0: R = 1+floor((s−1)/τ) ≤ h+1.
* h=0: R = 1+floor(log₂(1+W)).

Indeed every visit with s further steps in the segment injects by a fixed shift into the image visits. The only remaining visits lie among the final s positions. Every two of those visits separated by j<s force the two copies of w to agree in the overlap, so j is a period. This argument uses the deterministic continuation of the last visited state, not distinctness beyond the segment. Each full τ-block is a copy of the first, and if w contains any one then each such block contains one. Thus h≥floor(s/τ), proving the first bound.

In the zero case the terminal visits all lie in one halving run. The last visited point is a positive multiple of 2^s. If the first and last such visits are j steps apart, their difference is at least (2^j−1)2^s, proving the second bound.

## Sharpness for the actual terminal visits

For h≥1 take s=2h+1, and start from 2+2^(4h+1). The s observed states starting here have the h+1 even-indexed values

    x_(2i)=2+3^i 2^(4h+1−2i),   0≤i≤h.

They are all 2 mod 2^s. The odd-indexed values are 1+3^i 2^(4h−2i) for i<h. Each parity subsequence strictly decreases; hence there is no repeat. The common length-s word of the even-indexed values is (01)^h 0. Take B to be these h+1 values. In the zero case, take s≥k+1 and B=2^s·{1,…,2^k}. The segment from 2^(s+k) through 2^s has k+1 visits. Sharpness refers to actual terminal counts; image points could also occur elsewhere.

## Transport

T^s is affine on B with slope 3^h/2^s, by induction. If B has at most one element per residue mod 2^(s+k), the image has at most one mod 2^k. Write X=2^k. For a progression of X terms and step 2^s d, d odd, its image is a progression of step D=3^h d. In the whole sparse theorem's range D≤X^b₀, both h and log₂(1+W) are O(k+1), regardless of s, so the terminal cost is absorbed. Even when s is unbounded **no additional s-dependent term** is required in that theorem.

Numerical guard: for every s=1,…,13 and each start 1,…,65536, keep the length-s state segments with no repeat. In each of the 851751 retained cases take all positions congruent to the first mod 2^s. The visit count c obeyed c≤h+1 if h>0 and 2^(c−1)≤1+W otherwise, using the span of just those visited values. The proof does not rely on this check. The estimate does not control a full basin or a generic power sample.