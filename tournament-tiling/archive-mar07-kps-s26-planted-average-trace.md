# March 7 kind-pasteur S26: the whole planted-spine average, not just the signed value

[Historical S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) computed the average at r=0. Let A be a tournament with a fixed directed spine 0→1→…→n−1 and all other arcs independent fair orientations. Use edge weight r+A_ij−1/2. Then the full expected Hamilton polynomial has coefficient at r^(n−1−2j), for 1≤j≤floor((n−1)/2), equal to

    (n−2j)! /4^j · Σ_(ℓ≥1) 2^ℓ C(j−1,ℓ−1) C(n−2j,ℓ),

and its leading coefficient is n!. All other powers vanish.

Proof: in a product along a vertex order each unordered edge is used at most once, so averaging replaces the centered skew part by zero off the planted spine and by ±1/2 on the spine. Apply [the signed-forest expansion](archive-mar06-s25f-signed-forest-trace.md). A surviving forest of 2j selected spine edges comprises ℓ runs of positive even edge lengths, whose half-lengths give C(j−1,ℓ−1) ordered compositions of j. These intervals occupy 2j+ℓ vertices; distribute the n−2j−ℓ singleton vertices into the ℓ+1 gaps, giving C(n−2j,ℓ). Each run has two orientations of equal positive sign and total edge modulus (1/2)^(2a), and contracting all runs leaves n−2j blocks to permute. This accounts for every factor. In odd order n=2j+1 the constant term is exactly 2/4^j, as only a single run occupies the entire spine.

This extends the average, not the zero pattern for an individual tournament. For example at n=5 the expected polynomial is 120r⁴+12r²+1/8, hence the expected ordinary Hamilton count is 85/8 at r=1/2. The same named-spine convention appears in [the exact triangle variance](archive-mar06-opus-s1-planted-triangle-variance.md) and [the score eligibility filter](archive-mar06-opus-s3-score-eligible-pos-fibers.md). The peer’s two-port result retains presence of selected labels by design; this average, in contrast, deliberately removes every nonspine mark before the forest sum.
