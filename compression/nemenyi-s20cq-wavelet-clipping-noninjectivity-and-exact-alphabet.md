# S20cq: source-level packed wavelet noninjectivity and a sharp reversible alphabet

Read the actual [session log, phase 1 and 2](https://github.com/eliottcassidy2000/math/blob/6887717690362403520f3084e2616b51e656871d/00-navigation/SESSION-LOG.md#L16-L50) and [tournament_wavelet.py at the same commit](https://github.com/eliottcassidy2000/math/blob/6887717690362403520f3084e2616b51e656871d/04-computation/tournament_wavelet.py). Scope is this archived codec, not every listed compressor or its other production branches. The source claims an integer Haar-like lifting transform is reversible; that is true for its even-sized transform, but the actual packed coding pathway loses information.

## Direct counterexample to packed injectivity
For a constant 8-bit image x∈[127,255], at any positive number of dyadic levels where dimensions divide evenly, every detail band is zero and final LL is the original constant x. In compress_twt, LL is packed after np.clip(LL+128,0,255). Thus ALL 129 distinct constant images x=127,…,255 have identical packed LL bytes; all other bands and header are identical too. This is an exact collision in the actual packet, independent of backend (zlib/bz2). At least eight additional bits are needed to distinguish this fiber. The benchmark's "roundtrip" calls inverse on the raw integer coefficients, not on a decoded packet; it cannot detect clipping loss. Also the 2D routine truncates odd-sized row/column pairs to floor(H/2), floor(W/2) even though the 1D routine duplicates the last sample. An odd last row or column, e.g. two images differing only there, is lost at that level. Any compression wins that depend on these lost values are not demonstrated lossless wins.

## Exact scalar conditional alphabet
For integer samples u,v∈[0,M], let a=u+floor((v−u)/2)=floor((u+v)/2), d=v−u. The inverse u=a−floor(d/2), v=u+d is exact. At each a∈[0,M] the complete set of feasible details is the interval
−D(a)≤d≤D(a), D(a)=min(2a+1,2(M−a)).
For d≥0 the inverse constraints are floor(d/2)≤a and ceil(d/2)≤M−a, precisely the two bounds. Negative d interchanges the samples and preserves a. Thus the fiber contains exactly 2D(a)+1 pairs, and Σ_(a=0)^M (2D(a)+1)=(M+1)². The latter is also a literal exact conditional mixed-radix coding alphabet: use the pair's coarse a and detail rank d+D(a). For signed sample intervals shift both by the common lower endpoint before applying the formula; details are unchanged.

Uniform iid pixels give P(a)=(2D(a)+1)/(M+1)² and conditional uniform detail. Accordingly H(a)+E log₂(2D(a)+1)=2log₂(M+1), exactly. The coarse/detail decomposition introduces no inherent entropy gain on uniform random data; correlation can change the actual law, not this cardinality. Packing each band by fixed 8-bit clipped shifts is not a valid entropy-code implementation.

## Sharp separable 2D ranges and reversible repair
For a 2×2 block u,v,w,z, form row averages a=floor((u+v)/2), b=floor((w+z)/2), row details d=v−u, e=z−w. The source's four coefficients are
LL=floor((a+b)/2), LH=b−a, HL=floor((d+e)/2), HH=e−d.
All bounds are sharp on 8-bit inputs:
LL in [0,255]; LH and HL in [−255,255]; HH in [−510,510].
The first derives from actual averages, the last from two independent row differences of opposite extremes. Choosing rows constant at the two extremes gives the LH extremum, alternating columns with identical rows gives the HL extremum, opposite checkerboards give HH extrema. Consequently bit-exact static storage of each independent band needs at least 8/9/9/10 bits respectively (and preserving true signed values). Instead encode rows' detail ranks conditional on recovered row averages. An exact local inverse is: a=LL−floor(LH/2), b=a+LH; d=HL−floor(HH/2), e=d+HH; invert each row pair. Conditional detail rank encoding along this hierarchy gives a finite exact range and preserves every mark.

For arbitrary odd sizes, carry an unpaired last row or column sample unchanged into the coarse sequence (ceil rather than floor dimensions); store original dimensions and each level's actual band lengths; reverse the split without duplicating/deleting a payload sample. Apply the exact inverse on each complete pair, carry the unpaired one back unchanged. This is a mathematical repair specification, not a revised production CLI or new compression-performance replay.

## Exact audits
Exhaustively checked the feasible interval and scalar inverse for all 65,536 8-bit pairs. Exhaustively verified all 16^4=65,536 4-bit blocks' 2D inverse and sharp ranges [0,15], [−15,15], [−15,15], [−30,30]. The constant 127,128,255 packet collision follows directly by evaluation of the source's actual clipping expression (all three become 255), not by relying on compressor sizes. This is a counterexample to packed losslessness, not to the exact raw lifting transform.

Three older transfer lenses: [exact/noisy trace and marked local repair](https://github.com/eliottcassidy2000/math/commit/b4eabcb81636b4a3ef35f1556ec076a2a61be1b1), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [signed boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Like the fixed-spine cut correction, preserving the explicit signed detail is required before exact recovery.
