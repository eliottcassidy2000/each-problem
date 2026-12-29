# S315: a counting obstruction to the archived entropy-only compression demo

Source: [March 24 S315 browser demo](https://github.com/eliottcassidy2000/math/commit/ed9bf40270d6db76526a7e6a3f0226757636fbe4), file 04-computation/tc_demo.html. The code has an interesting finite bank of reversible transforms, but its displayed TC size is an entropy estimate, not an encoded byte stream. Here is an explicit finite impossibility certificate and a constructive repair of the missing model overhead. This is an audit of a historical implementation; the archive remains unmodified.

## Exact 8×8 counterexample family

Read the actual estimator: estSize(d)=ceil(entropy(d)·d.length/8)+13. tcCompress tries the raw array among candidates and takes the minimum estimated size. Consider every 8×8 grayscale image whose 64 intensities are distinct, with dimensions and grayscale mode known to the decoder. The raw empirical entropy is exactly log₂64=6 bits per pixel. Therefore every member of this family receives displayed TC size ≤61 bytes, regardless of which other transform wins.

But the family contains P=(256)_64=256·255···193 different arrays. Its logarithm is about 499.562 bits. The total number of even arbitrary variable-length byte strings of length at most 62 is (256^63−1)/255; the exact integer inequality P>(256^63−1)/255 holds by factor greater than 11. Hence **every lossless byte codec for this family must output at least 63 bytes on some member**, even if dimensions and family are known for free. Since the UI reports ≤61 for every member, its estimate cannot universally be an achievable lossless size. The contradiction does not rely on an assumed zlib overhead, on file metadata, on RGB conversion, or on any particular actual compressor. It is pure cardinality.

Exact JavaScript integer replay:

```js
let count=1n;
for(let j=0;j<64;j++) count*=BigInt(256-j);
const available=(256n**63n-1n)/255n;
if(!(count>available && count/available===11n)) throw Error('wrong');
```

## Source-level qualifications

* The browser core stores {name,size:estSize(data),data} and picks the smallest size. No backend compression or decoding of these transformed arrays occurs in that function; there is not an encoded TC artifact whose length or roundtrip can be checked. The live demo is comparing an estimated TC size to an actual canvas PNG blob size, not comparing two emitted codecs.

* The uploaded image is drawn to a potentially downscaled canvas (max side 512) and converted to grayscale for the principal TC figure, whereas the actual canvas PNG preserves its color channels. For example the RGB pixels (255,0,0) and (76,76,76) both become gray 76. This conversion is not injective for source RGB, and resizing also loses information. Comparing processed grayscale to color PNG is not a lossless source-image comparison. The separate RGB estimate also omits alpha and does not emit a bitstream.

* The whole-image Sub filter is invoked as ffn(row,above,bpp) for every non-Up candidate, but filterSub(row,bpp) takes only two arguments. Thus for ordinary multi-byte rows the typed-array above is coerced to NaN in the threshold, so the whole-image Sub output is the raw row rather than its actual byte differences. The row-adaptive branch calls Sub with the correct argument. Test row [10,20,30,40], above [1,2,3,4], bpp=1 returns [10,20,30,40] in the erroneous call vs [10,10,10,10] in the correct call.

None of this refutes the possibility that actual measured selection among real reversible preprocessing and real compressors can improve particular distributions. It specifies what the browser code itself has and has not measured; the hard-coded benchmark table needs its own actual input/codec/roundtrip artifacts for verification.

## Constructive exact coding: pay for the model and rank

For length N known, the number of nonnegative byte histograms h=(h_0,…,h_255) summing to N is binom(N+255,255). Encode a histogram by its enumerative rank among these compositions, requiring ceil(log₂ binom(N+255,255)) bits. Given that histogram, there are exactly N!/∏ h_i! strings of the type. Encode the lexicographic rank within that type using ceil(log₂(N!/∏h_i!)) bits. Both lengths are known from N and the decoded histogram, so this is an actual reversible prefix-separated scheme (with customary framing/padding if byte storage is required). The type-rank part is ≤N·empirical entropy plus one bit by the multinomial bound, but the histogram description is extra. Reversible transforms can be selected before this encoding, provided the transform tag and any needed parameters are recorded and the transform is inverted on decoding.

For the explicit 64-distinct-intensity family, the sharper model is to encode the support of the 64 used values among binom(256,64), then the permutation rank among 64! orders. Their product is exactly the falling factorial P. Two ceiling terms cost fewer than two extra bits beyond log₂P. This makes clear that the omitted model is the identity of the chosen alphabet, not just its empirical entropy.

The distinction is parallel to [the exact marked-row entropy theorem](https://github.com/eliottcassidy2000/each-problem/commit/461d5e568ded4f8737a55b3e639ea6ed227550d1), which explicitly transmits or conditions on the occupancy histogram before taking a class-fiber rank. The [Hamilton Walsh interpolation theorem](https://github.com/eliottcassidy2000/each-problem/commit/2654c3bf4315f3df3628ccc4875c2c4c84dc0e1) likewise compresses a scalar evaluation table, not arbitrary tournament bits. Neither is a universal file-compression guarantee.

Independent review confirmed the exact inequality and fixed-length enumerative repair. The three implementation observations follow from the pinned historical source; no current website or unrelated implementation was modified.