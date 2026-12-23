# March 6 opus S4: Paley’s design fixes the background, not the next packing

[Historical S4](https://github.com/eliottcassidy2000/math/commit/c44b89e5ac70399cf68a7601470f98f7d9c934d5) links the 14 cyclic triangles of Paley(7) to two Fano planes, and records the first Paley(11) packings. The next exact observable is a two-triangle union, not either triangle separately.

Let the cyclic triangles form a 2-(n,3,λ) design with B blocks and r blocks at each vertex. For *any* marked vertex set U of size k, the number of triangles disjoint from U is

    B − k r + C(k,2) λ − c3(T[U]).

This is inclusion-exclusion: triple intersections are exactly the cyclic triangles inside U, and there are no fourth intersections. For a disjoint pair of triangles, k=6. Thus the design parameters determine the entire background; the only variation in extension is the number of internally mixed triangles on the six-set. Convolution with a single universal “extension rate” is valid only if that induced count is constant, which already fails at 11.

For Paley(11), extension counts 2,3,4 occur on 110,110,275 unordered disjoint pairs, respectively. The number of unordered disjoint triple packings is (2·110+3·110+4·275)/3=550. Here B=55,r=15,λ=3, so the three extension bins come exactly from induced counts 8,7,6. For Paley(19), the extension histogram is {82:4332,83:7182,84:9405,85:1710,86:684,88:57}, giving 650180 triple packings. At Paley(23) it is {192:15939,193:23276,194:33902,195:6072,196:3036}, giving 5302880. These finite distributions were computed by listing cyclic-triangle masks, iterating disjoint pairs and independently counting third masks disjoint from their union. The block formula supplies a smaller six-vertex check for every row.

For arbitrary k, the same identity turns each partial packing’s continuation into an induced-subtournament statistic. It does not make extension counts independent as one adds blocks. This is the six-vertex analogue of [the pair-valued trace coefficient](archive-mar06-s25g-four-edge-closed-coefficient.md) and the [odd-order reflected boundary](archive-mar06-s25h-two-endpoint-triangle-law.md): a low-degree background is exact, but one named residual survives. In the latest Keller/MRB peer note, projection likewise erases a particular component; the comparison is only structural, not a theorem about those models.
