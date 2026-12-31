# S315 transfer: an empirical-entropy codec needs a real type register

Source: [S315 actual browser implementation](https://github.com/eliottcassidy2000/math/blob/ed9bf40270d6db76526a7e6a3f0226757636fbe4/04-computation/tc_demo.html). The file lists an 11-image benchmark but the live function tryOne records only estSize(data)=ceil(N*H_0(data)/8)+13, where H_0 is the order-zero empirical byte entropy. It tries transforms, not actual zlib/bz2/lzma compressors in the live estimator. Moreover loadImage rescales and produces grayscale for TC while comparing the canvas PNG; this is not a lossless encoding of the original uploaded file. This note distinguishes the advertised benchmark numbers from what the actual code measures; it does not claim those separate benchmark files are invalid.

## An exact obstruction to interpreting the displayed sizes as a codec

Fix N=16384 bytes (the actual 128 by 128 demo dimensions), alphabet size 256. For a string x let n_i denote its byte histogram and H(x)=−sum_i (n_i/N)log_2(n_i/N). There is **no injective binary encoder** of these strings with lengths
```
L(x) <= 8 ceil(N H(x)/8)+104
```
for all x, even allowing the receiver to know the exact output length externally. A fortiori no prefix-free or self-delimiting encoder satisfies it. Since the raw transform is always offered, the minimum displayed transform size only strengthens this impossible bound.

Proof: define the normalized maximum-likelihood (Shtarkov) mass
```
Z_N=sum_x 2^(-N H(x)).
```
Group strings by count vector. Restrict to 0<=n_i<=128, sum n_i=N, which is the central coefficient of (1+z+...+z^128)^256. This coefficient is maximal by symmetry and unimodality: convolution of symmetric unimodal interval-supported sequences preserves those properties, as each is a nonnegative linear combination of centered interval indicators whose convolutions are trapezoidal. Thus the number of such count vectors is at least 129^256/32769>2^1776.

The total weight of a fixed count vector is
```
(N! / N^N) product_i(n_i^n_i / n_i!).
```
Use 0^0=1. The elementary Stirling bounds give N! >= (N/e)^N, and for 1<=j<=128, j! <= sqrt(2 pi j)(j/e)^j exp(1/(12j)) < 32(j/e)^j. The last inequality follows by monotonicity in j and evaluating the upper endpoint. Therefore every count vector in this bank has weight at least 32^-256=2^-1280. This yields Z_N>2^496. Byte rounding and the 13-byte overhead imply
```
sum_x 2^(-L(x)) >= 2^-112 Z_N > 2^384.
```
For a prefix-free code this contradicts Kraft's inequality. Even without prefix-freeness, an injective code has at most 2^l outputs of any bit length l and its longest allowed length is at most 8N+104; hence sum_x 2^-L(x)<=8N+105<2^18. Contradiction again.

Consequently the actual empirical entropy display cannot be a universal lossless byte stream with only 13 bytes of overhead. The proof isolates the necessary histogram/type metadata, not merely transform selection. It applies with no assumption about PNG's optimality.

## A valid corrected codec principle
For each reversible transform on the *same exact pixel format and dimensions*, choose an actual injective backend with explicit format and output length boundaries. Encode the transform/backend choice as a self-delimiting tag, plus whatever dimensions and pixel format are necessary. Decoding maps the backend output through the inverse transform. Comparing actual byte counts after all metadata is then a fair experiment. For K transforms, a prefix-free base compressor, and uniform N-bit input, the untagged oracle wins by at least s bits on at most K*2^-s of inputs by a union bound over the K bijections; adding a tag of ceil(log_2 K) bits restores the usual 2^-s bound for an actual prefix-free combined codec. This counting bound does not prevent substantial real gains on structured data.

Three archive lenses: [S314 residual-vs-conditional entropy](https://github.com/eliottcassidy2000/each-problem/commit/929ff9d1a1f80fd8fabf48ac9e44ddf2efba7e1a) distinguishes empirical distributions from conditional code length; [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) keeps the observer's chosen coordinates; [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) illustrates the cost of naming a physical mark. The actual math result is a sharp kind of pigeonhole obstruction across all input types, not a critique of the existence of profitable transform codecs.
