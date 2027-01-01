# Guard switch at the sharp 117-target cluster: 31 is the least sufficient single extra prime

2027-01-01. [The 26-target guard-11 failure cluster](https://github.com/eliottcassidy2000/each-problem/commit/1ddf36573dfed6080c21bf1ca6e7251927d470f3) lies on [11660789,11660906). Keeping the exact same phase-free-entry/exit half-gap band and 500-gap collar model, we tested each single extra prime up to 53 on the whole 117-site block, as well as the joint 11,23 bank.

Every prime 11,13,17,19,23,29,41,47 fails already at 11660789. In particular 31 is the LEAST additional prime sufficient alone on this entire named block. The complete passing stdout bank:
```
31: PASS 11660789 11660906 216 11660879 136433 5583595 5110555
37: PASS 11660789 11660906 216 11660879 88447 3744688 3484125
43: PASS 11660789 11660906 193 11660860 47308 1900116 1722247
53: PASS 11660789 11660906 193 11660860 50058 2014874 1832962
11,23: PASS 11660789 11660906 187 11660852 9144 490330 467296
```
There is no monotone ordering of individual extra-prime sufficiency by prime size, since 31 passes but 41 and 47 fail. The union-of-guards bank is monotone under adding guards, a separate notion. 11 and 23 each fail, but jointly pass; 31 alone passes.

Replay uses [the original C++ compiler](https://github.com/eliottcassidy2000/each-problem/blob/4ff0c8dce2846c5fab597ee8718ba1e40d73d670/gilbreath/cauchy-free-entry-single-53-block-13631488-13893632-20270101.md), replacing G=5565 by G=105*p for the single prime p or G=26565 for 11*23, and forward residue y=x+2*g conditional subtraction by y=(x+2*g)%G. Keep the original bad-only fail-fast condition. All target intervals are remote, so exceptional allowances for initially small primes are irrelevant.

**Combined certificate:** use guard 11 on the outside of this cluster in [11534336,16777216), as proved by the [exact full scan plus independent right-hand suffix](https://github.com/eliottcassidy2000/each-problem/commit/1ddf36573dfed6080c21bf1ca6e7251927d470f3) and earlier consecutive blocks; use guard 31 on the 117 cluster targets. Thus every target in the last 5,242,880 (=5/16 of 2^24) is binary at row 238 using just ONE named additional prime per target. Equivalently the common guard bank {11,31} suffices throughout these local collar certificates, as does {11,23}. This is a finite switched-guard certificate, not a uniform rule for arbitrary target indices or a proof of Gilbreath. Neither the actual prime sequence nor earlier targets are claimed to fail.
