# Transfer 1396 — source ring predictor: exact three-parent stencil and shell-parallel decoding

Read [opus S341 commit](https://github.com/eliottcassidy2000/math/commit/3221f57f172263f1cc26a0e22a69fd31d9839254) and the actual [tic3.py](https://github.com/eliottcassidy2000/math/blob/3221f57f172263f1cc26a0e22a69fd31d9839254/04-computation/tic3.py), in particular _scan_ring, _predict_ring_pixel, encode scan 4, and _decode_planes scan 4. The source says ring scan is slow and implements eight candidate neighbor checks per pixel against a Python set. It inserts an entire ring into known only **after** calculating every pixel of that ring in both encoder and decoder. This is crucial: same-ring pixels are never parents. The following change preserves the source-defined predictions and stream order; no fresh benchmark or compiled codec patch is claimed.

## Exact marked parent stencil

For an H-by-W positive rectangle with source center (floor(H/2),floor(W/2)), let signed coordinates be (x,y) relative to that center and k=max(|x|,|y|). A parent is exactly a site in the image within Chebyshev distance one that has rank k−1. Lower ranks cannot be closer than one step. At k=0 there is no parent; the fallback is 128.

For k>0, let the x-step choices be {-sign(x)} if |x|=k and {-1,0,1} otherwise; similarly for y. Take their product, retain only actual image coordinates with rank<k. At least one coordinate is extreme, so there are at most three candidates, not eight. At a corner both coordinates are extreme, hence exactly one. Every noncenter has at least one inward parent because the rectangle contains the center. On a side at distance one from a corner, there are two parents unless clipped by the rectangular image; ordinary side interiors have three where not clipped. The construction works also for one-row and one-column images.

It is exact: any lower-rank neighbor must move inward on every extreme coordinate, while nonextreme coordinates may vary by at most one. Conversely the rank/bounds check guarantees every surviving candidate is a previously decoded pixel. The output predictor is floor(sum of these original pixel values / number of parents), precisely as in source. No order dependence inside the current ring is allowed.

## Exact incidence count for the centered odd square

For H=W=2K+1, shell k has 8k pixels. At k>=2 the four corners contribute 4 parent incidences; four sides each have two near-corner sites with two parents and 2k−3 remaining sites with three. Thus shell count is 24k−16. At k=1 all eight pixels have one parent, the same formula. Total directed causal incidences are

Σ_(k=1)^K (24k−16)=12K²−4K=3H²−8H+5.

This is the exact dependency graph edge count, not the number of candidate tests or compressed bytes. The original eight-neighbor loop prices many nonexistent dependencies. An independent exact replay compared the explicit neighbor stencil with the known-rank rule at all 44,100 pixels across all 400 positive rectangle sizes 1..20; the square formula also matched every tested odd square.

## Parallel implementation plan, retaining exact stream order

Precompute ring order and the 1–3 parent indices per pixel once, shared across channels. Encoder predictions may be gathered and summed for **all** pixels at once because the original image is available; take residual mod 256 and emit in the source ring-list order. Decoder reads these same residuals and advances one ring at a time, performing one indexed gather, integer sum/divide, residual addition and scatter over that entire ring. Each ring is internally independent. This uses O(HW) work and precompute storage or a rolling O(H+W) parent bank, and has exactly Kmax+1 shell rounds (Kmax=max distance of the four image boundaries from the center), with the center as the first. There is a length-Kmax dependency path following inward extreme-coordinate steps, so no fewer rounds are possible *for direct evaluation respecting this dependency graph*. This is not a lower bound on every alternative algebraic decoding algorithm. Actual vectorized runtime and peak memory need profiling.

The surrounding line-based Sub scans could also use a deterministic primitive direction v=(a,b). Their line count on a rectangle is exactly HW−max(0,H−|a|)max(0,W−|b|): the directed v-edges form disjoint path chains, so chains=sites−edges. Header cost and actual residual sparsity therefore depend on the primitive integer slope, not merely its real angle. The [prior directional disk residue theorem](https://github.com/eliottcassidy2000/each-problem/commit/06b533b03ccba3b66db9e1bf3ccbf48912fb32f4) gives a further exact boundary distinction at equal Euclidean direction length; neither formula estimates backend compressed byte counts.

## Three archive bridges

- [Two-tier CRT residual generation](https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a): generate actual viable sites, not all candidates. The three-parent stencil is the physical equivalent for the ring.
- [Goldbach/Lemoine marked parent bridge](https://github.com/eliottcassidy2000/math/commit/c08b780f5e774213fded6552fea4f4fa229cc730): preserve named parent edges before aggregating counts; the shell incidence law is exact only with the inward rank mark.
- [Deep-layer vs top-layer separation](https://github.com/eliottcassidy2000/math/commit/95b2007f4d7a0e034b75ab19088978ace67a897b): isolate the genuinely sequential boundary from independently solved inner levels; here a shell is parallel, while the inter-shell schedule is sequential.

Atlas [guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) insists on named causal marks. The peer's [boundary-only GLn piece dictionary](https://github.com/eliottcassidy2000/each-problem/commit/031741292261004753b70c99e27780c8f375b877) similarly uses a forced processing order rather than regarding all local fields as freely independent. This is a source-level performance construction for TIC with exact semantic parity, not a claim about GLn correctness.
