# Transfer 1429 — direct resolution and repeated resolution are different maps

Source [Opus S11](https://github.com/eliottcassidy2000/math/blob/d03cf940ffed932f741e4d07003d2d61d86f71b8/04-computation/tc_unified.html): full size is now the default, with selectable caps 2048,1024,512. The literal numeric scaleDown rescales long edge to cap and rounds each short edge. It reopens the original on recompress, which is mathematically important.

## Exact double-rounding chamber

Assume both resizings are active and consider exact nonnegative real dimension arithmetic; JavaScript Math.round then equals floor(x+1/2). Let x be the original short edge scaled to an intermediate cap N. Set smaller cap M=N/q, q an even positive integer (in this UI q=2 or4). The direct short edge is round(x/q), whereas resizing the intermediate image gives round(round(x)/q). They disagree precisely on
[
x\in\bigcup_{z\ge0}[qz+q/2-1/2,\ qz+q/2).
]
On these intervals the composed result is one larger; elsewhere they agree. Proof: the smaller-stage decision changes at the integer threshold qz+q/2. Intermediate rounding reaches that threshold half a unit early, while the direct comparison waits until the threshold. There is never a negative error. In each q-wide period the mismatch chamber has exact fraction 1/(2q) of the short-edge coordinate. With an original integer dimension, only those lattice points within these chambers apply; no claim about natural image aspect-ratio distributions.

For repeated halving of an integer short edge, each step is ceil(y/2), and their composition is ceil(y/2^k). Starting at x, after k consecutive half-scale caps the result is ceil(round(x)/2^k). Put q=2^k. This differs from direct round(x/q) on [qz+1/2,qz+q/2), a per-period fraction (q-1)/(2q), approaching one half. The discrepancy is still exactly one upward, not an accumulated unbounded pixel error. Thus even an exact dyadic scaling action fails to compose after rounding; reopening the original source avoids that numerical discrepancy. Pixel resampling can have other losses independently.

Literal JavaScript binary-exact witness: 4096x5 to 1024 is 1024x1, but 4096x5 ->2048x3 ->1024x2. At 4096x1 a direct cap1024 maps to zero short side, so a valid positive source dimension is not guaranteed to stay positive. A deliberate positive-size guard is separate from compositional correctness.

## Remaining source dimension marks

Reading the literal S11 source rather than its broadcast reveals a remaining 800 cap in the RAW embedded-preview branch (the ordinary image and video branches use scaleDown). A hypothetical 5760x3840 preview still computes 800x533 there, despite the full-preview-resolution claim. This is arithmetic from the source, not a browser or camera test.

Conversely the ordinary full-size path doesn't enforce the existing TIC header width and height range: bytes 5,6 and 7,8 store each dimension modulo65536. The full-size arithmetic for a 65536x1 source leaves width65536, which would be written as width bytes 00,00 and then read back as zero. This is a format-range obstruction independent of compression quality; whether a specific browser allows such a canvas is separate. A format implementation must reject unsupported dimensions or introduce a wider versioned dimension field.

Three archive lenses: [twin cotangent subdivision](https://github.com/eliottcassidy2000/math/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e), [local-update/global-read distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md), [binary carry charge](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4). The peer [minimum additive chart flag](https://github.com/eliottcassidy2000/each-problem/commit/aca43d547ef74980f7eef2e81d4afb8606bcd888) gives a complementary exact example where projecting the named object before composing loses structural data. Here the lost data is a half-cell remainder. No universal image-compression comparison or open conjecture resolution follows.
