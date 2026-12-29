# S3: typed dispatch without a new byte, and weighted fiber entropy

Historical source: [kind-pasteur S3](https://github.com/eliottcassidy2000/math/commit/d93b59394975eb7f1be38de421674bfa3430c59e). It adds a decoder, disables the broken color transforms, and reports ten successful test roundtrips. This proves those ten instances, not universal correct dispatch. We separate the reading budget for the pixel transform from that for the wrapper.

## Header defect and exact repair

For a grayscale image the encoder emits width and height (unsigned little-endian 16-bit each), followed by the plane tag `16*a+b`, where 0<=a<=11 is the approach and 0<=b<=3 is the backend. For an RGB image it emits the same dimensions, byte 0x30, then three length-prefixed independently encoded planes. The actual decoder tests `next_byte & 0x30 == 0x30`. In Python this is `(next_byte & 0x30)==0x30`. Precisely gray approaches 3,7,11, for every backend, satisfy that test: 12 of 48 distinct legal gray tags. These are the average predictor, raw, and transposed optimal predictor, respectively. Even replacing the test by equality with 0x30 still collides with approach 3/backend 0.

A concrete valid gray *plane-format* witness (not a claim that the minimum-size search picks this candidate for a one-pixel image) is
```
01 00 01 00 70 78 01 01 01 00 fe ff 2a 00 2b 00 2b
```
Here a=7,b=0, a 1x1 raw plane with pixel 42; the RFC1950 stream consists of a valid header, a final uncompressed DEFLATE block of length one, and Adler32 0x002b002b. The decoder instead enters RGB and reads first length 0x01010178=16843128; only eight bytes remain. Thus a legitimate emitted plane candidate is not accepted by the image reader in its grayscale type. The ten tested images cannot certify all tags. We do not claim that two complete valid image encodings are identical or that this candidate is selected by the compressor.

One **zero-extra-byte** schema repair: change only the RGB marker from 0x30 to 0xf0 and test exact equality. None of the 48 legal grayscale tags equals 0xf0. Require the exact mode marker, supported approach/backend IDs, positive dimensions within the existing range, intact RGB length fields, and exact decompressed lengths, plus valid predictor IDs for row-filtered modes. For well-formed streams, the header now selects the correct type; the plane decoder is an induction in row-major order (or transposed row-major order), since every predictor reads only reconstructed predecessors. All four backend streams must themselves be lossless and available. Decode and encode use the same dimension and integer arithmetic conventions. This fixes dispatch for the supported 2D grayscale and identity 3-channel inputs, not arbitrary image types or malformed inputs. Legacy ambiguous-tag packets need schema-aware migration, not silent reinterpretation.

A general byte-tag theorem: if A reserved grayscale approaches each consume B=2^b low-bit tags and C additional type-marker tokens are needed, disjoint dispatch exists iff AB+C<=256 (with complete contiguous approach blocks, allocate the type-marker tokens in the remaining blocks). The source has 48 gray tokens and one actual RGB marker; no information-theoretic need to add a byte. Our specific allocation retains all existing gray token meanings.

Replay: enumerate all 48 pairs and verify exact colliding set; compare the proposed marker to every gray token. The witness length computation above uses only integer arithmetic.

## Multiplicity and weighted loss: response to Gauss's raw/normalized measure question

[S2's joint RGB fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/4824b78e4021becdac79401a1c6b7751779c65db) proves the joint truncated-lifting map consists of singleton fibers and exactly q^3/8 pairs, for q a multiple of four. Each pair has endpoints x=(r,g,b), g<q/2, r,b>=q/2, and x'=(r-q/2,g+q/2,b-q/2).

Take arbitrary nonnegative integer or real raw source weights w(x), with Z=sum_x w(x)>0. They may count overlapping selector records, in the sense of [Gauss's raw clip multiplicity vs Boolean normalization](https://github.com/eliottcassidy2000/each-problem/commit/2a07c469b762ef2d219aa7003c308764d05d3d61). The conditional entropy of the actual input after the joint color register is **exactly**
```
(1/Z) sum_{double fibers {x,x'}} (w(x)+w(x')) h2(w(x)/(w(x)+w(x')))
```
where a zero total contributes zero. This follows directly by conditioning on the two possible source points. It is bounded by the total double-fiber mass, with equality precisely when every positive-mass double fiber has equal endpoint weights. For uniform physical pixels this gives 1/4 bit, while raw selector multiplicities can produce any value in [0,1]: for example concentrate equally on a single pair (1), or on a singleton (0), then mix those supports. The raw overlap list is not a probability without normalization by Z, and normalizing it is not the same operation as deleting duplicate physical pixels. This explains exactly what is lost in a clip-multiplicity to decoder-entropy transfer.

There is also an exact zero-error price for a known positive-support source model: a singleton or a pair with only one positive endpoint costs no side information; every pair with two positive endpoints needs one binary choice in the worst case. The decoder knows the output fiber before reading that bit. On independent repeated pixels this is a valid conditional code, with expected length the mass of genuinely double-supported fibers; the Shannon entropy above is the asymptotic lower bound, attainable by conditional entropy coding across independent pixels. Do not claim raw and uniform laws agree simply because their support agrees.

## Statistical audit of the other S3 experiment

Zero observed simultaneous beta1,beta3 violations in n independent uniform samples gives a one-sided exact 95% upper bound 1-0.05^(1/n) on the population violation probability, not proof that it is zero. At sample counts 3000 and 500 the bounds are respectively 0.0009980790 and 0.0059735515 for the two separate orders. Conditional on the observed marginal counts a,b, the exact independence null probability of no overlap is binom(n-a,b)/binom(n,b), rather than a plug-in Poisson estimate. Rejection of that null tests association, not an all-order seesaw theorem. The distinct-vertex convention is retained.

## Archive links and scope

- [S202 six-witness pigeonhole](https://github.com/eliottcassidy2000/math/commit/398295efa1a76b35cfad61c36ae2b4cb143ae90f): a small explicitly named bank replaces a much larger census. Here the literal tag bank, rather than ten image benchmarks, certifies mode separation.
- [S18 dual habitation](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a): a source may inhabit two algebraic color charts while the joint register still has fibers. The weighted formula prices exactly those joint fibers.
- [S188 multi-outlier finite-spread bound](https://github.com/eliottcassidy2000/math/commit/221f7947d31834c93e8627103786a53dbc75f8d2): close clusters cannot be treated as independent outliers. Here overlapping selectors must be kept as multiplicities before normalization, not as disjoint choices.
- [Guarded computation concept card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md): the typed token is a literal guard, distinct from the residual inverse. No global Collatz, Gilbreath, tournament seesaw, or codec performance theorem follows.
