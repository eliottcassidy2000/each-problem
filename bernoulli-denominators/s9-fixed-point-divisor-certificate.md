# S9 audit: a composite Sylvester successor does not certify a fixed point

[Archive S9](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f) gives the Bernoulli denominator chain 6→42→1806→1806. The chain is correct. Von Staudt–Clausen makes its finite certificate explicit: test d+1 for every divisor d of the even index. At 1806 the full list is 2,3,4,7,8,15,22,43,44,87,130,259,302,603,904,1807; the only primes are 2,3,7,43. This checks the other possible arrivals, not just 1807.

A composite successor n+1 does not by itself block new primes. For n=54, 55 is composite but the proper divisor 6 gives the prime 7, not dividing 54. Thus the actual invariant needed for a fixed point is the full divisor test together with the outgoing prime factors, not one terminal Sylvester comparison.

## Seminar transfer: exact state quotient for the dyadic inverse filter

For the [pure-dyadic Collatz prefix filter](https://app.slack.com/archives/C0CR5PHT4LR/p1798290363644429), all prefixes at time j with the same odd count a and c·2^(−j) mod 3^r can be merged for the strict slope version. Appending parity e applies y→(3^e y+e)/2 and updates a→a+e; keep counts on the merged states and test the two exact integer inequalities on each arrival. Every parity word is realized by exactly one start residue modulo 2^B, so the DP counts physical dyadic classes in the specified finite-horizon large-seed certificate. There are O(B²3^r) state updates and O(B3^r) counters, using arbitrary precision for the counters and integer comparisons. Equal-slope intercept tests need additional statistics if used. This quotient does not address the infinite horizon.

Gilbreath contrast: two absolute difference histories with the same residue can choose different signs at the next comparison. The dyadic state quotient works because the retained parity letter already specifies the entire affine branch. To do the same for a prime-gap prefix, the next sign needs a proven additional mark, or an adjacency restriction; this is not a seed certificate.

**Independent compressed replay.** At B=26 there are 149,339 nonzero states carrying 606,507 words; at B=30 there are 398,463 carrying 6,984,381 words. To build the inverse tables, start D₀=0. For each residue y mod 3^r and exponent 1≤e<B, reduce z=2^e y mod 3^r. If z≡1 mod 3, minimize e+D_(r−1)((z−1)/3); otherwise skip. Costs ≥B can be capped at B+1: they cannot satisfy any of the strict slope tests through B. This reduced table suffices because the tested inverse target satisfies y≡c·2^(−j) mod 3^r once a≥r.
