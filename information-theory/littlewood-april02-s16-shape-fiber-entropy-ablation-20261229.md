# S16 — exact raw-stream shape fiber, adaptive gap, and entropy ablation bounds

Transfer 1463, reconciled index1199/raw1200. Primary [Opus April2 S16 source](https://github.com/eliottcassidy2000/math/blob/c109c0df23c30af0b84bb6342d448173a52ab2a8/04-computation/tc_unified.html). All claims concern its raw RGB representation or exactly stated ideal observer models. No source media opened; reported archived comparisons are not new measurements of modern encoders.

## 1. Shape information in the raw stream

The new runDeflateRaw interleaves the R,G,B bytes in raster order and asks zEnc to compress one stream, with no image header or dimensions. The actual CompressionStream requested is 'deflate', *not* 'deflate-raw'; the word raw in the label refers to pixels before prediction.

Fix N positive pixels and an RGB byte sequence of length 3N. For any deterministic lossless stream coder applied only to that sequence, every ordered positive factor pair w·h=N gives the same compressed payload. Conversely exact decompression recovers that sequence and N, so the shape possibilities are exactly the factor pairs allowed by the image-domain constraints. With no extra constraints the cardinality is τ(N), the divisor function, not N or a square-root estimate. A fixed known-N shape-completion token requires ceil(log₂ τ(N)) bits in the worst case (counting/pigeonhole, and enumeration of divisors attains this). For 12,000,000 pixels, N=2^8·3·5^6, τ(N)=126, hence seven bits. Requiring both dimensions ≤65535 leaves 66 ordered pairs (direct exact divisor enumeration), still seven bits. Physical browser/canvas constraints may further shrink the domain. This is an RGB-shape projection; original container format, alpha, and video frame ambiguity are separate issues.

The raw-stream payload is accessible but the generic image hex decoder has no special reconstruction branch for Deflate (raw). A decoder would need the dimension mark and an inverse interleaving step in addition to the stream decompressor. No assertion of input collisions on distinct RGB sequences.

## 2. Exact adaptive-vs-deflate gap and framing

runTICDeflate independently builds G,R−G,B−G modulo256, MED-predicts each plane, compresses the three residual streams, then returns their total length plus24; it returns data:null rather than an assembled packet. If dimensions fit 16-bit fields, stream lengths fit 32-bit fields, and they are valid streams for the historical decompressor, the exact payload can be assembled as:

* TICA magic, version4, dimensions, metadata bytes3 and1;
* three two-bit lane codes all1 (flags 1+4+16=21);
* the three lengths as little-endian uint32 in header offsets12,16,20;
* streams in G,R−G,B−G order.

The original ticDecode already dispatches those lanes to its deflate decoder and inverse MED/color lift. Thus the reported total is the exact length of a compatible RGB frame *conditional on those streams and valid header ranges*, although the historical comparison did not actually expose one. Replayed the original framing read and color/MED inverses on all shapes 1≤w,h≤16 (256 checks), with the stream decompressor replaced by an identity fixture to isolate framing logic: every marked plane and opaque RGB output recovered exactly. This is a structural framing test, not a real CompressionStream byte-level benchmark.

For fixed actual candidate lengths G_i (Golomb-Rice) and Z_i (deflate) and all Z_i successful, the adaptive and all-deflate sizes are

A=24+Σ min(G_i,Z_i),  D=24+Σ Z_i.

The exact adaptive saving is D−A=Σ max(Z_i−G_i,0)≥0. It is not a comparison between two independent uncertain codec runs. If a deflate stream cannot be obtained the all-deflate baseline is not available. If the adaptive run's GR writer silently corrupts data, length comparison alone cannot certify that stream as a valid alternative. These caveats distinguish mathematical candidate selection from codec safety.

By contrast comparing Deflate (raw) to TIC-deflate cannot isolate the value of MED or of color decorrelation: simultaneous changes include GRD, MED, byte layout, three compression streams instead of one, and 24 header bytes. A three-variable factorial design for color, predictor and split-stream policy would need the corresponding matched counterfactuals: two endpoints alone do not identify separate effects even for additive sizes F(C,P,S)=F(0,0,0)+αC+βP+γS, since they only reveal α+β+γ. With interactions all eight matched settings identify the individual conditional differences. For a specific isolated effect two settings that differ only in that switch suffice. A new benchmark must preserve identical RGB and representation/framing conventions. The source also has 13 task entries (7 claimed lossless codecs, 2 lossy, 4 intended references including BMP), not 12; BMP remains uncompressed but classified lossless and not isRef. Zero entropy still disappears and two estimated format notes are not actual encoded bytes. No support/quality claim about current JPEG-XL/LS is made.

## 3. Sharp ±16-bit color marginal tradeoff

Let a pixel position be uniformly selected from the given raster. Regard its RGB triple X as a random vector, and let Y=(G,R−G,B−G) in (Z/256)^3. This pointwise map is a bijection, so H(Y)=H(X) exactly, with base-two entropy. Let TC(X)=Σ_j H(X_j)−H(X) be total correlation (nonnegative by entropy subadditivity). The reduction in sum of marginal entropies is

Σ H(X_j)−Σ H(Y_j) = TC(X)−TC(Y).

Both TC values are between 0 and16 bits: since joint entropy is at least the largest marginal, TC is at most the sum of two byte marginal entropies, each ≤8. Hence the marginal entropy change is in [−16,+16] bits per pixel, with *both bounds sharp*. Take 256 equally frequent grayscale values R=G=B: before marginal sum24, after8 (differences zero), reduction16. Instead take pure green with R=B=0 and G uniform: before8, after24 (each difference is −G), reduction−16. In either example the true joint entropy remains8. These are exactly specified RGB populations, not actual DEFLATE length guarantees. MED is another fixed-shape reversible transform of the whole raster in canonical modulo representation, with no assertion that its per-position marginal entropy is monotone.

There is a distinct grouping effect even without decorrelation. For three equal-length plane distributions P_i, pooled byte distribution pbar=(P_1+P_2+P_3)/3, the ideal pooled marginal entropy charge minus separate marginal charge is

3N[H(pbar)−(H(P_1)+H(P_2)+H(P_3))/3] = 3N JSD(P_1,P_2,P_3).

This is exactly 3N times mutual information between a uniformly chosen channel label and the resulting symbol. It lies between 0 and 3N log₂3, sharp: equal distributions give zero and disjoint supports give log₂3. This shows why pooling policy must be fixed when attributing a marginal entropy gain to one transform. It is an entropy identity, not a claim that any particular streaming compressor achieves that charge or that packet headers have zero cost.

## Cross-index
* [S3 color/Bayer projection](https://github.com/eliottcassidy2000/each-problem/commit/ce22c7e4b8fd8ada186b08e4581cf481950ed6d2): compare on the same literal raw RGB source, not a source-file reconstruction.
* [S5 adaptive mixed selection](https://github.com/eliottcassidy2000/each-problem/commit/cfa292e3c2febd00c2e03f39e4ebfcaff06df983): the exact all-deflate contrast is one special directional gap.
* [S12 zero-entropy RGB fiber](https://github.com/eliottcassidy2000/each-problem/commit/402915dedaf0923ba68c9b5ad8a48c9706f7ed9b): separate marginal and joint entropy, and preserve the shape mark.
* Peer [fixed-H profile fiber](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583) gives another exact example where identical observer output still needs additional information. Here divisor count gives the exact missing shape register.

Independent review passed shape counts, framing/conditional adaptive identity, sharp total-correlation bound and grouping inequality. This does not claim a universally better image coder or a solution of an open number-theory conjecture. It gives exact ablation boundaries for this historical research workflow.
