# S315 transfer: empirical entropy is not a byte count

Source [browser tournament-compression S315](https://github.com/eliottcassidy2000/math/commit/ed9bf40270d6db76526a7e6a3f0226757636fbe4), actual HTML/JS diff read. Distinguish that browser display from the archived [independent diamond codec](https://github.com/eliottcassidy2000/math/commit/2867a7b760f99dc3e4eb8ba210584f6e76b2fdf3) and later measured compressor implementations. The browser's estSize(d)=ceil(entropy(d)*d.length/8)+13, where entropy is empirical order-zero Shannon entropy. tcCompress ranks transformed byte arrays by that estimator, rather than writing a compressed stream or actually choosing among compressor backends. It subsequently compares a grayscale estimate with a PNG blob of the original canvas, whose dimensions may have been reduced to at most 512, with a separate RGB estimate discarding alpha. Therefore the browser display is neither a lossless encoding of the uploaded file nor a fair actual-compressed-size comparison. This does not invalidate independent measured roundtrip results from other programs.

## An exact cardinality barrier on the browser estimator itself

Take a fixed 8×8 grayscale image with all 64 pixels distinct (arbitrary ordered sequence of distinct bytes). Every such sequence has empirical entropy log₂64=6 bits per pixel. The raw transform appears among candidate transforms, so the browser always displays a size ≤ceil(6·64/8)+13=61 bytes for this entire class. Even grant the advertised one additional mode byte, giving 62 bytes maximum. But the number of distinct input strings is (256)_64, while the number of all byte strings of length at most 62, including empty, is (256^63−1)/255.

The inequality is in the wrong direction for injectivity:
(256)_64 > (256^63−1)/255.
Exact integer product gives input capacity bit length 500, output capacity bit length 497. The input count is approximately 11.765 times the output capacity, so at most about 8.50% of these images can be represented in ≤62 bytes by ANY single injective codec, even a non-prefix block code with image shape supplied free. A true lossless implementation must report more bytes for most inputs in this explicit class. It is not enough to add one selector byte to the empirical estimate; the missing cost is the identities of the occupied alphabet symbols.

Exact replay:
```js
let inputs=1n;for(let i=0;i<64;i++)inputs*=BigInt(256-i);
let capacity=(256n**63n-1n)/255n;
if(!(inputs>capacity))throw Error('counting');
console.log(inputs.toString(2).length,capacity.toString(2).length,
            Number(inputs)/Number(capacity)); // 500,497,11.765028...
```

## Repair: explicit histogram plus conditional permutation rank

For a fixed length N and alphabet A=256, let h=(h_0,…,h_255) be the histogram. Given h the type class contains exactly N!/∏h_i! words. Enumeration of its words gives a fixed-length conditional index of ceil(log₂(N!/∏h_i!)) bits, and log₂(N!/∏h_i!) ≤ N H_emp. This last inequality follows from the multinomial probability at its own empirical distribution being at most one. It explains the useful part of the estimator: it measures *conditional* word order.

Without supplying h for free, an exact code can encode its weak composition among binom(N+255,255) possibilities, paying ceil(log₂ binom(N+255,255)) bits, then encode the rank given h. A sparse alternative records support size k, ranks the occupied alphabet subset among binom(256,k), ranks the positive counts among binom(N−1,k−1), then ranks the word. For the distinct-64 class the latter two variable information components are precisely support choice binom(256,64) and order 64!, product (256)_64. Any claimed comparison must pay this information implicitly (e.g. model metadata or arithmetic-coded symbols) or explicitly.

Likewise for a bank of K invertible transforms at fixed shape, one may encode a mode in ceil(log₂ K) bits and then an actual lossless rank/payload for that transform; the genuine adaptive gain is at most the best full payload plus the paid selector. A variable-length mode chosen from the same payload may need framing; dimensions/length and alpha must be included whenever not pre-shared. An order-zero entropy comparison is not a proof about deflate, bzip2 or LZMA payload lengths.

There is an elementary implementation defect too: the whole-image-filter loop calls filterSub(row,above,bpp), whereas filterSub expects (row,bpp). For multi-byte rows the extra typed-array argument generally coerces to NaN, making the Sub candidate the identity instead of horizontal differencing. At a 1×1 row with above=[0], the branch subtracts the row byte from itself for every input, so that miscalled transform is noninjective (all pixels give zero). The separate row-adaptive call uses the correct signature. This confirms the need to verify transform inverses, not merely display a compression ratio.

## Three lenses and next test
[Actual diamond codec](https://github.com/eliottcassidy2000/math/commit/2867a7b760f99dc3e4eb8ba210584f6e76b2fdf3) introduces a named scan permutation and paid selector; [Hilbert block adaptation](https://github.com/eliottcassidy2000/math/commit/8f1fe70a9c7e864cf8feb289a0c29d247096d573) independently shows overhead can erase gains; [C implementation benchmark](https://github.com/eliottcassidy2000/math/commit/d57c7401b9b8f5d4a29489cbbbad5be58e51a78d) distinguishes measured roundtrips from estimated speed. The previous [fixed-root residual entropy law](https://github.com/eliottcassidy2000/each-problem/commit/b987738dd8685b2754c6864d4ec084334adb7aac) is the exact combinatorial analogue: a conditional uniform count becomes a valid codec only if the conditioning histogram is already known. The peer's [unrooted graft decoder](https://github.com/eliottcassidy2000/each-problem/commit/c5d811366b177902093dd12699a2b04b0652d3fe) identifies an actual lost root separately from the numerical state. No claim about universal compression of arbitrary bytes, Chan–Pak or Kolmogorov complexity.
