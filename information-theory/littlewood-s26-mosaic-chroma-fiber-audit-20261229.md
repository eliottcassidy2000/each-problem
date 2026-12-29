# S26: exact chroma subsampling fiber, lossless-stratum benchmark audit

Historical source [Opus S26](https://github.com/eliottcassidy2000/math/commit/f707378e44b8ac0fc951459abba8537752978188), especially [v4 encoder](https://github.com/eliottcassidy2000/math/blob/f707378e44b8ac0fc951459abba8537752978188/04-computation/tic/mosaic_v4.py) and [final output table](https://github.com/eliottcassidy2000/math/blob/f707378e44b8ac0fc951459abba8537752978188/05-knowledge/results/mosaic_v4_final.out). The archive reports 26/31 wins and 47,452,214 versus 63,921,110 bytes of WebP-LL, but the selected pipelines include explicitly lossy 4:2:0 chroma subsampling. No private images were accessed; the original table's numerical columns and method identifiers suffice.

Exact selected-method partition:

| method | rows | wins vs WebP-LL | PNG bytes | Mos4 bytes | WebP bytes |
|---|---:|---:|---:|---:|---:|
| 420 | 17 | 16 | 93,208,737 | 47,131,291 | 63,597,836 |
| palette | 11 | 9 | 720,461 | 213,094 | 216,260 |
| raw | 3 | 1 | 294,284 | 107,829 | 107,014 |

The 420-selected rows account for 16,466,545 of 16,468,896 total saved bytes (99.9857246%). On the 14 non-420-selected rows the ratio is 320,923/323,274=.9927275314, just 0.727% savings, 10 wins. This is a **selected stratum**, not a rebenchmark of a lossless-only portfolio on all 31 rows. No best lossless-alternative sizes on the 17 excluded rows were supplied. The full-image selector stores lengths of candidate payloads and chooses their minimum; it is not itself evidence of a self-describing interoperable, decoded and roundtrip-tested format. Even for the palette branch, 65536 accepted by the preliminary inequality exceeds the uint16 count header's range; the branch raises and is caught, not a working 65536-color format.

## Exact lost-information fiber (finite RGB domain)

The source's G, (R−G) mod 256, (B−G) mod 256 transform is bijective per RGB pixel. The 420 pipeline keeps G at full resolution, but crops each chroma plane to even dimensions and takes the floor of the arithmetic average of each 2×2 block, since the nonnegative mean is cast to uint8. Prediction/compressor can preserve this reduced representation, not the discarded values.

For one chroma block with output a in 0..255, define F(a)=#{(x_1,...,x_4) in {0,...,255}⁴: 4a<=sum x_i<=4a+3}. Inclusion-exclusion over variables exceeding 255 gives

    F(a)=sum_{j=0}^4 (-1)^j binom(4,j)
         [binom(4a+7-256j,4)-binom(4a+3-256j,4)],

where binom(k,4)=0 for k<4. This is the difference of cumulative weak-composition counts. Exact convolution of four 256-entry unit arrays checks all 256 values and total sum 2^32. Its unique maximum is F(127)=44,738,051; F(0)=35, F(128)=44,725,865, F(254)=69, F(255)=1. Thus at the maximum the two independent chroma blocks have F(127)² preimages and demand ceil(2 log2 F(127))=51 supplemental fixed-length bits for one 2×2 RGB block with G and means known. This is worst-case over the full finite domain, not a typical photograph.

If image dimensions are h,w and b=floor(h/2)floor(w/2), the complete reduced-representation fiber has exact cardinality

    256^{2(hw−4b)} product_{blocks B} F(a_B)F(c_B).

The first factor is due to the unobserved odd bottom/right fringes. This formula assumes the full source RGB domain and known decoded reduced block means (not merely a byte count or the event that this encoder won a portfolio contest; conditioning on winner can restrict the domain). The bits to recover the original RGB are the ceiling of the logarithm of that cardinality. Proof is the bijective color transform and independent disjoint physical blocks. Under uniformly random RGB, one chroma mean has entropy 7.2504658892 bits, hence the conditional entropy of the original pair of four-byte chroma blocks is 64−2H=49.4990682216 bits. The source need not be uniform; the fiber count is exact regardless of distribution.

Three archive lenses: [partial bit codewords](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e), [four-column extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [marked overlap accounting](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Directly extends [S20 raw fiber](https://github.com/eliottcassidy2000/each-problem/commit/8a842b9e55b2c306e6f0abcb630d09dbd0447c15) from coordinate quantization to a block sum constraint. No claim of lossless superiority on all 31 samples or actual reconstruction of private photographs.
