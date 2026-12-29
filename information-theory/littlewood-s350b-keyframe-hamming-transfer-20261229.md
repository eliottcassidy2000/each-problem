# S350b transfer: exact timeline information outside a decoded keyframe

Source [Opus S350b](https://github.com/eliottcassidy2000/math/commit/67497c82156505ef82e83b69697af5fa6f52439e), pinned [tic_live.html](https://github.com/eliottcassidy2000/math/blob/67497c82156505ef82e83b69697af5fa6f52439e/04-computation/tic_live.html).

## The source distinction: keyframe vs video

The GIF handler draws one selected image frame on canvas; the video handler seeks to min(1,duration/2), then draws one selected frame. compressAndShow uses frames[0] only. The original GIF/video blob and its URL are retained in currentMeta; the subsequent animation/video display refers to currentMeta.origUrl, not a decoded TIC timeline. Only currentTic, the raster packet, goes into the download or copied share text. A fresh recipient cannot reconstruct the original moving media from that packet.

Source labels announce verification without an explicit equality comparison. The image handler also leaves stale currentMeta unchanged unless resetUI was used. The URL hash renderer omits the id theBlob that decompressBlob immediately looks up and dereferences; copyUrl itself produces raw tic://+base64 rather than page.html#tic://... . These are source-level distinctions; no browser timing, playback, or malformed-data test was run. The [S350 alpha/resize limitations](https://github.com/eliottcassidy2000/each-problem/commit/1899de22f434a950ae2794d7aa8a9257d9e661ad) remain applicable.

## One exact keyframe: sharp missing-detail budget

Consider T≥1 frames, each containing N named sites over an alphabet of q≥2 symbols. Fix the exact frame at any known time s. Let K be an upper bound on the sum of adjacent-frame Hamming distances.

**Theorem.** The number of possible sequences consistent with the keyframe and budget is
C = Σ_(j=0)^min(K,N(T−1)) binom(N(T−1),j)(q−1)^j.
The minimal worst-case fixed-length auxiliary register, with dimensions, s, keyframe and K known, is ceil(log₂ C) bits.

Proof: choose the j changed links among all N(T−1) named time-site links. At every changed link, choose one of the q−1 symbols distinct from the known endpoint. Reconstruct from the keyframe independently forward and backward. This is a bijection: the timeline determines its change links and their selected alternate values. Hence the count and pigeonhole lower bound; enumerative ranking achieves it. In particular no changes gives one timeline, while no restriction gives q^(N(T−1)). If instead each adjacent-frame Hamming distance is at most r, the count is [Σ_(j=0)^min(r,N) binom(N,j)(q−1)^j]^(T−1). ∎

Taking q=2^24 for RGB, a single fixed keyframe and no motion constraints leaves 24N(T−1) missing bits for arbitrary timelines. This is not an average-case video rate; it is a precise worst-case fiber size under the stated raster model.

## Two named frames: exact transfer polynomial

Now fix endpoint frames separated by ℓ adjacent steps, with Hamming distance d. Let z mark the total number of changes. At one pixel the alphabet transition matrix is M(z)=I+z(J−I), J the all-ones q×q matrix. With P=J/q,
M(z)^ℓ=(1+(q−1)z)^ℓ P+(1−z)^ℓ(I−P).
Thus the diagonal and off-diagonal polynomials are respectively
D_ℓ(z)=[(1+(q−1)z)^ℓ+(q−1)(1−z)^ℓ]/q,
O_ℓ(z)=[(1+(q−1)z)^ℓ−(1−z)^ℓ]/q.
The exact count-generating polynomial for all possible in-between frames is
D_ℓ(z)^(N−d) O_ℓ(z)^d.
Proof: each pixel path counts its changes by matrix multiplication, and the N site choices are independent once both named endpoint arrays are fixed. For multiple given keyframes multiply the respective gap polynomials; unconstrained initial or final arms of a total of a steps contribute (1+(q−1)z)^(Na). To impose an overall budget K sum coefficients through degree K. This also covers ℓ=0 by D₀=1 and O₀=0. Independent exact enumeration checked 1,528 endpoint pairs for q=2,3,4, N=1,2, and ℓ=1,...,4.

For q=2 the diagonal polynomial has only even powers and the off-diagonal has only odd powers. Thus each fully bounded gap has total parity d mod2. For q≥3 directed symbol triangles allow a return in three changes, so the parity-only obstruction breaks at the abstract transition from two to three available symbols. This is a literal trace of the named endpoint rather than a Markov mean or sector count.

Independent reviewer checked all counts, transfer factors, and source distinctions. Three connections: the [Gray XOR and subgroup root theorem](https://github.com/eliottcassidy2000/each-problem/commit/e20db42760465c365c6385ecfdcc92bd56fb61d1) separates binary marks from larger alphabet choices; the [quincunx detail register](https://github.com/eliottcassidy2000/each-problem/commit/df907c9a8fea076d42fb88ad7a86d047e3ca59e2) supplies a spatial rather than temporal named detail budget; the [Farey comparison observer](https://github.com/eliottcassidy2000/each-problem/commit/3e66a14972c048595e15a59c1ef1adc9442befae) similarly distinguishes a named phase register from mere coarse summaries. This supplies an exact two-keyframe Hamming/Ferrers-type counting problem, not a modern video encoder, a compression benchmark, or a proof of a number-theory conjecture.
