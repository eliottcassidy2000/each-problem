# S276: positive binomial expansion and exact repetition threshold

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/SYNTHESIS.md).

For fixed target H and k distinct named apexes, preserve the unambiguous decomposition into nonneutral cores and ordered neutral singleton reservoirs. Group skeletons by essential spine length s and number r of reservoirs, and denote their multiplicities by c_(s,r)≥0. A skeleton produces exactly binom(m−s+r−1,r−1) named words at spine length m≥s, by weak composition, and none for m<s.

**Consequence.** The minimal denominator of the exact spine-length series is (1−z)^R where R is the largest r with a nonempty skeleton class. The numerator evaluated at z=1 under this denominator is Σ_s c_(s,R), since smaller-reservoir contributions vanish there and maximal ones add positively. In particular the eventual named-word polynomial has degree precisely R−1, with leading coefficient Σ_s c_(s,R)/(R−1)!. A bound on k alone need not attain that degree.

There is also an improved initial stabilization test. Extend each generalized binomial as a polynomial in m. For m<s it agrees with the true zero count precisely throughout s−r+1≤m<s (and not below this interval). Therefore the full eventual polynomial is valid at least from max(0,max_(c>0)(s−r+1)), potentially earlier than the maximum core size. At smaller m, canceled polynomial tails may coexist: r even supplies a negative false tail below that threshold, r odd a positive one. The signed correction is itself computable from the same finite table, so the exact last exceptional spine order follows without synthesizing longer words. This is an exact pulse-and-tail decomposition of a **known** target core set, not a way to make that set nonempty.

The two marks (s,r) distinguish a big core with large neutral freedom from a shorter core with few reservoirs. This is the named-apex counterpart of S266’s subleading core-size read and the S274 distinction between an unmarked second moment and named probes. It does not turn neutral growth into Chan–Pak interval coverage.
