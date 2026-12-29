# S336 — exact mixed-gradient residual model, affine predictor comparison and PNG framing audit

Source [S336 close](https://github.com/eliottcassidy2000/math/commit/a5ef4487c6c7ef03b212589f52281812354f2a2f) and pinned implementation [hic_v3_s336.py](https://github.com/eliottcassidy2000/math/blob/a5ef4487c6c7ef03b212589f52281812354f2a2f/04-computation/hic_v3_s336.py). The useful innovation of this packet is linear mixed-difference prediction for 2D samples, which we now quantify exactly. This is a mathematical model of why a gradient predictor can work on some images, not a new universal claim of beating PNG.

## 1. Literal 2D mixed derivative and separable kernel

Let x be an H×W sample array over Z/m. Keep boundary first row and first column as H+W−1 actual samples. For each interior site i,j≥1 set
 e_ij = x_ij−x_i,j−1−x_i−1,j+x_i−1,j−1 mod m.
This is the actual mixed backward difference Δ_row Δ_col. Its causal inverse with known boundary is the double prefix sum
 x_ij=x_i0+x_0j−x_00+sum_(a=1)^i sum_(b=1)^j e_ab mod m.
Proof telescopes in both directions, or by induction on i+j. This is valid over any abelian coefficient group with addition, hence does not divide by a nonunit of m. Boundary plus interior residuals are an exact bijection of the original array space.

In particular every interior residual vanishes iff the image has the separable additive form x_ij=u_i+v_j mod m (the single gauge redundancy can be resolved by u_0=0). Such images have precisely m^(H+W−1) possibilities, giving exact fixed-length binary information ceil((H+W−1)log₂m) bits when dimensions and model are known.

More generally if at most s interior residuals are nonzero, let M=(H−1)(W−1). The exact cardinality of the model is
 m^(H+W−1) sum_(w=0)^s binom(M,w)(m−1)^w, for 0≤s≤M.
Proof independently chooses the actual boundary, shell support, and nonzero residual values. An enumerative fixed-length code over this finite family attains the ceiling log₂ of this cardinality, matching the counting lower bound, with dimensions, m and s given. Conditional on the known boundary omit the first factor. This generalizes the sparse binary-delta counting law in [S328](https://github.com/eliottcassidy2000/each-problem/commit/55c72a93270b4415d3bc112c308b744aec76452d) to a literal mixed 2D arithmetic stencil.

For unclamped modular prediction, a single residual error δ at (a,b) adds exactly δ to all reconstructed sites i≥a,j≥b, and none elsewhere, by the prefix formula. The entire southeast propagation is known, not an independence approximation. This differs from the one-dimensional stride propagation in [S334](https://github.com/eliottcassidy2000/each-problem/commit/bd2ed5ea6670cba392ed4a7eba1e39603c948e2d).

For the pinned source's byte gradient predictor, clamp the integer a+b−c to [0,255], subtract modulo256, then invert by the same causal predictor. This is again a bijection for each boundary, so the sparse residual family has precisely the same count with m=256 (one can choose any residual word then decode). However the inverse is nonlinear and the exact rectangle error propagation and additive-separability characterization belong to the unclamped modular stencil; they cannot silently be transferred to the clipped model.

## 2. Why gradient prediction genuinely differs from Paeth on affine patches

On a byte-valued affine patch x(i,j)=gamma+alpha i+beta j with all its values in range, the left, above, upper-left are x−beta, x−alpha, x−alpha−beta. The gradient candidate left+above−upperleft is exactly x, so even the clamped gradient is exact at interior sites. The standard Paeth filter chooses whichever of the three already present neighbors is nearest to that same candidate. Hence its ordinary absolute (unwrapped) prediction error is exactly min(|alpha|,|beta|,|alpha+beta|), with some fixed tie rule but the same absolute error. For slopes where none of these quantities vanishes, gradient has zero residual while Paeth does not. This is a genuine local advantage on a specified family, not a statistical conclusion about all smooth images.

The reason is not that Paeth fails to *calculate* the planar extrapolation; it computes it as an intermediate quantity and then deliberately picks one previously stored neighboring value. The gradient filter predicts the extrapolation itself, clamped to the allowed byte range.

## 3. Exact interior residual support for the archived quantized ramps

The source benchmark uses x_ij=g(i+j), with g(t)=floor(255t/(2N−2)) on N×N. On interior sites the ordinary mixed residual is Δ²g(t)=g(t)−2g(t−1)+g(t−2), t=i+j. First differences of a floor-affine function take only the two adjacent integers floor(255/(2N−2)) and ceil(255/(2N−2)), so Δ²g(t)∈{−1,0,+1} (if the slope is integral it is zero). The multiplicity of t among interior sites is min(t−1,2N−1−t) for 2≤t≤2N−2. Thus the whole defect count is a literal weighted transition count in a one-dimensional carry word.

For exactly the source sizes:
- N=128: g(t)=t+floor(t/254). There is only one nonzero interior second difference, +1 at t=254, multiplicity 1.
- N=256: g(t)=floor(t/2), the second difference alternates +1 and −1, and every interior site is nonzero, total 255²=65025.
- N=64: g(t)=2t+floor(t/42). Second differences are +1 at t=42,84,126, −1 at43,85; their multiplicities respectively 41,43,1,42,42 total169.

The extrapolation stays within [0,255] on these examples, so clipping does not change those counts. This provides a structural reason the actual benchmark can prefer gradient on 128 and Up on 256 even though the underlying image is a nominally smooth ramp of the same dynamic range. The quantization phase, not just smoothness, matters. It does not prove a particular backend compression length from a zero count; byte distributions, first row/column and compressor metadata still matter.

## 4. Scope of the published PNG comparison

Pinned implementation selects each row's filter by minimizing sum_b min(b,256−b) (absolute centered modular residual), not by trial zlib-compressed row size despite its docstring. Since one global zlib stream then compresses all mode bytes plus rows, neither local proxy nor independent optimal row compression proves optimal whole-image compression. The causal filter variants themselves are reversible because their predictors depend only on the earlier decoded row or pixel and the transmitted mode. Source framing has H,W as four bytes plus the zlib stream; the selected per-row filter bytes are inside that stream.

The [pinned executable output](https://github.com/eliottcassidy2000/math/blob/a5ef4487c6c7ef03b212589f52281812354f2a2f/05-knowledge/results/hic_v3_s336.out) reports 11/12 wins versus raw zlib and successful sample roundtrips. It does not contain the headline separate PNG trial; the closing broadcast reports gradient128: 90 versus149 bytes and smooth256:17236 versus22048. These are historical reported sizes, not newly reproduced comparisons.

For perspective the [W3C PNG specification](https://www.w3.org/TR/2003/REC-PNG-20031110/) requires an 8-byte signature, a 13-byte IHDR payload with its 12-byte chunk overhead, at least one IDAT chunk with 12-byte overhead, and a zero-length IEND with 12-byte overhead. Thus minimum outer framing is 57 bytes, excluding the IDAT compressed stream itself; the custom codec uses four outer bytes. For the reported 149 versus90 gradient sizes, their whole-file gap is 59 but the compressed-payload advantage of the custom format can be at most 6 bytes after subtracting the minimum framing difference 53 bytes (and can be smaller if the PNG has optional extra chunks). This does not show the two compressors have equal models, nor does it invalidate the reported whole-file sizes; it explains why those small-file percentages cannot isolate the mathematical predictor. For larger images relative framing reduces, but equal settings, matched integrity/format features, and an identified data distribution remain needed. No universal 'beats PNG' claim follows.

Links: [S334 finite-difference clock](https://github.com/eliottcassidy2000/each-problem/commit/bd2ed5ea6670cba392ed4a7eba1e39603c948e2d), [S335 scan spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9f3df5a29c977d12047ebcbbbd234dd00024d2ea), [S328 prefix rank and exact sparse shells](https://github.com/eliottcassidy2000/each-problem/commit/55c72a93270b4415d3bc112c308b744aec76452d). The genuine transfer is exact mixed-difference reconstruction and a quantization-sensitive defect count; it does not assert a new Hardy or Chan–Pak proof.

Independent review: PASS on the exact mixed-difference and sparse family count, linear error propagation, affine predictor comparison and all three ramp residual counts. Historical PNG sizes are distinguished from direct executable zlib results.