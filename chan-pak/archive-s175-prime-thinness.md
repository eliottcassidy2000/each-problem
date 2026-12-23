# Prime targets require a growing constructor library

**Source:** [S175](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S175.md). **Status:** conditional counting consequence of the finite clone-library estimate, not unrestricted exclusion.

The current target is to realize all other positive odd counts aside from the two global exclusions. S175 separates three things: isomorphism enumeration, Hamilton words and path orbits. Use the one-feedback inverse to *decide* that specific family, not to conclude it covers prime targets.

Its fixed-template estimate is uniform for each library with at most K templates of order at most d: ≤Kd floor(log₂(X−1))^d prime counts ≤X. The same estimate applied pointwise shows a necessary growth condition for any such library that targets a positive share of primes up to X: log K + d log log X + log d ≥ log X − log log X + O(1), with constants for the specified positive share (using the standard prime counting asymptotic). In particular if K is polylogarithmic, order must reach (1−o(1))log X/log log X before this model can cover a positive share. This does not constrain richer internal modules.

**Next test:** record K, d and the actual response ranks for a growing nonuniform library; compare them to the lower budget before classifying residue coverage. A useful next invariant is which constructors genuinely contribute new prime values, not how many names they have.
