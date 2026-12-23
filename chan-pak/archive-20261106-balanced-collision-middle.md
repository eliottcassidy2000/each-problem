# A balanced collision can be indexed by its middle, not by two independent ends

[Reviewed S84, THM-4890 with MISTAKE-730](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c) bounds the difference of the carry-corrected outside lengths by one for each collision in the specified reduced words. This is a necessary shape, not a linear-energy proof.

Fix the total carry-corrected outside length t. Nonnegative integers A,S satisfying A+S=t and |A−S|≤1 have just one possibility for even t and two for odd t. In the odd case the two length assignments are exchanged by the source's converse involution. Thus the outside-length part of any collision audit can be stratified by a single t and one orientation bit, rather than by all length pairs. The actual prefix/suffix *words*, the middle-run data, and the physical carry correction still have to be retained. In particular this reduction does not make collision classes independent, nor convert the sampled Poisson-pair constant into an asymptotic theorem.

**Next test:** count actual collision witnesses at each t with the same exact reduced-word convention, then compare the resulting size-biased fiber tail with the preceding S83 certificate.
