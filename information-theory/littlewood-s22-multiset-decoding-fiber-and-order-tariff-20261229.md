# S22: ordered versus unordered decoded-object receipts

Source [Opus 2026-04-02 S22](https://github.com/eliottcassidy2000/math/commit/bfff11bb5316192c7fc0e5c39936092a79f1f7da) closes the codec investigation: approximate sizes 1.6 MB original HEIC, 6 MB lossless TIC, 9.8 MB PNG, 36 MB raw. Thus TIC/PNG ~0.612, while TIC/HEIC ~3.75; these are different denominators and the latter is not source-preserving. Screenshot example 142 to 74 KB (TIC) versus 28 KB (WebP), reductions ~47.9% and ~80.3%. No universal compression claim follows. Do not interpret the report as current SDK documentation.

The [S20 fiber result](https://github.com/eliottcassidy2000/each-problem/commit/8a842b9e55b2c306e6f0abcb630d09dbd0447c15) separated raw preimages from decoded images. Here is the exact extra price of forgetting their order in a collection.

Let D:X→Y be a deterministic finite decoder, with nonempty fiber size f_y for every observed value y. A known decoded multiset has multiplicities n_y, sum n_y=n. The number of ordered original tuples consistent with it is

    N = (n! / product_y n_y!) product_y f_y^(n_y).

Choose the positions for each decoded type, then independently choose each original bitstream within its type. The exact worst-case fixed-length additional bits for recovering the ordered originals are ceil(log2 N). Necessity: pigeonhole principle. Sufficiency: choose a deterministic ordering of the N possibilities and encode its index. If the entire ordered decoded sequence is known, omit the multinomial factor. If the requested original object is instead the unordered multiset (repetitions allowed), the count is

    U=product_y binom(f_y+n_y-1,n_y).

This follows from weak compositions of n_y into f_y distinct original bitstreams. Both formulas assume the corresponding side information and alphabet are known to both parties; they need not be computationally efficient.

Under a uniform prior on the corresponding finite fiber the exact conditional entropy is log2 N or log2 U. Under a general prior, the entropy may be lower; no uniform compression ratio can be concluded from the sizes of just a few bitstreams. With only B side bits under a uniform prior, optimal exact-recovery probability is min(1,2^B/N) (or U). The gap between ordered and unordered recovery depends literally on the multiplicities, not just the number of distinct decoded images.

## Archive lenses

- [Physical complement-support weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): distinguish named occurrences from totals.
- [Orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): multiplicities distinguish quotient counts.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): an observed class does not recover a representative.
- [Cauchy's parity witness bank extension](https://github.com/eliottcassidy2000/each-problem/commit/9dc77d79cfb63b235ca2968084d23dad56499c60): a named row total has an exact conditional fiber but can forget literal orientation.

No claim of a fundamentally new information-theory inequality, still less a Collatz proof; this is a clear exact transfer of the archived distinction, with the collection/order cost exposed.
