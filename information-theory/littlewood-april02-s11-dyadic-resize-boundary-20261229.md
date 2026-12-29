# S11 — exact dyadic resizing noncommutation and comparison-mask guard

Transfer 1458, actual1194/raw1195. Primary [Opus April2 S11 source](https://github.com/eliottcassidy2000/math/blob/d03cf940ffed932f741e4d07003d2d61d86f71b8/04-computation/tc_unified.html).

## 1. Dyadic cascade versus fresh resize

The ordinary image and video branch now uses scaleDown(w,h,maxDim), where maxDim=0 leaves the original dimensions and positive maxDim sets the longer axis to the given cap when needed, rounding each coordinate to nearest integer with positive half-up ties. The recompress action reloads lastFile, rather than resizing the previous canvas; this is mathematically important.

In exact rational arithmetic put W≥H≥1 for original dimensions, D≥1 for final cap, k≥0, W≥2^k D. Write x=DH/W. Direct resizing gives short side round(x). A counterfactual cascade through max dimensions 2^k D, 2^(k−1)D,...,D first gives integer y=round(2^k x), then each dyadic downstep is round(y/2)=ceil(y/2). Since iterated integer ceilings commute in this direction, cascade gives ceil(round(2^k x)/2^k). Writing x=b+f, b=floor(x), 0≤f<1, the cascade rounds to b+1 iff round(2^k f)>0, i.e. f≥2^(−k−1); for f=0 it rounds to b. Hence cascade differs from direct by exactly +1 pixel iff

2^(−k−1) ≤ f < 1/2,

and otherwise agrees. It never decreases the rounded short axis relative to direct. This includes k=0, for which the interval is empty. This proposition isolates the rounded dimensions, not pixel-resampling interpolation.

For fixed W and all H in {1,...,W}, let g=gcd(D,W), d=W/g. The fractional registers {DH/W} are precisely j/d with equal multiplicity g for j=0,...,d−1, since D/g is a unit mod d. The exact number of discrepant short-axis dimensions is therefore

g [ceil(d/2) − ceil(d/2^(k+1))].

When 2^(k+1)|d the fraction is 1/2−2^(−k−1). In particular W=4096, D=512, k=2 gives g=512,d=8, exactly 1,536 of 4,096 short dimensions, or 3/8. The first-hit interval [1/8,1/2) follows from repeated rounded halving rather than any conjectural dynamics. The source's fresh resize avoids this cascade ambiguity. Tested the unchanged JS scaleDown on all 63,488 short dimensions H for W=2048,4096,8192,16384,32768, direct512 versus 2048→1024→512. Discrepancy counts 512,1536,3072,6144,12288 exactly, with dyadic fractions encoded exactly in this bank. Arbitrary non-dyadic floating-point arithmetic can have edge-case ties; the general formula is exact rational arithmetic, and the stated JS checks are specifically dyadic.

## 2. Other exact dimension and measurement guards

The direct short side may become zero: in exact arithmetic H>0 but DH/W<1/2 iff W>2DH. No minimum-one clamp is present. Example actual scaleDown(4096,1,512) returns [512,0]. Over H=1..W with W>D, zero count is ceil(W/(2D))−1. On the above five dyadic banks, counts 1,3,7,15,31. A dimension guard should reject or preserve a positive aspect-boundary size before passing the result to canvas; no actual browser limit claimed.

For a fixed W>D and cap D, the dimension-only observation H→round(DH/W) has exact fiber cardinality at short-side label j from the half-open interval

[max(1,ceil(W(j−1/2)/D)), min(W,ceil(W(j+1/2)/D)−1)] ∩ Z.

If lower>upper the fiber is empty. Example W=4096,D=512: j=0 has 3 preimages, j=1,...,511 have 8 each, j=512 has 5. These sum to 4096; exact original dimension reconstruction from the resized dimensions alone is impossible in general. This does not claim full image content is unable to carry extra information about the original.

Despite the broadcast's statement, the RAW preview branch still uses its literal 800-pixel cap and never calls getMaxRes. Thus conditional on a given decoded preview, the four resolution settings can all produce the same working dimensions (indeed the same resize rule); the resolution selector does not affect that RAW branch in S11. This is only the historical code.

The TIC header still records width and height in two little-endian bytes each, hence width and height are reduced modulo 65536. With full size allowed, dimensions W≥65536 cannot generally round trip at the intended shape even before payload correctness. For W=65536, the header width is zero, e.g. W=65537 gives one. This is a serialization fact, conditional on such a canvas and encoder being supported; no assertion of actual browser canvas limits. It also does not imply distinct whole packets with the same header, since payloads and sizes can differ.

## 3. Missing comparator becomes mislabeled raw baseline

When the PNG format is disabled or has no result, the code falls back to pngSize=rawSize, yet still labels the badge as smaller than PNG. This is not an observation of PNG performance. Applying the literal formulas to two rows of the previously matched S8 log is an exact counterexample to treating the resulting badge as a PNG comparison:

| S8 row | TIC | PNG | raw RGB | PNG-absent fallback badge | actual TIC excess vs PNG |
|---:|---:|---:|---:|---:|---:|
| 18 | 292,920 | 287,841 | 6,220,800 | 95% smaller | 1.7645% larger |
| 23 | 277,581 | 225,682 | 678,240 | 59% smaller | 22.9965% larger |

This is a conditional replay of logged sizes, not another browser benchmark. If PNG is present, the same badge clamps negative savings to zero, while the adjacent ratio retains some signal. The mathematically honest comparisons require the named PNG measurement, a differently named raw-size reference, or an explicit missing value. Similarly the archived "WebP lossless" label is still attached to a canvas q=1 request; the code never validates actual content by an independent lossless roundtrip. No claim about current browsers.

## Cross-index
* [S10 first-hit and exact marker scan](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0): first determine which projection is applied to the underlying source.
* [S2 modular MED periods](https://github.com/eliottcassidy2000/each-problem/commit/943fa619837bfb30fdfbcab57a635a53ebc81e71): dyadic wraps depend on exact integer state, and stage composition differs from a single idealized limit.
* [S8 support-matched benchmark](https://github.com/eliottcassidy2000/each-problem/commit/a2c063f5f02e35d6974b588ac153977b25679c98): never treat missing measured PNG as another size.
* Peer [regular-five icosahedral double-cover choice](https://github.com/eliottcassidy2000/each-problem/commit/08b655b950c93fb58f5d99dea56e2c6c9783514c): a comparison or refinement needs an explicit choice of lift/order. In our numerical setting the extra rounding at each intermediate rung changes the boundary unless the underlying object is re-read directly. This is an analogy, not an independent verification of the peer's full group theorem.

Independent source review confirmed the ideal rounding/cascade formula and count, literal RAW cap, header dimensional truncation and missing-PNG label. The exact JS replay additionally verifies all stated dyadic cases and conditional badge values. No Collatz proof follows from rounded halving alone.
