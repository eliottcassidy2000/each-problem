# S32: adaptive Rice bitstream truncation is a literal collision, not a rate estimate
Transfer 1412 (2026-12-30). Pinned sources: [TGR1](https://github.com/eliottcassidy2000/math/blob/adb34bfb74a8d670afd1c4d660ab7beb0a5bfcbe/04-computation/tic/tic_gr.c), [TGR2](https://github.com/eliottcassidy2000/math/blob/adb34bfb74a8d670afd1c4d660ab7beb0a5bfcbe/04-computation/tic/tic_gr2.c), [archived GR2 benchmark](https://github.com/eliottcassidy2000/math/blob/adb34bfb74a8d670afd1c4d660ab7beb0a5bfcbe/05-knowledge/results/tic_gr2_bench.out). The nine TGR1 rows fail; TGR2 reports nine passes on the sampled crops. Those tests do not imply global reversibility.

## Theorem: two distinct 1×6 RGB pictures produce the identical 36-byte TGR2 word
Take grayscale RGB pixels with respective values
A=(124,0,124,0,124,0), B=(124,0,124,0,124,1).
Both color-difference planes are identically zero. In a width-one plane the MED predictor equals the preceding pixel, initially zero, and the gradient value is exactly that preceding pixel. The context bins for 0 and 124 are distinct (0 and 14), both initialized to average 4 and Rice parameter k=3. (The latter bin is 13+floor((124−100)/20)=14.) The first two green residuals are +124,−124, zigzag values 248,247. At k=3 their quotients are 31 and 30 respectively. Hence the first code is 31 ones, zero, 16-bit 248 (48 bits); the second is 30 ones, zero, three-bit 7 (34 bits). This common prefix already has length 82.

The actual buffer capacity is N+floor(N/2)=9 bytes=72 bits, and bs_wbit silently returns once capacity is reached. Therefore both green payloads are exactly the first 72 bits of their common prefix. For each zero difference plane the lengths are 4,3,3,3,3,3 bits, so each occupies three zero bytes including padding. Header 9 plus three length fields of 4 plus payloads 9+3+3 yields 36 bytes, fitting even the main routine's 36-byte allocation. No out-of-bounds operation is needed for this collision.

Full literal word (hex):
54 47 52 32 01 00 06 00 00 09 00 00 00 ff ff ff fe 00 f8 ff ff ff 03 00 00 00 00 00 00 03 00 00 00 00 00 00

Thus the executable logic cannot be simultaneously injective, total and lossless for arbitrary byte images. This is a source-level bit-exact derivation, not a claim to have compiled the C binary. The proof uses the reported source revision, not a vague entropy comparison.

## Two distinct repairs
TGR1 has an independent prefix grammar failure: gr_encode places the run word before the run marker, while decode_plane_gr expects the marker before the run word. Even the one-zero run begins with zero and is read as a nonrun event. Its escape branch writes 31 ones then zero for q≥32, but decoder's q≥32 condition is never reached on that word. A suitable prefix grammar must reserve escape q=31 for both sides, or use a distinct tag; runs must carry a tag before the length. A fixed 16-bit zigzag escape for run lengths is insufficient for unrestricted dimensions, so length must be separately bounded or use a self-delimiting integer code.

For TGR2 the syntax itself is uniquely decodable given a fixed context and k, because q=0,…,30 terminates with zero plus k remainder bits, while 31 ones followed by zero signals a 16-bit escape. Residual zigzag≤256 so 16 bits suffice. For 0≤k≤12 ordinary words have length at most 31+12=43 and escape words length 48; hence a 6N-byte plane allocation is a valid uniform capacity bound. The total container worst bound is 21+18N bytes, with checked arithmetic. A byte-plane raw fallback selected by an explicit mode tag can instead guarantee ≤N+O(1) payload bytes, by comparing actual complete encodings, not proxy entropy. Decoder needs checked input bounds, exact pixel length, terminal padding and failure on truncation (rather than returning zero forever). Also require checked dimension/payload-field ranges, multiplication and allocations. Neither a larger buffer nor a corrected run grammar alone repairs all of TGR1.

## Replay (Python)
```python
N = 6
first = '1'*31+'0'+format(248,'016b')
second = '1'*30+'0'+format(7,'03b')
assert (len(first),len(second)) == (48,34)
g = int((first+second)[:72],2).to_bytes(9,'big')
z = bytes(3)
word = b'TGR2'+bytes([1,0,6,0,0])
for p in (g,z,z):
    word += len(p).to_bytes(4,'little')+p
assert len(word)==36
assert word.hex()=='54475232010006000009000000fffffffe00f8ffffff0300000000000003000000000000'
```
The source-level derivation validates both input words; this small replay checks the complete common prefix and container.

## Connections
The recent S353 localized predictor update does not imply locality after the entropy coder: here an entire suffix is erased by a global buffer wall. The previous S347 contextual-mixture bound and S350b anchored edge distance are different kinds of lossless capacity certificates; neither replaces actual format bounds. The structural analogy to the marked cycle quotient is exact: omitting the named capacity/escape mark loses a distinction despite identical observed summary. No new benchmark or major conjecture resolution.
