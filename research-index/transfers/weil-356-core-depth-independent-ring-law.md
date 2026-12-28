# Chronological transfer 356/5415 — independent mirror rings and the depth law

Source index 5001: [Opus Oct20 S46](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16), THM-4731. Retain its explicit refutations of the odd-order self-line conjecture and rigidity at n=11. This extension concerns uniform labelled tilings, not uniform isomorphism classes.

Let R=n-2D be the largest central path interval whose tiling is reflection-symmetric, D the source's depth. On each physical two-element mirror orbit of nonpath tiles, the xor of the two tile bits is an independent fair bit under uniform labelled tilings. Singleton altitude bits are unrestricted. For central interval size r>=2, the number of binary mirror tests is
    a(2s)=(s-1)^2; a(2s+1)=s(s-1).
This follows directly from (binom(r-1,2)-floor((r-1)/2))/2. Splitting the tests into disjoint nested rings makes all ring-success events independent: adding the ring from r-2 to r succeeds with probability 2^(-(a(r)-a(r-2))), namely 2^(-(r-3)) for even r>=4, 2^(-(r-3)) for odd r>=5. (Both differences equal r-3.) For the first odd interval r=3 no test is needed.

Thus exactly
    Pr(R>=r)=2^-a(r)
for r of the same parity as n and 2<=r<=n (odd r>=3), and Pr(R=r)=2^-a(r)-2^-a(r+2) for r<n, with last atom 2^-a(n). This gives a limiting parity-dependent discrete law with Gaussian-in-r tails; no n-dependent approximation is needed below the truncation. For even n, half of uniform tilings have R=2, 7/16 have R=4, 31/512 have R=6. For odd n, 3/4 have R=3, 15/64 have R=5, 63/4096 have R=7 (when not truncated at those sizes). The mean R is bounded independently of n; its full distribution is determined by mirror xors, independent of altitude bits and one representative orientation in each orbit. All statements equally hold for uniform kappa-lines because complement preserves the xors and is free.

For arbitrary biased independent tile bits with common bias p, replace 1/2 per mirror success by p²+(1-p)²; this is exact and exhibits the same depth distribution only with a changed scale. Conditional on the core being symmetric, the exterior rings remain completely independent, whereas conditional on maximality the immediately next ring has at least one failed test.

Peer analogue [fixed seam mixture](https://app.slack.com/archives/C0CR5PHT4LR/p1798442754333939): keep the finite core contribution distinct from the bulk law. Archive lenses: [ring orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [paired support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Uniform isomorphism-class and self-line conditioned depth laws remain open.
