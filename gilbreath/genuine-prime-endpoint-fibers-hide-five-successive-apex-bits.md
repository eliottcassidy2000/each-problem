# Genuine consecutive-prime endpoint fibers hide five successive apex bits

This strengthens the consecutive-prime sign-profile example in the Gilbreath discussion. The two inputs in each new pair have **every half-gap except one exactly equal**, not merely congruent. The first half-gap varies by precisely 2^k, the full comparison-sign triangle is identical (including equalities), and the depth-d apex differs by precisely 2^k. In particular full signs plus all top k-bit residues do not determine apex bit k (bits indexed from zero).

## Why one endpoint suffices

Fix the tail half-gaps a₁,...,a_d, and call c_i the leftmost value after i applications of the absolute difference operator to this tail, for i=0,...,d−1. The first-column recursion for a₀=x is f₀(x)=x, f_(i+1)(x)=|f_i(x)−c_i|. All comparisons away from the first column are literal functions of the fixed tail. If two x's have the same strict first-column signs, then each absolute-value branch has the same derivative sign for both, and
`f_d(x')−f_d(x)=(product of these branch signs)(x'−x)`.
Equality slots away from the first column can be kept unchanged as well. The theorem is exact, not a heuristic about parity.

## Certified prime pairs

The two start primes and the listed half-gap words determine every prime in both runs by cumulative addition of twice the gap. The end of each run is included in an ordinary integer sieve; no prime is skipped.

| depth d | k | first block start | second block start | first half-gaps | common tail half-gaps | apices |
|---:|---:|---:|---:|---|---|---|
|4|1|1069|1409|9,7|2,1,2,3|6,4|
|4|2|1259|3517|9,5|1,2,3,1|6,2|
|4|3|3677|8893|7,15|3,2,4,5|2,10|
|4|4|34061|43543|31,15|2,1,6,3|22,6|
|4|5|347933|535399|9,41|3,1,5,6|1,33|
|8|1|722077|1099421|8,6|13,2,12,1,2,3,4,3|3,1|
|8|2|812587|1527839|5,9|1,14,3,3,1,15,5,4|1,5|
|8|3|4919|1108663|6,14|1,2,3,4,3,5,1,2|2,10|

E.g. at depth four the fifth row is (347933,347951,347957,347959,347969,347981) versus (535399,535481,535487,535489,535499,535511). The normalized apices are 1 and 33. This hides the sixth bit while supplying the lower five input bits and every sign. At depth eight the last row gives apices 2 and 10 with the lower three input bits and every sign held fixed.

Replay: sieve to 4,000,000; take all sliding windows of d+1 successive half-gaps between odd primes. Compute signs row by row using right minus left; skip a window with any equality on the first column. Key the window by the exact vector of its last d half-gaps and the concatenated full sign rows. In each key keep the first occurrence for every first half-gap. For arrival x and each k=1,...,5, check earlier x±2^k and verify the apex difference. The witnesses above are the first arrivals for their indicated (d,k) within that scan and restriction. Depth eight produced the three listed witnesses. No claim is made about unrestricted prime patterns or the existence of witnesses at arbitrary depth.

The exact observer conclusion concerns *moving normalized prime-gap blocks*. These blocks are not the original Gilbreath edge starting from 2, and a missed bit in this observer does not refute that conjecture.

Three archive lenses:
- [Darby two-shift projection](https://github.com/eliottcassidy2000/math/commit/c40356573cfd7a5a58d843e6a64e5dc55958972e) motivates holding an entire forward-link tail fixed rather than just a pair of histograms.
- [Finite phase margins versus decoding](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c) separates retaining signs from attaining precision on the apex.
- [The nonzero quartic second shell](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) suggests first isolating a single literal coordinate before considering arbitrary distributed alterations.

Atlas A01/A09: show exactly which named coordinate a quotient forgets. A prime-specific proof at the fixed edge still needs adjacency or magnitude control that rules out problematic propagation rather than merely adding comparison marks.
