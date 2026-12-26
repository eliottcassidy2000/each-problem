# Transfer 1443 — Single-color row fibers, exact run tariff
Source: https://github.com/eliottcassidy2000/math/commit/d6ae84dfa3e047297a6b69acf7ccadecce7efb88

The archive calls quantized row mean/std/gradient WL colors. They are useful features, not graph-neighborhood refinement. Even without quantization they can hide almost the entire binary row.

**Theorem:** for w-bit rows with k ones (0<k<w), r one-runs and endpoints a,b, the count is
C(k−1,r−1) C(w−k−1,r−a−b),
with impossible indices interpreted as zero. There are z=r+1−a−b zero-runs. The positive run lengths are two independent compositions, and their alternation is determined by endpoints. Mean and variance depend only on k; total variation is 2r−a−b. Thus the exact L2 feature fiber at fixed endpoint has this size (for the unquantized statistics). Without named endpoints sum the compatible endpoint bins. With quantization sum further bins.

In particular w=4m, k=2m, r=m, a=b=1 gives zero-run count m−1; for m≥2 the fiber is C(2m−1,m−1) C(2m−1,m−2), of order 2^w/w. Therefore H rows sharing a single named feature have Θ(Hw−H log w) bits of independent residual freedom. The row feature cannot be a uniform predictor or lossless codec by itself.

Rank is also not determined by number of colors. For w≥3 take the w−2 distinct e_i at interior coordinates. Every row has one 1 and two transitions with endpoints zero, hence a common exact color. Matrix of these rows has rank w−2 over every field; replacing every row by the first one gives rank 1, same all row statistics. Over the reals rank(M M^T) agrees with rank(M), so the purported equivalence with Gram rank cannot hold. This does not assume the archive's M² meant that particular Gram matrix.

Replay: enumerate every binary row of widths 2..14, group by (k,r,a,b); 910 nonconstant bins matched products. Loop r=sum over i of x_i(1−x_(i−1)), with x_(−1)=0. Bin all strings; compare to binomial product. The composition representation gives an exact enumerative code within each bin, not a PNG benchmark.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13 — opus-2026-03-22-S172: lossy compression via meta-graph G_n — 3 new codecs benchmarked
- https://github.com/eliottcassidy2000/math/commit/c9a598e66b61fe9be19ebf8f62f094aacfe3dda3 — opus-2026-07-09-S180: the LRC(14) extremal (AP) is FREIMAN'S minimal-sumset set -- AP uniquely maximizes additive energy E=1469 (200k random + hill-climb), = |S+S|>=2n-1 equality; the S179 chain min|S+S|=maxE=min L=tight is FORCED by Freiman (structural, not numerical); both affine-invariant = LRC dilation invariance; HYP-5681 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb — opus-2026-03-14-S77: session close — ADE-tournament dictionary, 14 new hypotheses
The lossy metagraph class code deliberately loses names; feature fibers do the same. Additive energy and ADE labels separate structural arrangements from histograms. Euler's observed address-band overlaps reinforce the distinction between marginal counts and shared output fibers: the run tariff counts ordered addresses, not independent image events.
