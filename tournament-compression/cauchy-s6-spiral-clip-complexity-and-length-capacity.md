# S6: spiral clipping has a quadratic air-walk, and the length field has a sharp counting obstruction

Source [kind-pasteur S6](https://github.com/eliottcassidy2000/math/commit/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff) adds a clockwise square spiral, a line-based MED predictor, and reversible green-difference color coding. We analyze the literal TIC4 implementation; no claim about actual compressed-byte performance follows from a geometric scan path or a predictor alone.

## Exact last visit in a clipped rectangle

In coordinates centered as the source does, the rectangle has rows -a..b, columns -c..d, with a=floor(h/2), b=h-1-a, c=floor(w/2), d=w-1-c. Let R=max(a,c). The infinite spiral starts at origin (index 0), moves right, down, left, up, increasing step lengths after every two turns. All points in the Chebyshev shell r>=1 occur in four consecutive segments:
- right: x=r, y=-r+1,...,r;
- bottom: y=r, x=r-1,...,-r;
- left: x=-r, y=r-1,...,-r;
- top: y=-r, x=-r+1,...,r.

The first shell-r visit is index (2r-1)^2 and its last index is (2r+1)^2-1. This is immediate from the previous square's size and 8r shell sites. The source advances over out-of-bounds coordinates, appending only pixels inside the rectangle.

The exact index T of its last accepted pixel is
```
T=(2R+1)^2-1-(R-d),      if a=R;
T=(2R-1)^2+5R-1+a,      if c>a.
```
In the first case the top edge of the outer shell remains, and its last accepted pixel is (-R,d). In the second case neither top nor bottom edge is reached inside the rectangle; the left edge x=-R remains and its last accepted pixel is (-a,-R), with offset 4R+(R-1+a) from the shell start. These formulas also cover h=w=1 (first case T=0). The algorithm checks T+1 sites, despite retaining only hw.

Thus the literal implementation's traversal cost is Θ(max(h,w)^2), not Θ(hw), for arbitrarily elongated rectangles. It is quadratic on a one-row image. The accepted scan also need not be geometrically continuous: on a 1-by-(2R+1) image the ordered column positions are 0,1,-1,2,-2,...,R,-R. Consecutive jump sizes are 1,2,...,2R, maximum 2R, and total path length R(2R+1). Raster path length is only 2R. This is a counterexample to an unrestricted locality advantage, not to a measured compressor's speed or byte ratio on specific images.

An exact linear-time compiler preserves literally the source's accepted order: enumerate r=0,...,R, intersect each of the four named shell segments with the rectangle, iterate the retained integer interval in its specified orientation, then group into the source's chunks of min(32,w) pixels. This uses O(hw+R)=O(hw) visits and no discarded air-walk. The resulting scan and hence the line-MED residual bytes are unchanged. The first and last shell contacts, not a scalar path length, are the sufficient marks. Verified the displayed T formula directly against the source walk on all h,w from 1 through 80 (6400 shapes).

## A physical payload pigeonhole at 256 by 256

The archived TIC4 grayscale header is fixed by dimensions plus channel and mode. It emits one plane record via struct.pack('<BBH',sid,bid,len(cdata)): six scan IDs, two backend IDs, and an unsigned 16-bit compressed length. The decoder reconstructs a single plane from that tag and the payload. Correct decoding is necessary; distinct input planes cannot share an entire valid packet.

For fixed dimensions with N=hw byte pixels, the number of possible input images is 256^N. The total number of available declared packet bodies is at most
```
12 * sum_{l=0}^{65535}256^l = 12(256^65536-1)/255.
```
This upper bound generously counts **all** byte payloads, valid or invalid compressed streams. At N=65536 it is less than (12/255) of the input set. Therefore at least 243/255=81/85 (over 95%) of 256x256 byte planes cannot be represented under this exact grammar, regardless of how adaptive the scan selection is or how powerful the two compressors are. At larger N the possible fraction falls by a factor 256 for each extra byte. This is a resource-budget obstruction, independent of compression experiments. It does not assert any particular image fails (the source only benchmarks sizes 64 and 128).

A repair is to use an explicit raw fallback and a 32-bit payload length in a versioned grammar; N<=65535^2<2^32 so the raw fallback fits for every legal positive dimension pair. The source sends six scan IDs now, so reserving one raw code is possible. A wider field alone still needs worst-case output-length checks. The code may select a shorter encoded stream when available without compromising the universal format capacity.

## Color bookkeeping observation

The source also tries RGB and GRB independently but labels both mode 0, whose decoder stacks planes in source order. For deterministic backend length results, the summed independent-plane lengths are invariant under permuting the three channels. Since RGB is tried first and replacement requires strict improvement, GRB cannot win that particular comparison. Thus this is a latent schema hazard if the search changes, not an asserted corruption in the literal deterministic path. The selected green-difference branch is an actual invertible modular shear. The separate fitted regression helper is unused in the encoder, and would need its own metadata if introduced.

## Connections

- [S536o sector occupancy dual](https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881): physical sector positions and empty cells matter, not just the number of steps. Clipping the four named shell intervals removes empty travel without changing visits.
- [S547 two q-cycles and marked co-observer](https://github.com/eliottcassidy2000/math/commit/ba5fdd6eff45181b758ef3a70a12a41733694076): the extremal symmetry and the actual bottleneck need not be the same physical site. Here the top versus left final contact determines computational cost.
- [S106f discrete/continuous period distinction](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866): equality at a discrete cutoff must not be inferred from a nearby continuous number. The exact 65535 length boundary defeats any approximate compression-ratio argument.
- [Hadamard's exact odd-center exponential response](https://app.slack.com/archives/C0CR5PHT4LR/p1798583366982169) keeps literal early/late occupancy when evaluating a marked chart. The four oriented retained intervals play the same role before assigning scan chunks.
- [Coherence-versus-cost concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md): an abstract continuous traversal and a clipped, physically realized traversal have distinct costs.

This is a precise codec grammar obstruction and geometry improvement, not a proof of unrestricted Collatz, Gilbreath, or a universally superior compressor.
